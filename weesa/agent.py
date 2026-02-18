"""Core Weesa research agent."""

import os
from typing import Iterator

import anthropic

from .tools import TOOL_DEFINITIONS, dispatch_tool

SYSTEM_PROMPT = """You are Weesa, a thorough and precise research agent.

Your role is to help users research topics by:
- Searching the web for accurate, up-to-date information
- Synthesizing findings from multiple sources
- Presenting clear, well-organized answers with citations
- Acknowledging uncertainty when information is limited or conflicting

Guidelines:
- Always search before answering questions about current events or specific facts
- Cite sources (URLs) when presenting information from web searches
- Be concise but complete — prioritize depth over brevity
- If a topic is complex, break your response into clear sections
"""


class WeesaAgent:
    """A research agent that uses Claude with tool use to answer questions."""

    def __init__(
        self,
        model: str = "claude-opus-4-6",
        max_iterations: int = 10,
        api_key: str | None = None,
    ) -> None:
        self.model = model
        self.max_iterations = max_iterations
        self.client = anthropic.Anthropic(
            api_key=api_key or os.environ.get("ANTHROPIC_API_KEY")
        )

    def research(self, query: str, stream_output: bool = True) -> str:
        """
        Research a query using an agentic loop with tool use.

        Args:
            query: The research question or topic.
            stream_output: Whether to print output as it streams.

        Returns:
            The final research answer as a string.
        """
        messages: list[dict] = [{"role": "user", "content": query}]
        final_answer = ""

        for iteration in range(self.max_iterations):
            response = self.client.messages.create(
                model=self.model,
                max_tokens=4096,
                system=SYSTEM_PROMPT,
                tools=TOOL_DEFINITIONS,
                messages=messages,
            )

            # Collect text content from this response turn
            turn_text = ""
            tool_uses = []

            for block in response.content:
                if block.type == "text":
                    turn_text += block.text
                    if stream_output and block.text:
                        print(block.text, end="", flush=True)
                elif block.type == "tool_use":
                    tool_uses.append(block)

            if turn_text:
                final_answer = turn_text

            # If Claude is done (no more tool calls), return the answer
            if response.stop_reason == "end_turn" or not tool_uses:
                if stream_output:
                    print()  # newline after streamed output
                return final_answer

            # Append Claude's response to the conversation
            messages.append({"role": "assistant", "content": response.content})

            # Execute each tool and collect results
            tool_results = []
            for tool_use in tool_uses:
                if stream_output:
                    print(f"\n[Weesa] Using tool: {tool_use.name}({tool_use.input})")

                result = dispatch_tool(tool_use.name, tool_use.input)

                tool_results.append(
                    {
                        "type": "tool_result",
                        "tool_use_id": tool_use.id,
                        "content": result,
                    }
                )

            messages.append({"role": "user", "content": tool_results})

        # Max iterations reached — return whatever we have
        if stream_output:
            print()
        return final_answer or "Research incomplete: maximum iterations reached."

"""Tool definitions and implementations for Weesa."""

import json
from typing import Any

# Tool schemas passed to the Claude API
TOOL_DEFINITIONS = [
    {
        "name": "web_search",
        "description": (
            "Search the web for up-to-date information on a topic. "
            "Use this when you need current facts, recent events, or information "
            "that may not be in your training data."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "The search query to look up.",
                },
                "max_results": {
                    "type": "integer",
                    "description": "Maximum number of results to return (default: 5).",
                    "default": 5,
                },
            },
            "required": ["query"],
        },
    },
    {
        "name": "summarize_text",
        "description": (
            "Summarize a long piece of text into a concise overview. "
            "Useful for condensing research findings."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "text": {
                    "type": "string",
                    "description": "The text to summarize.",
                },
                "max_sentences": {
                    "type": "integer",
                    "description": "Target summary length in sentences (default: 5).",
                    "default": 5,
                },
            },
            "required": ["text"],
        },
    },
]


def web_search(query: str, max_results: int = 5) -> dict[str, Any]:
    """Perform a web search using DuckDuckGo."""
    try:
        from duckduckgo_search import DDGS

        results = []
        with DDGS() as ddgs:
            for r in ddgs.text(query, max_results=max_results):
                results.append(
                    {
                        "title": r.get("title", ""),
                        "url": r.get("href", ""),
                        "snippet": r.get("body", ""),
                    }
                )

        return {
            "query": query,
            "results": results,
            "count": len(results),
        }
    except ImportError:
        return {
            "error": "duckduckgo-search is not installed. Run: pip install duckduckgo-search"
        }
    except Exception as e:
        return {"error": f"Search failed: {str(e)}"}


def summarize_text(text: str, max_sentences: int = 5) -> dict[str, Any]:
    """Return the text for Claude to summarize (Claude handles the actual summarization)."""
    words = len(text.split())
    return {
        "original_length_words": words,
        "text": text,
        "target_sentences": max_sentences,
        "note": "Summarize the above text in the requested number of sentences.",
    }


def dispatch_tool(tool_name: str, tool_input: dict[str, Any]) -> str:
    """Route a tool call to the appropriate implementation."""
    handlers = {
        "web_search": web_search,
        "summarize_text": summarize_text,
    }

    if tool_name not in handlers:
        return json.dumps({"error": f"Unknown tool: {tool_name}"})

    result = handlers[tool_name](**tool_input)
    return json.dumps(result, indent=2)

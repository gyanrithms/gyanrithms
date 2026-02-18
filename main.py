#!/usr/bin/env python3
"""Weesa - Research Agent CLI."""

import argparse
import os
import sys


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="weesa",
        description="Weesa: a research agent powered by Claude.",
    )
    parser.add_argument(
        "query",
        nargs="?",
        help="Research question or topic. If omitted, enters interactive mode.",
    )
    parser.add_argument(
        "--model",
        default="claude-opus-4-6",
        help="Claude model to use (default: claude-opus-4-6).",
    )
    parser.add_argument(
        "--max-iterations",
        type=int,
        default=10,
        help="Maximum agentic loop iterations (default: 10).",
    )
    args = parser.parse_args()

    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("Error: ANTHROPIC_API_KEY environment variable is not set.", file=sys.stderr)
        sys.exit(1)

    try:
        from weesa import WeesaAgent
    except ImportError as e:
        print(f"Error importing Weesa: {e}", file=sys.stderr)
        print("Run: pip install -r requirements.txt", file=sys.stderr)
        sys.exit(1)

    agent = WeesaAgent(model=args.model, max_iterations=args.max_iterations)

    if args.query:
        # Single query mode
        print(f"\nWeesa researching: {args.query}\n{'─' * 60}\n")
        agent.research(args.query)
    else:
        # Interactive mode
        print("Weesa Research Agent (type 'exit' or Ctrl+C to quit)\n")
        while True:
            try:
                query = input("Research query: ").strip()
            except (KeyboardInterrupt, EOFError):
                print("\nGoodbye.")
                break

            if not query:
                continue
            if query.lower() in {"exit", "quit", "q"}:
                print("Goodbye.")
                break

            print(f"\n{'─' * 60}\n")
            agent.research(query)
            print(f"\n{'─' * 60}\n")


if __name__ == "__main__":
    main()

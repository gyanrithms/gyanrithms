# Weesa

A research agent powered by Claude. Weesa searches the web and synthesizes findings to answer your research questions.

## Setup

```bash
pip install -r requirements.txt
export ANTHROPIC_API_KEY=your_key_here
```

## Usage

**Single query:**
```bash
python main.py "What are the latest advances in fusion energy?"
```

**Interactive mode:**
```bash
python main.py
```

## How it works

Weesa uses Claude's tool-use capability in an agentic loop:

1. Claude receives your research query
2. Claude decides which tools to use (web search, summarization)
3. Tool results are fed back to Claude
4. Claude continues until it can provide a complete, cited answer

## Tools

| Tool | Description |
|------|-------------|
| `web_search` | Searches DuckDuckGo for up-to-date information |
| `summarize_text` | Condenses long text into a concise summary |

## Configuration

| Option | Default | Description |
|--------|---------|-------------|
| `--model` | `claude-opus-4-6` | Claude model to use |
| `--max-iterations` | `10` | Max agentic loop iterations |

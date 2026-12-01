#!/usr/bin/env python3
"""Configure the restored Pi profile to use an existing CLIProxyAPI server."""

import getpass
import json
import os
from pathlib import Path
import tempfile
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


class NoRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def configure():
    agent = Path.home() / ".pi/agent"
    models_path = agent / "models.json"
    settings_path = agent / "settings.json"
    models = json.loads(models_path.read_text())
    settings = json.loads(settings_path.read_text())

    default_url = "http://127.0.0.1:3425/v1"
    base_url = input(f"CLIProxyAPI base URL [{default_url}]: ").strip() or default_url
    base_url = base_url.rstrip("/")
    parsed = urlsplit(base_url)
    if (parsed.scheme not in {"http", "https"} or not parsed.hostname
            or parsed.username is not None or parsed.query or parsed.fragment):
        raise ValueError("Enter a base URL such as http://127.0.0.1:3425/v1.")
    if parsed.scheme == "http" and parsed.hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise ValueError("Use HTTPS for a proxy on another host, or connect through a local tunnel.")

    key = getpass.getpass("CLIProxyAPI client key: ").strip()
    if not key:
        raise ValueError("A CLIProxyAPI client key is required.")
    request = Request(f"{base_url}/models", headers={"Authorization": f"Bearer {key}"})
    with build_opener(NoRedirects()).open(request, timeout=10) as response:
        catalog = json.load(response)
    ids = sorted({row["id"] for row in catalog.get("data", [])
                  if isinstance(row, dict) and isinstance(row.get("id"), str) and row["id"]})
    if not ids:
        raise ValueError("The proxy returned no models. Check its provider configuration.")
    print("Models served by CLIProxyAPI:")
    for number, model_id in enumerate(ids, 1):
        print(f"  {number}. {model_id}")
    selected = input("Default model number [1]: ").strip() or "1"
    if not selected.isdecimal() or not 1 <= int(selected) <= len(ids):
        raise ValueError("Select a listed model number.")
    model = ids[int(selected) - 1]

    reasoning = input("Models that accept reasoning_effort (comma-separated numbers, Enter for none): ").strip()
    reasoning_numbers = [number.strip() for number in reasoning.split(",")] if reasoning else []
    if any(not number.isdecimal() or not 1 <= int(number) <= len(ids) for number in reasoning_numbers):
        raise ValueError("Enter only listed model numbers, separated by commas.")
    reasoning_ids = {ids[int(number) - 1] for number in reasoning_numbers}
    entries = []
    for model_id in ids:
        entry = {"id": model_id}
        if model_id in reasoning_ids:
            entry["reasoning"] = True
            entry["compat"] = {"supportsReasoningEffort": True, "thinkingFormat": "openai"}
        entries.append(entry)

    # The sync script excludes auth.json* files. mkstemp creates this one with mode 0600.
    with tempfile.NamedTemporaryFile(mode="w", dir=agent, prefix="auth.json.", delete=False) as secret:
        secret.write(key + "\n")
    os.replace(secret.name, agent / "auth.json.cliproxyapi-key")
    models.setdefault("providers", {})["cliproxyapi"] = {
        "baseUrl": base_url,
        "api": "openai-completions",
        "apiKey": '!cat "$HOME/.pi/agent/auth.json.cliproxyapi-key"',
        "models": entries,
    }
    settings.update(defaultProvider="cliproxyapi", defaultModel=model)
    models_path.write_text(json.dumps(models, indent=2) + "\n")
    settings_path.write_text(json.dumps(settings, indent=2) + "\n")
    print(f"Pi default: cliproxyapi/{model}")
    if model in reasoning_ids:
        print("Thinking effort enabled for the default model. Use /thinking in Pi.")
    else:
        print("Thinking effort is off for the default model. Select a model marked for reasoning to use /thinking.")


if __name__ == "__main__":
    try:
        configure()
    except HTTPError as error:
        raise SystemExit(f"CLIProxyAPI returned HTTP {error.code}. Check the URL and client key.")
    except (EOFError, OSError, ValueError, URLError) as error:
        raise SystemExit(f"CLIProxyAPI setup could not finish: {error}")

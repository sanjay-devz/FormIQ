import json
import os
from http.server import BaseHTTPRequestHandler
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ALLOWED_TONES = {"professional", "friendly", "concise", "persuasive"}
ALLOWED_VOICE_LEVELS = {"light", "balanced", "structured"}
ALLOWED_SPELLINGS = {"us", "uk"}
MAX_INPUT_CHARACTERS = 12_000


def _json_response(handler, status, payload):
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 64_000:
                _json_response(self, 413, {"error": "Request body is empty or too large."})
                return

            try:
                payload = json.loads(self.rfile.read(length))
            except (json.JSONDecodeError, UnicodeDecodeError):
                _json_response(self, 400, {"error": "Send a valid JSON request."})
                return

            text = payload.get("text") if isinstance(payload, dict) else None
            if not isinstance(text, str) or not text.strip():
                _json_response(self, 400, {"error": "Add some text to polish."})
                return
            text = text.strip()
            if len(text) > MAX_INPUT_CHARACTERS:
                _json_response(
                    self, 413,
                    {"error": f"Text must be {MAX_INPUT_CHARACTERS:,} characters or fewer."},
                )
                return

            if not isinstance(payload, dict):
                _json_response(self, 400, {"error": "Send a JSON object with the draft text."})
                return

            tone = payload.get("tone", "professional")
            voice_level = payload.get("voiceLevel", "balanced")
            spelling = payload.get("spelling", "us")
            if not isinstance(tone, str) or tone not in ALLOWED_TONES:
                _json_response(self, 400, {"error": "Choose a supported writing tone."})
                return
            if not isinstance(voice_level, str) or voice_level not in ALLOWED_VOICE_LEVELS:
                _json_response(self, 400, {"error": "Choose a supported voice setting."})
                return
            if not isinstance(spelling, str) or spelling not in ALLOWED_SPELLINGS:
                _json_response(self, 400, {"error": "Choose US or UK spelling."})
                return

            api_key = os.environ.get("OPENAI_API_KEY")
            if not api_key:
                _json_response(self, 500, {"error": "The writing service is not configured yet."})
                return

            tone_instructions = {
                "professional": "Use a polished, clear, composed professional tone.",
                "friendly": "Use a warm, approachable, natural tone.",
                "concise": "Make the message concise and direct while preserving necessary details.",
                "persuasive": "Use confident, clear, action-oriented language without inventing claims.",
            }
            voice_instructions = {
                "light": "Make light edits and preserve the writer's wording and voice as much as possible.",
                "balanced": "Improve clarity and grammar while preserving the writer's natural voice.",
                "structured": "Make stronger edits to structure and phrasing while preserving the writer's intent and voice.",
            }
            spelling_style = "British English" if spelling == "uk" else "American English"
            request_payload = {
                "model": os.environ.get("OPENAI_MODEL", "gpt-6-luna"),
                "instructions": (
                    "You are a careful writing and grammar editor. Rewrite the user's draft. "
                    "Preserve its original meaning and factual details. Do not add explanations, "
                    "quotes, headings, or claims. Return only the polished draft.\n"
                    f"{tone_instructions[tone]} {voice_instructions[voice_level]} "
                    f"Use {spelling_style} spelling."
                ),
                "input": text,
                "max_output_tokens": 1800,
            }
            variation = payload.get("variation", 0)
            if isinstance(variation, int) and variation > 0:
                request_payload["instructions"] += " For this retry, use a fresh phrasing while keeping the same meaning."
            request = Request(
                "https://api.openai.com/v1/responses",
                data=json.dumps(request_payload).encode("utf-8"),
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
                method="POST",
            )

            try:
                with urlopen(request, timeout=50) as response:
                    api_response = json.loads(response.read())
            except HTTPError as error:
                # Keep provider details and credentials out of the browser response.
                status = 503 if error.code == 429 or error.code >= 500 else 502
                _json_response(self, status, {"error": "The writing service could not complete this request. Please try again."})
                return
            except (URLError, TimeoutError, json.JSONDecodeError):
                _json_response(self, 503, {"error": "The writing service is temporarily unavailable. Please try again."})
                return

            polished = "".join(
                part.get("text", "")
                for item in api_response.get("output", [])
                if item.get("type") == "message"
                for part in item.get("content", [])
                if part.get("type") == "output_text"
            ).strip()
            if not polished:
                _json_response(self, 502, {"error": "The writing service returned an empty result. Please try again."})
                return

            _json_response(self, 200, {"polished": polished})
        except Exception:
            _json_response(self, 500, {"error": "Something went wrong while polishing the draft."})

    def do_GET(self):
        _json_response(self, 405, {"error": "Use POST to polish text."})

    def log_message(self, format, *args):
        # Avoid logging user text or provider request details.
        return

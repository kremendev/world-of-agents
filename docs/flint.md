# Flint: sending the Lead a task by voice

Flint Assistant is Dima's separate local assistant. This is World of Agents' side of "Hey Flint, ask the Lead to …":
Flint hands the hall one short task, the team pane shows it, and you decide. Off until you turn it on.

1. Type `/world-of-agents:setup-flint-write`. It writes a random key to `~/.world-of-agents/flint-key` and never shows it.
   `/world-of-agents:setup-flint-off` deletes it, and that counts at once.
2. Flint sends the task. Every open team pane shows it as "From Flint: …" within about 10 seconds. (In a session that
   was open before you turned Flint on, from your next message.)
3. **Put in the prompt box** puts exactly that line after your draft. You press Enter. **Dismiss** drops it. A task nobody
   used is gone after 10 minutes.

## What Flint sends

`POST http://127.0.0.1:4319/api/flint` (or the port in `~/.world-of-agents/port`), while a hall runs:

- the body: `{"text": "...", "at": <milliseconds since 1970>}`, nothing else. The text is one line of at most 500 visible
  characters, with no space at either end;
- `Content-Type: application/json`;
- `X-Flint-Proof`: HMAC-SHA256 of the exact body bytes under the key, as lower-case hex. The key itself is never sent.

```python
import hashlib, hmac, json, pathlib, time, urllib.request

def ask_lead(text: str) -> int:
    home = pathlib.Path.home() / ".world-of-agents"
    key = (home / "flint-key").read_text().strip().encode()
    body = json.dumps({"text": text, "at": int(time.time() * 1000)}).encode()
    request = urllib.request.Request(
        "http://127.0.0.1:4319/api/flint",
        data=body,
        headers={
            "Content-Type": "application/json",
            "X-Flint-Proof": hmac.new(key, body, hashlib.sha256).hexdigest(),
        },
    )
    with urllib.request.urlopen(request, timeout=3) as answer:
        return answer.status  # 204: the hall has it
```

| Answer | Why                                                                         |
| ------ | --------------------------------------------------------------------------- |
| 204    | Taken. It replaces a task still waiting                                     |
| 400    | Not exactly that body, too long, or it holds a character you couldn't see   |
| 401    | A wrong proof                                                               |
| 404    | Flint is switched off                                                       |
| 409    | More than a minute off the PC's clock, or not newer than the last one taken |
| 429    | Less than 10 seconds after the last one                                     |

A refused text is never cleaned and taken: what you read is what Flint sent. Flint reads the news and hears a room, so its
text is as untrusted as an agent's. Read it before you press Enter.

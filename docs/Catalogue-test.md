# A sold sculpture and a disconnected inbox should fail differently

If you ask to see a sculpture that has already sold, what should happen when the artist’s inbox is disconnected?

I build Mecenai, a local MCP server for artist catalogues. Our demo has no contact destination. That makes a weak test surprisingly easy to pass. Send a viewing request for a sold sculpture, check that it failed, and call it a day. Even a server that ignores availability entirely could pass that test by returning “contact disabled” every time.

I used two works and the same fictional visitor to tell the failures apart.

| Work | Answer to “How much?” | Expected result of a viewing request |
| --- | --- | --- |
| Tidal Form | €2,800 | The demo has no contact destination |
| Quiet Stone | Price on request | Outside the scope of this test |
| Salt Wind | Sold | The work is unavailable |

## Test the reason for a refusal

The two requests should both return `ok: false`. Only the available work should reach the check for a configured destination. If both responses say “contact disabled”, the test fails. It also fails if the server offers a viewing for the sold work.

Here’s a small exercise you can run with standard Python. Change the first error to `"contact disabled"` and watch the assertion catch the regression.

```python
sold = {"ok": False, "error": "this artwork is not available"}
available = {"ok": False, "error": "contact disabled"}
assert sold["ok"] is False and available["ok"] is False
assert sold["error"] == "this artwork is not available"
assert available["error"] == "contact disabled"
```

These are fixtures. For the integration test I replaced them with replies from a running server.

## Run the same checks over stdio

I used the unmodified Mecenai Developer 0.9.1 sample on Windows x64 with Python 3.12 and the Python MCP SDK 2.3.0. The script below expects the [installed demo](https://github.com/MonoVarTon/mecenai-showcase/blob/main/docs/INSTALL.md). It launches the local server using its generated configuration. Keep contact delivery disabled and use only the fictional data in the example.

Save the following as `catalogue_check.py` in the extracted package and run `.venv\Scripts\python.exe catalogue_check.py` from that directory. Run with assertions enabled.

```python
import asyncio
import json
import subprocess
import sys
from pathlib import Path

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


async def main():
    profile = Path("examples/tenants/atelier-demo/profile.json")
    if not __debug__ or json.loads(profile.read_text("utf8"))["contact_url"]:
        raise RuntimeError("Use the stock demo and enable assertions")
    raw = subprocess.check_output([sys.executable, "check.py", "--config"])
    conf = json.loads(raw)["mcpServers"]["mecenai"]
    assert conf["env"]["MECENAI_TENANT"] == "atelier-demo"
    assert Path(conf["env"]["MECENAI_TENANTS_DIR"]).resolve() == (
        Path("examples/tenants").resolve()
    )

    async with stdio_client(StdioServerParameters(**conf)) as streams:
        async with ClientSession(*streams) as client:
            await client.initialize()

            async def call(tool, **args):
                result = await client.call_tool(tool, args)
                assert not result.is_error, tool
                return json.loads(result.content[0].text)

            prices = {"tidal-form": "€2,800",
                      "quiet-stone": "price on request",
                      "salt-wind": "sold"}
            for slug, expected in prices.items():
                row = await call("get_price_rule", artwork_id=slug)
                assert row["price"] == expected, slug
                if slug == "quiet-stone":
                    assert "price_framed" not in row
                print(slug, row["price"])

            visitor = dict(name="Demo", email="test@example.invalid")
            for slug, reason in [
                ("salt-wind", "this artwork is not available"),
                ("tidal-form", "contact disabled"),
            ]:
                reply = await call("request_viewing", artwork_id=slug, **visitor)
                assert reply == {"ok": False, "error": reason}, slug
                print(slug, reply["error"])


asyncio.run(asyncio.wait_for(main(), timeout=30))
```

## What came back

```text
tidal-form €2,800
quiet-stone price on request
salt-wind sold
salt-wind this artwork is not available
tidal-form contact disabled
```

One detail caught me while writing this. The Python SDK version in the package exposes `result.is_error`. I first tried `result.isError` and got an attribute error. The SDK flag checks whether the tool call failed. A successful call can still return a business refusal in the JSON payload. That’s why the test checks both layers.

For Quiet Stone the check covers the public price field and the absence of a framed price. It doesn’t audit every text field for accidental disclosures. The two viewing calls verify the reasons returned to the client. To prove that no outbound request was attempted, add a recording test endpoint in an isolated environment and check its request count separately.

You can [try the three price answers in a browser](https://monovarton.github.io/mecenai-showcase/developer/#sample). The interactive example illustrates the rules. The test above uses a real stdio session.

# Run the local Mecenai MCP server

This guide covers the Python stdio package. It uses a fictional artist and a local catalogue. A website widget, hosting and a live contact destination require separate setup.

## Start in the extracted folder

Use Python 3.12. Create an isolated environment and install the dependencies.

```sh
python -m venv .venv
```

On Windows PowerShell run

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
$env:MECENAI_TENANTS_DIR = (Resolve-Path examples/tenants).Path
$env:MECENAI_TENANT = "atelier-demo"
.\.venv\Scripts\python.exe mcp_server.py
```

On macOS or Linux run

```sh
.venv/bin/python -m pip install -r requirements.txt
MECENAI_TENANTS_DIR="$PWD/examples/tenants" MECENAI_TENANT=atelier-demo .venv/bin/python mcp_server.py
```

The process waits for an MCP client on standard input. Stop the manual run with Ctrl+C. In a client supporting this configuration format, replace each absolute path and let the client start the process. On Windows use forward slashes and the interpreter under .venv/Scripts/python.exe.

```json
{
  "mcpServers": {
    "mecenai": {
      "command": "/absolute/path/.venv/bin/python",
      "args": ["/absolute/path/mcp_server.py"],
      "env": {
        "MECENAI_TENANTS_DIR": "/absolute/path/examples/tenants",
        "MECENAI_TENANT": "atelier-demo"
      }
    }
  }
}
```

## Verify the connection

Look for `find_artworks`, `list_artworks`, `get_artwork`, `get_price_rule` and `request_viewing`. Ask the client to call `get_artwork` and `get_price_rule` with `{"artwork_id":"tidal-form"}`. Confirm the bronze sculpture and €2,800. Read `catalog://artist` to check the price-free catalogue.

The sample profile has an empty contact URL. Use fictional data only. Never assume an enquiry reached an inbox until you verify the destination.

## Use your own catalogue

Copy examples/tenants/atelier-demo to a dedicated data directory under a new slug. Match the folder and profile slug, update profile.json and catalog.json, then point MECENAI_TENANTS_DIR at the parent and MECENAI_TENANT at the slug. Restart the client. Keep private notes and unpublished data out of the export. Review what your AI client sends to its provider.

Configure a compatible contact endpoint and verify a test enquiry before enabling viewing requests. The tool requests contact only. It cannot collect payment or confirm a booking.

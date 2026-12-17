# Release notes & tests

## Developer 0.9.1 · December 17, 2026

[Try the three price rules](https://monovarton.github.io/mecenai-showcase/developer/#sample) · [What the $160 package covers](https://monovarton.github.io/mecenai-showcase/developer/purchase/)

- Built the Windows package twice and verified its signed manifest against the copy downloaded from private storage.
- Connected through the Python MCP SDK and the app-server included with Codex Desktop. Both clients found five tools and returned the expected public, on-request and sold prices.
- Tested the signed package with simulated payments and email delivery. A temporary delivery failure retried with the same message key. A simulated refund invalidated the private download.
- Completed a virtual PayPal Sandbox purchase and full refund on 0.9.1. Repeated confirmation did not create a second charge. The original link stopped working after the refund.
- Separately verified delivery to Gmail, downloaded the matching ZIP and installed it on Windows. These tests used no real customer funds.
- Enabled direct PayPal checkout for Developer at USD 160. Invoice requests, galleries and platforms still use email.

ZIP SHA-256 `ede2a2fb64da9fc7f2d2ca7f785b274445e86d2c8624e99f0e47f8479c5c9457`

## Developer 0.9.1-rc.1 · December 17, 2026

One artist, one local catalogue. Developer is available by request for a one-time payment of $160. Online checkout is paused.

### What changed

The project selector now routes shared galleries and multi-seller platforms to separate enquiries. We also added a signed release manifest so we can verify the exact archive before installation.

### What we tested

Two clean Windows runs reproduced the same ZIP and verified its signature. An MCP client using the SDK found five tools. It returned €2,800 for Tidal Form, “price on request” for Quiet Stone and “sold” for Salt Wind.

In a simulated purchase, a buyer could download the verified ZIP from an email link. After a simulated refund, the same link stopped working.

### Still to verify

Setup in a desktop MCP app and delivery from a completed checkout to a real inbox.

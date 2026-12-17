# Release notes & tests

## Developer 0.9.1-rc.1 · December 17, 2026

One artist, one local catalogue. Developer is available by request for a one-time payment of $160. Online checkout is paused.

### What changed

The project selector now routes shared galleries and multi-seller platforms to separate enquiries. We also added a signed release manifest so we can verify the exact archive before installation.

### What we tested

Two clean Windows runs reproduced the same ZIP and verified its signature. An MCP client using the SDK found five tools. It returned €2,800 for Tidal Form, “price on request” for Quiet Stone and “sold” for Salt Wind.

In a simulated purchase, a buyer could download the verified ZIP from an email link. After a simulated refund, the same link stopped working.

### Still to verify

Setup in a desktop MCP app and delivery from a completed checkout to a real inbox.

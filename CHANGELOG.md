# Release notes & tests

## December 18, 2026 · Optional renewals and delivery checks

Developer for Windows still costs $160 once. You can now request a private renewal link near the end of your update period. An extra 12 months costs $49. You can keep using the version you downloaded if you skip renewal.

We tested duplicate confirmations, cancellation, an expired session and a refunded renewal using simulated payments. The original purchase remained available after the renewal refund. We also verified delivery of a test email and checked both live checkout forms without charging a card.

The Apple Silicon candidate is still in testing. It is not part of the Windows purchase.

## December 18, 2026 · Windows release and Apple Silicon preview

The $160 purchase delivers Developer 0.9.1 for Windows x64. We repeated the clean installation and verified all three sample answers. The storefront now distinguishes the software price from demo artwork prices.

A separate preview passed two setup runs and five MCP tool checks on macOS 15.8.3 (Apple Silicon, Python 3.12.10) via stdio. Desktop app testing on Mac is pending. The Mac preview is not included in checkout. Intel Macs and Linux are unsupported.

## Developer 0.9.1 · December 17, 2026

[Try the three price rules](https://monovarton.github.io/mecenai-showcase/developer/#sample) · [What the $160 package covers](https://monovarton.github.io/mecenai-showcase/developer/purchase/)

- Built the Windows package twice and verified its signed manifest against the copy downloaded from private storage.
- Connected through the Python MCP SDK and the app-server included with Codex Desktop. Both clients found five tools and returned the expected public, on-request and sold prices.
- Tested the signed package with simulated payments and email delivery. A temporary delivery failure retried with the same message key. A simulated refund invalidated the private download.
- Completed a virtual PayPal Sandbox purchase and full refund on 0.9.1. Repeated confirmation did not create a second charge. The original link stopped working after the refund.
- Separately verified delivery to Gmail, downloaded the matching ZIP and installed it on Windows. These tests used no real customer funds.
- Fixed a browser error when submitting the checkout form. We followed the public Buy with PayPal button to PayPal Live and verified the USD 160 order without taking payment.
- Added an in-browser PayPal invoice for studios buying the same one-artist package. In Sandbox we paid a USD 160 invoice, verified delivery was queued once and confirmed a full refund blocked access.
- Bound payment confirmation and cancellation to the order under review. Tested stale forms and repeat clicks. Email retries now reuse the same private link.
- Gallery and platform quotes are still handled by email.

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

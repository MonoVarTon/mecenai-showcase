[Mecenai](../README.md) / Developer

# Run the MCP server yourself

**Developer · $160 USD · one-time**

Developer 0.9.1 lets your MCP client ask one artist’s catalogue about price and availability. [Compare three sculptures in the browser](https://monovarton.github.io/mecenai-showcase/developer/#sample).

Your purchase includes 30 days of installation help by email and 12 months of updates. Keep your downloaded version indefinitely. You can buy another 12 months of updates for $49. No automatic renewal. [Read the purchase terms](https://monovarton.github.io/mecenai-showcase/developer/purchase/).

[Check your project type](https://monovarton.github.io/mecenai-showcase/developer/#fit) before ordering. If your team is installing for a gallery or independent sellers, choose the end project and ask for a scope review.

[Explore the package](https://monovarton.github.io/mecenai-showcase/developer/?ref=github) · [How ordering works](Ordering.md)

## Try a request before you integrate

Ask to see **Salt Wind**, then try the same request for **Tidal Form**. Salt Wind is sold, so the catalogue declines the viewing. Tidal Form is listed at €2,800. The sample has no contact destination, so the request cannot reach the artist. Show the visitor a different next step in each case.

[Compare the catalogue entries](https://monovarton.github.io/mecenai-showcase/developer/#sample) · [Check the tool responses](Catalogue-test.md)

## What arrives

A privately delivered Python MCP server for a local stdio client, dependency list, sample profile and catalogue, MIT notice and installation notes. Your developer supplies Python 3.12, an MCP client and the runtime environment. The price covers a prepared, verified package. Website installation, AI credits, cloud accounts, the cabinet and custom support are separate.

## Verified configuration

We verified the release manifest signature and tested five tools with the Python MCP SDK and Codex Desktop’s app-server on Windows. The price checks below matched in both clients. macOS and Linux are unverified.

[Read the five-call MCP test](Catalogue-test.md)

## First run

1. Verify the ZIP checksum and follow the [Windows setup guide](INSTALL.md). On Windows x64 with Python 3.12 and internet access, run `py -3.12 start.py` in the extracted folder to set up the demo and generate a client configuration.
2. Configure the client to launch the interpreter in that environment. An idle terminal is normal for stdio.
3. Run the following checks against the fictional catalogue before using your own records.

| Tool | Try this | Expected result |
| --- | --- | --- |
| `list_artworks` | Browse the demo catalogue | Work identifiers for follow-up |
| `find_artworks` | Search for Tidal Form | A matching bronze sculpture |
| `get_artwork` | Look up `tidal-form` and then an unknown ID | Dimensions for the first, an error for the second |
| `get_price_rule` | Compare `tidal-form`, `quiet-stone` and `salt-wind` | €2,800, private pricing and sold status respectively |
| `request_viewing` | Use a fictional test identity on a test system with a sold work | Rejected as unavailable |

Read `catalog://artist` for the catalogue without price rules. The sample contact URL is empty. To confirm delivery, connect a compatible staging destination and check the recipient with permission. Never forward a real collector’s details without their consent.

**Troubleshooting.** If no tools appear, confirm the absolute interpreter and script paths. If the wrong catalogue appears, verify the parent folder and tenant slug, then restart. The hosted service has a different tool set.

---

[Email hello@mecenai.app](mailto:hello@mecenai.app?subject=Mecenai%20Developer) · [Compare all four packages](../README.md#which-option-fits-your-project)

Hosting, AI usage and ongoing support are separate.

[Mecenai](../README.md) / Developer

# Run the MCP server yourself

**Developer · $160 USD · one-time**

Python package, fictional catalogue and setup guide.

[Check your project type](https://monovarton.github.io/mecenai-showcase/developer/#fit) before ordering. If your team is installing for a gallery or independent sellers, choose the end project and ask for a scope review.

[Explore the package](https://monovarton.github.io/mecenai-showcase/developer/?ref=github) · [How ordering works](Ordering.md)

## What arrives

A privately delivered Python MCP server for a local stdio client, dependency list, sample profile and catalogue, MIT notice and installation notes. Your developer supplies Python 3.12, an MCP client and the runtime environment. The price covers a prepared, verified package. Website installation, AI credits, cloud accounts, the cabinet and custom support are separate.

## First run

1. Extract the package and follow the [Windows, macOS or Linux instructions](INSTALL.md). On Windows with Python 3.12, run `py -3.12 start.py` in the extracted folder to set up the demo and generate a client configuration.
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

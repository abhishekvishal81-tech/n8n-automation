# TechGadgets India | Market Entry Decision Advisor

**MBA capstone • n8n workflow automation • Business strategy and financial modelling**

A decision-support prototype for comparing three illustrative smartwatch market-entry segments. It turns sales and cost assumptions into a transparent financial scenario, downside test and recommendation.

![Market Entry Advisor workflow diagram](assets/market-entry-workflow.svg)

## Workflow
```mermaid
flowchart LR
 A[Market assumptions] --> B[Validate inputs]
 B --> C[Calculate financial metrics]
 C --> D[Stress-test half market share]
 D --> E[Rule-based recommendation]
 E --> F[Results for human review]
```

## Reproduce the demo

1. Install Node.js 24, then n8n 2.x following [the official installation guide](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm.md).
2. Start your local n8n instance, then import `workflows/scenario-lab.json` from the workflow editor menu.
3. Select **Execute Workflow**. Inspect the **Calculate and assess** node for four synthetic scenario results.
4. Import `workflows/market-entry-form.json` for interactive entry; use the test form URL and review the calculated output. Never publish it to the public internet without appropriate authentication and deployment review.
5. Run `node tests/financial-metrics.test.cjs` to validate the calculations.

No API keys, paid plans, real customer information or external messaging are required for the demo.

**Verified 23 December 2026:** Node.js 24.24.0 / n8n 2.50.19 on Windows. Both workflows imported successfully. The Scenario Lab actually executed all four cases in n8n, and a browser submission produced the Premium segment financial report (INR 4,50,00,000 annual profit, 450% ROI, 500 break-even units). All outputs are from synthetic assumptions. Exact embedded-script tests also passed.

## Example outputs (illustrative only)

| Scenario | Assumed units | Annual profit (INR) | ROI | Profit at half share (INR) |
|---|---:|---:|---:|---:|
| Premium | 5,000 | 45,000,000 | 450% | 20,000,000 |
| Mid-Market | 22,500 | 109,500,000 | 1,825% | 53,250,000 |
| Budget | 100,000 | 198,000,000 | 4,950% | 98,000,000 |
| Adverse cost scenario | 10,000 | -7,000,000 | -175% | -4,500,000 |

These are fictional assumptions, not actual revenue forecasts. Annual profit = projected units × (price − unit cost) − annual fixed costs. ROI = annual profit / initial investment; investment payback = investment / positive annual profit (otherwise unavailable). Break-even volume is undefined when unit contribution is non-positive. The simplified model excludes taxes, working capital, financing and time value of money.

## What is implemented

- Credential-free n8n scenario workflow and manual financial model.
- Three market segments, downside scenario, input validation, and transparent rule-based flags.
- Interactive form workflow, verified in the actual n8n browser (Premium scenario).
- Original MBA materials and original 27-node architecture preserved.

## Original capstone vs. rebuilt demo

The 53-page PDF contains the original exported workflow definition, but PDF line wrapping breaks direct JSON parsing. This rebuilt demo is deliberately simplified and local-first. Original Gemini analysis, Google Docs/Slides/Drive, data table and Gmail notification branches are **not executed**; they require separately configured credentials, test data and explicit review before activation. The safe demo is not a production or live AI integration.

## Repository contents

| Path | Contents |
|---|---|
| `workflows/scenario-lab.json` | Importable n8n workflow, synthetic cases |
| `workflows/market-entry-form.json` | Interactive market assumptions form |
| `tests/financial-metrics.test.cjs` | Financial calculations and boundary checks |
| [Original capstone presentation](Automated%20Market%20Entry%20Decision%20Advisor%20_%20The%20Scrum%20Pack%20%281%29%20%282%29.pptx) | Project presentation |
| [Original workflow documentation](TechGadgets%20Market%20Entry%20Strategy%20Analyzer%20and%20Decision%20Advisor.pdf) | 53-page original documentation |

**Roadmap:** reconnect Gemini structured analysis with verified model output, create report exports, validate Google integrations using sandbox accounts, add review before notifications.

**Portfolio:** Abhishek Vishal • MBA (AI for Business Strategy) • [GitHub profile](https://github.com/abhishekvishal81-tech)

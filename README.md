# TechGadgets India — Market Entry Strategy Advisor

**MBA capstone | February 2026 | n8n workflow design and strategic analysis**

A decision-support workflow for comparing go-to-market scenarios for an illustrative smartwatch business. It combines form inputs, financial calculations, structured AI analysis and reporting integrations.

## Workflow at a glance

```text
Segment selection (Premium / Mid-market / Budget)
       |
Segment-specific strategy inputs
       |
Financial metric calculations
       |
Gemini-powered structured strategic analysis
       |
Document, presentation, CSV and notification branches
```

The published workflow design collects target price, unit cost, fixed costs, market size, expected market share, competitive intensity and investment. It includes calculations for revenue, cost, contribution, profit, ROI, break-even timing and a reduced-market-share scenario. Its AI analysis uses a structured output parser. The planned reporting branches use Google Docs, Google Slides, Google Drive, CSV export, an n8n data table and Gmail.

## Repository contents

| File | Description |
| --- | --- |
| [Capstone presentation](Automated%20Market%20Entry%20Decision%20Advisor%20_%20The%20Scrum%20Pack%20%281%29%20%282%29.pptx) | Smartwatch go-to-market strategy presentation (9 slides). |
| [Workflow documentation](TechGadgets%20Market%20Entry%20Strategy%20Analyzer%20and%20Decision%20Advisor.pdf) | PDF representation of the n8n workflow definition (53 pages). |

## Reuse and status

The workflow is documented as an inactive export in PDF form, not an import-ready JSON file or verified production deployment. This repository contains the original capstone deliverables. To reproduce it, recover an original workflow export, review its configuration and recreate it in a test n8n environment.

**Safety:** Before importing or activating any recovered workflow, remove or replace environment-specific webhook identifiers, credential references, template/document IDs and test recipient addresses with your own values. Keep secrets in the credential manager, use synthetic data and disable external email/reporting actions until reviewed. No integrations were executed during this documentation refresh.

**Portfolio case study · MBA in AI for Business Strategy.**

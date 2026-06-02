# Exploring CRM Systems Using Generative AI

## Student Information

Student: Andrew Xiong  
Course: ICS499 - Software Engineering and Capstone Project  
Assignment: Assignment 2 and FP1 - Exploring CRM Systems Using Generative AI  
Date Started: June 1, 2026  

## Executive Summary

This project explores Customer Relationship Management (CRM) systems using generative AI as a research assistant. The goal is to understand what CRM systems do, compare commercial and open-source CRM products, evaluate one open-source CRM, and propose a basic CRM architecture using HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, and MySQL.

CRM systems help organizations centralize customer data, manage sales pipelines, track leads, support customers, run marketing campaigns, and analyze business performance. Commercial CRMs such as Salesforce, HubSpot, Zoho CRM, and Microsoft Dynamics 365 provide polished cloud platforms with strong integrations and vendor support. Open-source CRMs such as SuiteCRM, EspoCRM, Odoo CRM, and Vtiger CRM provide more control over hosting, customization, and data ownership.

For the hands-on open-source CRM evaluation, this report focuses on Vtiger Open Source CRM. Vtiger was selected because it provides a mature CRM feature set, an official open-source edition, and a technology model that aligns well with the assignment's PHP/MySQL architecture discussion.

## AI Tools Used

The main AI tool used was ChatGPT. It was used to summarize CRM concepts, identify products for comparison, organize research findings, draft Markdown documentation, and develop a suggested CRM architecture. AI-generated information was checked against official product websites and documentation before being included.

## CRM Research Findings

CRM systems are used to manage relationships with customers and potential customers. They typically include modules for contacts, accounts, leads, opportunities, activities, tasks, support tickets, reports, and dashboards. CRM systems are important because they give teams a shared view of customer history and current business activity.

Common business benefits include:

- Better sales pipeline tracking
- Centralized customer records
- Improved customer service
- Marketing campaign management
- More accurate reporting and forecasting
- Less duplicated or lost customer information

The full research discussion is available in [crm_research.md](crm_research.md).

## CRM Product Comparisons

Commercial CRM products reviewed:

- Salesforce Sales Cloud
- HubSpot CRM
- Zoho CRM
- Microsoft Dynamics 365 Sales

Open-source CRM products reviewed:

- SuiteCRM
- EspoCRM
- Odoo CRM
- Vtiger CRM

The detailed comparison tables are in [crm_research.md](crm_research.md).

## Open Source CRM Evaluation

The selected open-source CRM is Vtiger Open Source CRM. Vtiger is a self-hosted CRM product with modules for leads, contacts, organizations, opportunities, activities, email, reports, and dashboards. It is a practical option for organizations that want a CRM they can host and customize themselves.

Required screenshots should be placed in the `screenshots/` folder:

- `login.png`
- `dashboard.png`
- `contacts.png`
- `leads.png`
- `reports.png`

## CRM Architecture Proposal

The proposed CRM architecture uses:

- Browser client with HTML, CSS, JavaScript, jQuery, and Bootstrap
- PHP application layer for routing, authentication, validation, and business logic
- MySQL database for persistent CRM data
- Optional libraries such as DataTables, Chart.js, PHPMailer, and Composer packages

The architecture diagram is located in `architecture/crm_architecture.png`.

## Prompt Engineering Examples

Useful prompts and AI reflection are documented in [prompts_used.md](prompts_used.md).

## Lessons Learned

AI tools are useful for quickly learning a new software domain and creating an organized research structure. However, CRM product information changes frequently, especially pricing, editions, and feature availability. Important claims need to be validated against official product websites and documentation. AI is helpful for first drafts and comparisons, but the student still needs to evaluate source quality, make recommendations, and explain tradeoffs.

## References

References are listed in [references.md](references.md).

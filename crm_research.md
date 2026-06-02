# CRM Research

## Part 1 - AI-Based CRM Discovery

### What Is CRM?

Customer Relationship Management (CRM) is a business strategy and software category focused on managing interactions with customers, leads, prospects, partners, and other external contacts. A CRM system stores customer information in one place so that sales, marketing, service, and management teams can work from the same data.

The purpose of CRM is to help an organization understand its customers, improve communication, track opportunities, and make better business decisions. Instead of storing customer information across spreadsheets, email inboxes, paper notes, and disconnected applications, CRM software creates a shared system of record.

CRM systems have evolved over time. Early CRM work was often manual and based on contact lists, call logs, and account notes. Later, businesses adopted database-driven sales force automation tools. Modern CRM systems are usually web-based platforms that include sales pipelines, marketing automation, customer support, analytics, dashboards, workflow automation, mobile access, and AI-assisted recommendations.

### Why Organizations Use CRM Systems

Organizations use CRM systems because customer relationships involve many people, tasks, and pieces of information. Without a CRM, customer data can become scattered and unreliable.

Common reasons organizations use CRM include:

- **Sales management:** Track leads, opportunities, deals, sales activities, forecasts, and quotas.
- **Customer management:** Maintain contact details, account history, communication records, preferences, and customer status.
- **Marketing:** Segment audiences, manage campaigns, track responses, and measure lead sources.
- **Customer support:** Record support tickets, service history, issues, resolutions, and follow-up tasks.
- **Reporting and analytics:** Monitor pipeline health, team performance, campaign results, customer trends, and revenue forecasts.

### Business Problems CRM Systems Solve

CRM systems solve practical business problems across many industries.

| Industry | CRM Problem Solved | Example |
| --- | --- | --- |
| Retail | Customer history is scattered across purchases, emails, and service requests. | A store can track purchase history and send targeted promotions to repeat customers. |
| Healthcare | Patient outreach and referral relationships require organized communication. | A clinic can manage referral contacts and track follow-up calls while protecting sensitive data. |
| Education | Admissions teams need to track prospective students through inquiry, application, and enrollment. | A college can manage leads from campus events and follow up with applicants. |
| Manufacturing | Sales teams need to manage distributors, quotes, opportunities, and long sales cycles. | A manufacturer can track account contacts, open deals, product interest, and post-sale service. |
| Nonprofits | Donor and volunteer relationships require long-term engagement. | A nonprofit can manage donors, campaigns, events, and donation history. |

### Major CRM Modules

Most CRM systems include these core modules:

- **Contacts:** Individual people such as customers, prospects, donors, or partners.
- **Accounts/Organizations:** Companies or institutions associated with contacts.
- **Leads:** Potential customers who have not yet been qualified.
- **Opportunities/Deals:** Active sales possibilities with estimated value and stage.
- **Activities:** Calls, meetings, emails, and notes connected to customer records.
- **Tasks:** Assigned follow-up work for users or teams.
- **Marketing Campaigns:** Campaigns, target lists, responses, and lead sources.
- **Customer Support Tickets:** Issues reported by customers and support resolution tracking.
- **Reports:** Structured views of CRM data for decision-making.
- **Dashboards:** Visual summaries of key performance indicators.

### AI Reflection for CRM Discovery

ChatGPT generated a useful first explanation of CRM concepts, modules, and industry examples. The response was mostly complete for an introductory assignment, but it needed validation because product capabilities and modern CRM terminology can change. I verified key concepts by comparing the AI response with official CRM product pages and documentation. I would consider the AI response trustworthy for general concepts, but not enough by itself for final product claims, pricing, or feature availability.

## Part 2 - AI-Assisted CRM Product Comparison

### Commercial CRM Products

| Product | Target Customer | Strengths | Weaknesses | Pricing Model |
| --- | --- | --- | --- | --- |
| Salesforce Sales Cloud | Mid-size to enterprise organizations, complex sales teams, companies needing heavy customization | Strong ecosystem, advanced sales automation, deep customization, AI features, broad integrations, mature reporting | Can be expensive, complex to configure, may require administrators or consultants | Subscription SaaS, usually priced per user per month by edition |
| HubSpot CRM | Small to mid-size businesses, marketing-driven companies, teams wanting easy adoption | User-friendly interface, free starting tier, strong marketing and sales integration, good onboarding experience | Advanced features can become expensive, customization depth is lower than Salesforce for complex enterprises | Freemium SaaS with paid hubs and upgraded tiers |
| Zoho CRM | Small and mid-size businesses looking for affordable CRM with broad business-suite integration | Competitive pricing, sales automation, workflow tools, AI assistant, integrates with Zoho business apps | Interface and configuration can feel less polished than premium enterprise platforms, advanced implementation can still require setup time | Subscription SaaS by edition, per user per month |
| Microsoft Dynamics 365 Sales | Enterprises and Microsoft-centered organizations using Outlook, Teams, Microsoft 365, Power Platform, and Azure | Strong Microsoft ecosystem integration, enterprise security, AI and Copilot features, flexible data and automation options | Can be complex and costly, best value usually comes when already invested in Microsoft platforms | Subscription SaaS, per user per month, often purchased with other Microsoft services |

### Open-Source CRM Products

| Product | Features | Technology Stack | Community Support | Ease of Installation |
| --- | --- | --- | --- | --- |
| SuiteCRM | Sales, contacts, accounts, leads, workflows, campaigns, cases, reports, dashboards | PHP, database backend such as MySQL/MariaDB; modern SuiteCRM versions include newer frontend architecture | Mature open-source community and commercial support options | Moderate; requires web server, PHP, database, and configuration |
| EspoCRM | Contacts, accounts, leads, opportunities, activities, calendar, email, reports, workflows through extensions | PHP, JavaScript, MySQL/MariaDB; official Docker option available | Active project with documentation, extensions, and forums | Relatively easy, especially with Docker |
| Odoo CRM | CRM pipeline, leads, activities, communication, reporting, integration with broader ERP modules | Python, PostgreSQL, JavaScript/web framework | Large global community and commercial ecosystem | Moderate; easy through hosted options, more involved when self-hosting |
| Vtiger CRM Open Source | Leads, contacts, organizations, opportunities, activities, email, reports, dashboards, extensions | PHP, MySQL/MariaDB, web server stack | Long-running community edition with forums, downloads, and marketplace extensions | Moderate; official download/Docker options, but self-hosting requires server setup |

### Analysis

The most popular commercial CRM appears to be Salesforce because of its long history, large ecosystem, broad enterprise adoption, and extensive third-party marketplace. Salesforce is often treated as the benchmark for enterprise CRM platforms.

The most mature open-source CRM appears to be SuiteCRM or Vtiger. SuiteCRM is widely recognized as a major open-source CRM successor to SugarCRM Community Edition, while Vtiger has a long history and a large user base for its open-source edition. For this assignment, Vtiger is selected for exploration because its open-source edition has an official demo and aligns closely with traditional PHP/MySQL CRM architecture.

For a small business, I would recommend HubSpot CRM if the business wants the easiest cloud-based start, or Zoho CRM if cost control and broader business-suite integration are priorities. If the business specifically wants open-source control, EspoCRM or Vtiger would be reasonable.

For a large enterprise, I would recommend Salesforce or Microsoft Dynamics 365 Sales. Salesforce is strong when the organization needs a powerful CRM ecosystem and deep customization. Microsoft Dynamics 365 is strong when the organization already uses Microsoft 365, Teams, Outlook, Azure, and Power Platform.

## Part 3 - Open Source CRM Exploration

### Selected CRM: Vtiger Open Source CRM

Vtiger Open Source CRM is a self-hosted CRM platform intended for organizations that want control over their CRM installation, data, and customization. It includes common CRM modules such as leads, contacts, organizations, opportunities, activities, dashboards, and reports.

### Installation Experience

For this assignment, Vtiger can be explored using the official Vtiger Open Source demo rather than a full local installation. This is useful because it allows the CRM interface and modules to be evaluated without configuring a local PHP, web server, and MySQL/MariaDB environment.

If installed locally, the expected setup would include:

- Web server such as Apache or Nginx
- PHP with required extensions
- MySQL or MariaDB database
- Vtiger application files
- Initial setup wizard for database and administrator account configuration

The main challenge with a local install would likely be matching PHP/database requirements and configuring the server correctly. AI can help by explaining installation steps and troubleshooting common PHP or database errors, but the final installation instructions should still be checked against official Vtiger documentation.

### Product Experience

Features that stand out:

- Full CRM module coverage for sales teams
- Leads, contacts, organizations, opportunities, and reports
- Familiar structure for users who have worked with traditional CRM systems
- Open-source edition for self-hosting and customization
- Official demo option for evaluation

Possible limitations:

- Self-hosting requires technical skill
- Interface may not feel as modern as some newer SaaS CRMs
- Advanced AI, automation, or cloud convenience features may require commercial products or extensions
- Long-term maintenance, upgrades, backups, and security are the organization's responsibility

I would use Vtiger in a real organization if the organization had technical support available and wanted control over hosting and customization. For a small company with no technical staff, a cloud CRM such as HubSpot, Zoho CRM, or Vtiger's cloud offering would be easier to maintain.

### Required Screenshots

The screenshots were captured from the official Vtiger Open Source demo. The public demo served some interface labels in Spanish, but each screen shows the required CRM area:

- `screenshots/login.png` - Vtiger login screen
- `screenshots/dashboard.png` - Main dashboard/home screen
- `screenshots/contacts.png` - Contacts module
- `screenshots/leads.png` - Leads module
- `screenshots/reports.png` - Reports or analytics module

## Part 4 - AI-Assisted CRM Architecture Exploration

### Functional Modules

A custom CRM built with HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, and MySQL should include these modules:

- **Authentication:** Login, logout, password reset, and session management.
- **Authorization:** User roles such as admin, manager, sales representative, and support representative.
- **Contacts:** Store individual customer and prospect records.
- **Accounts:** Store company or organization records.
- **Leads:** Track potential customers before they are converted.
- **Opportunities:** Track sales deals, deal value, probability, and stage.
- **Tasks and Activities:** Track calls, meetings, emails, notes, and follow-up actions.
- **Tickets:** Track support issues and resolution history.
- **Reports:** Provide filtered lists, summaries, charts, and exports.
- **Dashboards:** Show key metrics such as open leads, pipeline value, overdue tasks, and support volume.

### Database Design

Potential MySQL tables:

| Table | Purpose |
| --- | --- |
| `users` | Stores login accounts, names, emails, password hashes, and status. |
| `roles` | Defines user roles such as admin, manager, sales, and support. |
| `user_roles` | Connects users to one or more roles. |
| `accounts` | Stores companies or organizations. |
| `contacts` | Stores people connected to accounts. |
| `leads` | Stores unqualified or early-stage prospects. |
| `opportunities` | Stores potential deals and pipeline stages. |
| `activities` | Stores calls, meetings, emails, and notes. |
| `tasks` | Stores assigned work and due dates. |
| `tickets` | Stores customer support issues. |
| `campaigns` | Stores marketing campaigns. |
| `audit_logs` | Stores important record changes for accountability. |

### Useful Libraries

| Library | Purpose |
| --- | --- |
| Bootstrap | Provides responsive layout, forms, buttons, modals, tables, and navigation components. |
| jQuery | Simplifies DOM manipulation and AJAX requests in older PHP-style applications. |
| DataTables | Adds sorting, filtering, searching, and pagination to HTML tables. |
| Chart.js | Creates charts for dashboards and reports. |
| PHPMailer | Sends email notifications, password resets, and campaign emails through SMTP. |
| Composer | Manages PHP dependencies and autoloading. |
| PDO | Provides safer database access and prepared statements for MySQL queries. |

### Security Considerations

Security is critical because CRM systems store sensitive customer and business data.

- **Authentication:** Use secure login, session timeouts, and account lockout after repeated failures.
- **Authorization:** Enforce role-based access control so users only see data they are allowed to access.
- **Password security:** Store passwords with strong hashing such as `password_hash()` in PHP, not plain text.
- **SQL injection prevention:** Use prepared statements with PDO or MySQLi instead of building SQL strings directly from user input.
- **Cross-site scripting prevention:** Escape output in HTML and validate input before saving it.
- **CSRF protection:** Use CSRF tokens for forms that change data.
- **Data privacy:** Limit access to sensitive data, log important changes, back up securely, and follow applicable privacy rules.
- **Transport security:** Use HTTPS in production.

### MVP Proposal

The smallest useful CRM Version 1 should include:

- User login and roles
- Contacts module
- Accounts module
- Leads module
- Opportunities module
- Tasks and notes
- Basic dashboard
- Basic reports
- Search and filtering

This MVP would let a small sales team track prospects, customers, follow-up tasks, and deal progress. More advanced features such as marketing automation, customer support tickets, email integration, and AI recommendations could be added later.

### Architecture Diagram

The architecture diagram is saved in `architecture/crm_architecture.png`. The simple flow is:

```text
Browser
  |
HTML / CSS / JavaScript / jQuery / Bootstrap
  |
PHP Application Layer
  |
MySQL Database
```

## Part 5 - AI Reflection

AI was helpful for generating a starting structure, explaining CRM concepts, identifying products, and producing comparison criteria. It was less reliable for information that changes often, especially pricing, product editions, current feature packaging, and installation details. I validated important product claims using official vendor websites and documentation.

If I did this again, I would ask AI more specific prompts earlier, such as asking for separate research questions, table formats, installation checklists, and validation steps. I would trust AI as a research assistant, but not as the only source of truth for software evaluation.

# CRM Architecture Diagram Source

This file documents the diagram saved as `crm_architecture.png`.

```mermaid
flowchart TD
    A[Browser] --> B[HTML / CSS / JavaScript / jQuery / Bootstrap]
    B --> C[PHP Application Layer]
    C --> D[MySQL Database]
    C --> E[Email Service via PHPMailer]
    C --> F[Reports and Charts via Chart.js]
```

The main architecture flow is:

1. The user interacts with the CRM through a browser.
2. HTML, CSS, JavaScript, jQuery, and Bootstrap provide the user interface.
3. PHP handles authentication, authorization, validation, business logic, and database access.
4. MySQL stores CRM records such as users, contacts, leads, accounts, opportunities, tasks, and tickets.
5. Optional libraries support email notifications, reports, charts, and dependency management.

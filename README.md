Project: Turkish Payroll, HR and Accounting System (Multi-language)
Objective

Build a full-featured Payroll (Bordro) + HR (Human Resources) + Accounting system tailored for Turkey, with strict historical integrity, versioned payroll calculation engine, and enterprise-grade auditability.

The system must be:

Web-based (React frontend)
Backend with MSSQL support
Optional desktop usage (Electron or similar wrapper)
Multi-language (Turkish + English)
🌐 LANGUAGE REQUIREMENTS (CRITICAL)

The system MUST support two languages:

Supported languages:
Turkish (PRIMARY LANGUAGE)
English (SECONDARY LANGUAGE)
Rules:
Default language: Turkish
UI must be fully localized using an i18n system (e.g. react-i18next)
All system labels, menus, buttons, forms, validation messages must be translated
User interface should load in Turkish by default
English must be selectable in settings
Backend error messages and logs should be stored in English but can be displayed in Turkish UI
IMPORTANT:
The system logic is language-agnostic
UI content must NEVER be hardcoded; must use translation keys
Future languages must be easily extensible
🧠 CORE SYSTEM RULES (NON-NEGOTIABLE)
Payroll records are immutable once created
Any change in tax rules or calculation logic must NOT affect historical payrolls
Payroll engine must be versioned per period
Every payroll run must store:
Engine version
Tax configuration snapshot
Calculation timestamp
User who executed it
All system actions must be audited (audit log required)
🏗️ TECH STACK
Frontend: React (TypeScript preferred)
Backend: Node.js or .NET Core (choose best MSSQL integration approach)
Database: Microsoft SQL Server (MSSQL)
Desktop: Electron (optional)
API: RESTful (or GraphQL if justified)
Authentication: Role-based access control (RBAC)
Internationalization: i18n system required
👥 SYSTEM MODULES
1. Admin Panel
User & role management
System configuration
Payroll engine version control
Tax and deduction rules management
Department / company structure setup
System logs and audit monitoring
2. HR (Human Resources) Panel
Employee management
Employment records
Salary history tracking
Document management (personnel files)
Attendance (puantaj) management
Leave tracking
Promotions / salary changes
3. Accounting Panel
Payroll cost analysis
Monthly/yearly financial reports
Employee payment breakdowns
Export to Excel / PDF
Company-wide salary expenses
4. Employee Module

Each employee record must include:

Personal information
Job position and department
Salary history (immutable records)
Tax classification / risk classification
Employment start/end dates
Payment history
Document history
⏱️ ATTENDANCE SYSTEM (PUANTAJ)

Must support detailed tracking:

Daily working hours
Overtime (mesai)
Night shifts
Weekend work
Public holiday work
Leave types:
Annual leave
Sick leave
Unpaid leave
Additional entries:
Advances (avans)
Bonuses (prim)
Rewards (ödül)
Deductions

All entries must be:

Editable only with audit history
Traceable per user action
💰 PAYROLL ENGINE (MOST CRITICAL COMPONENT)
Requirements:
Fully modular payroll calculation engine
Versioned system (engine changes create new versions)
Period-based calculation (monthly/yearly configurable)
Historical payrolls must NEVER be recalculated automatically
Supported calculations:
Gross → Net salary
Net → Gross salary
Tax deductions (configurable)
Social security-like deductions
Employer cost calculation
Overtime calculation
Bonus / reward handling
Advance deductions
🇹🇷 TURKEY-SPECIFIC REQUIREMENT
Tax rules must support Turkish labor system logic
Tax rates must be configurable (not hardcoded)
Risk-based classification:
Low risk
Dangerous
Highly dangerous jobs
Each classification may have different tax percentages
VERSIONING RULE

Each payroll run must store:

Payroll engine version ID
Tax rule snapshot at time of execution
Employee salary snapshot
Attendance snapshot

This ensures:

Historical payroll can always be reproduced exactly.

📁 DOCUMENT MANAGEMENT (PERSONNEL FILES)

Each employee must support file uploads:

Contracts
Identity documents
Certificates
Medical reports
Disciplinary records
Misc documents

Requirements:

File categorization
Upload history
Version tracking
Access control per role
💵 SALARY HISTORY SYSTEM
Salary changes must be tracked over time
Each salary update must have effective date
Previous salaries must remain unchanged
Payroll must use salary valid at that time period
Historical salary changes must be viewable
📊 PAYROLL OUTPUTS

Each payroll must generate:

Employee payslip (PDF)
Detailed breakdown:
Base salary
Overtime
Bonuses
Rewards
Advances
Deductions
Taxes
Net salary
Employer total cost
Export formats:
PDF
Excel
🔐 AUDIT SYSTEM (MANDATORY)

Every action must be logged:

User login/logout
Data creation/update/deletion
Salary changes
Payroll generation
Rule changes
File uploads

Logs must include:

User ID
Timestamp
Action type
Before/after values (if applicable)
🗄️ DATABASE (MSSQL)

Design normalized schema including:

Users
Roles
Permissions
Employees
SalaryHistory
AttendanceRecords
OvertimeRecords
PayrollRuns
PayrollItems
PayrollEngineVersions
TaxRules
Documents
AuditLogs
Departments
Positions
Companies
Advances / Bonuses / Rewards tables
🖥️ FRONTEND REQUIREMENTS
Modern React UI
Fully responsive design
Role-based UI rendering
Dashboard with KPIs:
Total employees
Monthly payroll cost
Overtime summary
Multi-language support (i18n required)
Clean admin UX
📦 OPTIONAL FEATURES
Multi-company support (multi-tenant architecture ready)
API integrations (ERP systems)
Notification system (salary processed, approvals)
Background job processing for payroll runs
🚀 DELIVERY EXPECTATIONS

Jules must generate:

Full project structure (frontend + backend)
MSSQL schema + migrations
React UI base with i18n setup
Admin / HR / Accounting panels
Payroll engine (versioned system)
Attendance system
Employee management module
Document management system
Audit log system
Sample seed data
Documentation for setup
⚠️ FINAL CRITICAL RULE

Payroll history is immutable.
No configuration change can modify past payroll results.
Any update must only apply to future periods via versioning.

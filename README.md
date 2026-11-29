# ANDHRA PRADESH VILLAGE SERVICES & GOVERNANCE PORTAL
### ఆంధ్రప్రదేశ్ గ్రామ పంచాయతీ సేవల & పారదర్శక పాలనా వేదిక
**State-Wide Portal:** Andhra Pradesh, India (Parchuru Mandal, Bapatla District & Statewide Configurable)  
**Backend:** PHP 8.2+ with PDO & MariaDB / MySQL Relational Database  

---

## 🌟 Overview & Purpose
**“Andhra Pradesh Village Services & Governance Portal”** is a citizen-first rural digital governance platform engineered for Andhra Pradesh. It bridges rural citizens, Ward Members, Village Presidents (Sarpanches), and Panchayat Secretaries (Administrators) with end-to-end transparency:

- **Full PHP & MySQL Backend**: All modules—from the Districts Explorer and Panchayat Funds Ledger to Citizen Grievance Redressal and Official Roster—are powered by a normalized MySQL schema (`village_panchayat_db`) using PHP Data Objects (PDO) with prepared statements.
- **Districts & Villages Explorer**: Interactive explorer for all 28 reorganized Andhra Pradesh districts, dynamically counted, with hierarchical drilldown to Mandals, Gram Panchayats, and Secretariats.
- **Citizen Grievance Redressal**: Grievance filing, multi-channel Contact Preferences (SMS, WhatsApp, Voice Call, Email), automated tracking numbers (`GRV-2026-XXXX`), status progression, and citizen confirmation/reopening workflows.
- **Citizen Privacy Shield**: Sensitive citizen information (mobile numbers and names) is masked for public transparency views (`98******23`, `Sri G. V*********`), only visible in full to authenticated staff or the filing villager.
- **Panchayat Leadership & Member Profiles**: Profiles for the Sarpanch, Panchayat Secretary, and Ward Members with education, experience, elective tenure, and administrator approval workflows.
- **Public Funds Ledger & Projects**: Double-entry ledger displaying allocations, revenue sources (State Grants, Central Finance Commission, House/Water Taxes), expenditures, and active village infrastructure projects.
- **Taxes & Welfare Schemes**: Property tax, water tax, and trade license registers alongside central and state employment schemes (MGNREGA, PMEGP).
- **Bilingual Accessibility**: Instant English and Telugu toggle (`English | తెలుగు`), high-contrast typography, and elderly-friendly text scaling.

---

## ⚙️ System Requirements & Architecture

- **Web Server**: Apache (via XAMPP) or PHP Built-in Server (`php -S localhost:8080`)
- **PHP Version**: PHP 8.0 or higher (PHP 8.2+ recommended)
- **Required PHP Extensions**:
  - `pdo_mysql` (for secure MySQL connectivity)
  - `mbstring` (for multilingual Telugu and UTF-8 processing)
  - `session` (for secure HTTP session management)
  - `openssl` (for CSRF token generation)
- **Database**: MySQL 5.7+ or MariaDB 10.4+ with `utf8mb4` character set support
- **Architecture Pattern**: Decoupled MVC / RESTful API backend communicating with reactive frontend store.

---

## 🚀 Local Setup & Installation

### Step 1: Database Setup
1. Start your MySQL / MariaDB service (e.g. from the XAMPP Control Panel or command line).
2. Create and seed the database using **one** of the following methods:

#### Method A: Automated Migration Runner (Recommended)
Run the bundled database setup script via PHP CLI:
```powershell
c:\xampp\php\php.exe setup_db.php
```
*This automatically creates the database `village_panchayat_db`, constructs all 18 tables, and seeds starter data.*

#### Method B: Manual MySQL CLI Import
```powershell
c:\xampp\mysql\bin\mysql.exe -u root -p < database\schema.sql
```
*(Press Enter when prompted for password if using default XAMPP with no password).*

---

### Step 2: Database Configuration
The application stores database credentials safely outside the public document paths:
1. Locate [`config/config.example.php`](file:///c:/xampp/htdocs/MY%20PROJECTS/config/config.example.php).
2. Copy it to [`config/config.php`](file:///c:/xampp/htdocs/MY%20PROJECTS/config/config.php) (if not already present):
```powershell
Copy-Item config\config.example.php config\config.php
```
3. Edit `config/config.php` with your local database credentials:
```php
return [
    'db' => [
        'host' => '127.0.0.1',
        'port' => 3306,
        'dbname' => 'village_panchayat_db',
        'username' => 'root',
        'password' => '', // Set your MySQL password here
        'charset' => 'utf8mb4'
    ],
    'app' => [
        'name' => 'Our Village Panchayat Portal',
        'env' => 'development', // 'development' or 'production'
        'debug' => true,
        'url' => 'http://localhost:8080'
    ]
];
```
> [!NOTE]
> The `config/` directory includes a `.htaccess` file containing `Deny from all` to block direct browser access to credential files.

---

### Step 3: Running the Application Locally

#### Option A: Built-in Development Server (Recommended)
Run the bundled PowerShell launcher:
```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```
This automatically invokes PHP's built-in web server and opens the application at:
👉 **`http://localhost:8080/`** (or `http://localhost:8080/index.php`)

#### Option B: XAMPP Apache
If your project is located in `c:\xampp\htdocs\MY PROJECTS`:
1. Start **Apache** and **MySQL** from XAMPP Control Panel.
2. Open your browser and navigate to:
👉 **`http://localhost/MY%20PROJECTS/index.php`**

---

## 🔑 Demo Credentials & Accounts

The database comes pre-seeded with test accounts for each role (Default password: `admin123` or `admin`):

| Role | Name | Email | Default Password | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Panchayat Secretary (Admin)** | Sri K. Rama Krishna Reddy | `admin.sec.demo@gmail.com` | `admin123` | Full statutory administrative & financial approval rights |
| **Village President (Sarpanch)** | Smt. Mandava Venkata Lakshmi | `president.demo@gmail.com` | `admin123` | Executive leadership view & village-wide approvals |
| **Ward Member (Ward 3)** | Smt. Yeluri Sujatha | `ward3.member.demo@gmail.com` | `admin123` | Ward 3 grievance handling desk |
| **Ward Member (Ward 6)** | Sri G. Sivaiah | `ward6.member.demo@gmail.com` | `admin123` | Ward 6 grievance handling desk |
| **Resident Citizen** | Sri G. Venkateswarlu | `citizen.demo@gmail.com` | `admin123` | Citizen portal, tax dues, and grievance filing |
| **Ward Member Applicant** | Sri M. Anjaneyulu | `ward2.pending@gmail.com` | `admin123` | Demonstrates pending administrator approval queue |

---

## 🔒 Security Architecture

1. **SQL Injection Prevention**:
   - Every single database transaction in `includes/db.php` and `api/*.php` uses **PDO prepared statements** with strict parameter binding.
   - Dynamic user parameters are never concatenated directly into SQL query strings.
2. **Cross-Site Scripting (XSS) Prevention**:
   - Strict output sanitization and escaping using HTML5 UTF-8 entity encoding (`e()` helper function in `includes/helpers.php`).
   - Server-side input sanitization via `strip_tags()` and length constraints.
3. **Cross-Site Request Forgery (CSRF) Prevention**:
   - Cryptographically secure 64-character hex tokens generated per session via `random_bytes(32)`.
   - Frontend passes `X-CSRF-Token` header on state-changing API requests (POST/PUT/DELETE).
4. **Credential Security**:
   - Passwords stored using modern `password_hash()` with `PASSWORD_DEFAULT` (bcrypt).
   - Compatibility upgrade layer that automatically upgrades SHA-256 legacy seed hashes to bcrypt upon first successful login.
5. **Role-Based Access Control (RBAC)**:
   - Enforced on both server-side (`Auth::requireRole()`) and client UI.
   - Citizens cannot escalate privileges to ward members or administrators during self-registration.
6. **Data Privacy Masking**:
   - `maskPhoneNumber()` masks citizen phone numbers (`98******23`).
   - `maskCitizenName()` protects citizen privacy in public grievance rosters (`Sri G. V*********`).

---

## 📂 Project Directory Structure

```
c:\xampp\htdocs\MY PROJECTS\
├── index.php                 # Main PHP entry point with session bootstrap & HTML markup
├── index.html                # Client-side fallback HTML entry point
├── serve.ps1                 # Local web server runner script (port 8080)
├── setup_db.php              # Automated database migration and seeding runner
├── README.md                 # Complete system documentation
│
├── config/
│   ├── .htaccess             # Apache access restriction blocking external config reads
│   ├── config.example.php    # Template configuration file for database credentials
│   └── config.php            # Active local configuration (host, user, pass, dbname)
│
├── database/
│   └── schema.sql            # Normalized 18-table relational schema & seed data (utf8mb4)
│
├── includes/
│   ├── db.php                # Singleton PDO database connector with error exception handling
│   ├── helpers.php           # Security helpers (XSS escaping, validation, CSRF, privacy masking)
│   └── auth.php              # Authentication manager, session handler & RBAC authorization
│
├── api/
│   ├── bootstrap.php         # Aggregates and serves all 18 database modules on application load
│   ├── auth.php              # Login, Google login, registration, logout, and staff approval
│   ├── complaints.php        # Grievance registration, tracking, status updates & citizen confirmation
│   ├── funds.php             # Financial allocations, double-entry ledger & new transactions
│   ├── projects.php          # Village infrastructure projects & progress milestones
│   ├── members.php           # Public official profiles and official roster
│   ├── taxes.php             # House, water, and trade tax assessments & payments
│   └── notifications.php     # Citizen and official in-app notifications
│
├── css/
│   └── styles.css            # Portal design system, typography & AP government color tokens
│
└── js/
    ├── app.js                # Frontend application controller & UI routing
    ├── store.js              # Reactive state store with server sync via fetch & CSRF headers
    ├── districts-data.js     # AP 26 reorganized districts & dynamic count helpers
    ├── i18n.js               # Complete English & Telugu localization dictionary
    └── data.js               # Initial static fallback datasets
```

---

## 🛠️ Verification & Troubleshooting

- **Check PHP PDO MySQL Driver**: Run `php -m | findstr pdo_mysql`. If not listed, enable `extension=pdo_mysql` in `php.ini`.
- **Database Connection Error**: Verify that MySQL is running on port 3306 and check credentials in `config/config.php`.
- **Resetting Database to Clean State**: Re-run `c:\xampp\php\php.exe setup_db.php` at any time to re-import the clean schema and seed data.


# VetSim
First Anesthetic Virtual Simulator

# VetSim

VetSim is a web application to simulate veterinary anesthesia scenarios for educational and research purposes. Users can view and interact with dynamic veterinary patient data, apply drugs, and see real-time physiological responses, all in a safe, virtual setting[file:21].

---

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Setup Instructions](#setup-instructions)
  - [Windows (XAMPP)](#windows-xampp)
  - [macOS (MAMP)](#macos-mamp)
- [Database Configuration](#database-configuration)
- [Troubleshooting](#troubleshooting)
- [Citations & Acknowledgements](#citations--acknowledgements)

---

## Project Overview

- Simulates anesthetic monitoring and decision-making for veterinary cases.
- Patient parameters (heart rate, respiratory rate, ETCO2, temperature, ECG, SPO2, SAP, DAP, MAP) update dynamically based on interventions[file:21].
- Provides hands-on training to prepare students and professionals for real-world scenarios.

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES5/ES6)
- **Backend:** PHP (5.4+), MySQL (7.2+)
- **Containers & Deployment:** Docker scripts
- **Local Hosting:** LAMP (Windows) or MAMP (macOS)
- **Design & Docs:** Figma (wireframes in `/documentation`)[file:21].

---

## Setup Instructions

### Windows (XAMPP)

1. **Install XAMPP**
   - Download from the [XAMPP website](https://www.apachefriends.org/index.html) and install.
2. **Clone the Repository**
   - Open Git Bash and navigate to `C:/xampp/htdocs`: git clone REPO_URL
3. **Start XAMPP**
- Launch XAMPP and start both Apache and MySQL servers.
4. **Import Database**
- Visit [localhost/phpmyadmin](http://localhost/phpmyadmin) and import `vetsim_mysql_backup.sql` (or equivalent) found in the repository.
5. **Run the Website**
- In a web browser, go to `http://localhost/<repo-folder>`.

### macOS (MAMP)

1. **Install MAMP**
- Download and install from the [MAMP website](https://www.mamp.info/en/).
2. **Clone the Repository**
- Open Terminal and navigate to `/Applications/MAMP/htdocs`: git clone REPO_URL
3. **Start MAMP**
- Open MAMP and start the servers.
4. **Import Database**
- Go to [localhost/phpmyadmin](http://localhost/phpmyadmin) and import the included SQL file.
5. **Run the Website**
- Visit `http://localhost:<MAMP-port>/<repo-folder>` in your browser.

---

## Database Configuration

- The SQL file for initializing your database is located at the project root (e.g., `vetsim_mysql_backup.sql`).
- Update database credentials in your PHP configuration files to match your MySQL setup.

---

## Troubleshooting

- **Database issues:** Confirm that the configured database username, password, and database name in your PHP files match your MySQL setup.
- **Website not loading:** Check error logs in your XAMPP or MAMP installation under `/apache2/logs`.
- For more help, see troubleshooting tips in the `/documentation` folder.

---

## Citations & Acknowledgements

- Project created for CSCI X691 (Instructors: Dr. Etemad & Dr. Amy Birchall)[file:21].
- Design wireframes: contact the team for Figma access.
- Fonts, scripts, and external resources noted in `/documentation`.
- This is a collaborative student project overseen by Team VetSim.

---

**For further module breakdowns and contributions, see the `/documentation` folder and individual READMEs.**

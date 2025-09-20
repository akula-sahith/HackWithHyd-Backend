This is the **backend for our HackWithHyd project -> CFO Helper**, built using **Node.js + Express + MongoDB**, and powered by **FlexPrice** for financial simulations.

It supports:
- **Startups**: Run financial "what-if" simulations (powered by FlexPrice).
- **Student Organizers**: Manage event budgets, sponsorships, and expenses.
- **Users**: Firebase-authenticated, with credit-based simulation usage.

---

## ✨ Features

### 🔹 Startups
- Store key financial data:
  - Capital, employees, salaries, expenses, revenue
- Run **FlexPrice-powered simulations**:
  - Hiring new employees
  - Adjusting salaries
  - Changing expenses
  - Increasing revenue
- Get **runway & budget impact reports**

### 🔹 Student Organizers
- Store and manage:
  - Event budgets
  - Sponsorships
  - Prize pool
  - Marketing & expenses
- Simulate different budget allocation strategies

### 🔹 Users
- Firebase-authenticated
- Roles:
  - `startup`
  - `student_organizer`
- Free **15 FlexPrice credits** to run simulations

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** Firebase UID integration
- **Simulation Engine:** FlexPrice SDK (for financial calculations)
- **Other:** dotenv, cors, nodemon

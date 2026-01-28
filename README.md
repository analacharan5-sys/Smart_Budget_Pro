# 💸 Smart Budget Pro

### A Dynamic Expense Tracker with Data Visualization

**Smart Budget Pro** is a client-side web application designed to help users track their monthly expenses effectively. It solves the problem of financial disorganization by providing a clean, interactive interface to log transactions, monitor budget limits, and visualize spending habits—all without needing a backend server.

---

## ❓ Problem Statement
Tracking daily expenses using mental notes or static Excel sheets is often tedious and error-prone. Many people struggle to realize they have overspent until it is too late.

**Smart Budget Pro solves this by:**
1.  Providing immediate visual feedback (Red/Green progress bars) on spending.
2.  Categorizing expenses to identify where money is going.
3.  Persisting data locally so users don't lose progress on page refresh.

---

## ✨ Features Implemented
* **💰 Budget Management:** Set a monthly budget and track remaining balance in real-time.
* **📝 Expense Logging:** Add expenses with Title, Amount, Category, and Date.
* **💾 Local Storage:** Uses browser `localStorage` to save data permanently between sessions.
* **📊 Data Visualization:** Integrates **Chart.js** to display a doughnut chart of spending by category.
* **🌗 Dark Mode:** A fully functional theme toggle for day/night usage.
* **📂 Filter & Search:** Filter expense history by specific categories (e.g., Food, Transport).
* **📥 Export to CSV:** One-click download of all data to Excel for external analysis.
* **🎨 Dynamic UI:** Progress bar changes color based on budget health; smooth animations for adding/deleting items.

---

## 🛠️ DOM Concepts Used (Technical Implementation)
This project strictly adheres to the "No Frameworks" rule and relies heavily on Vanilla JavaScript and DOM manipulation:

1.  **Element Creation (`document.createElement`)**:
    * Used to dynamically generate `<li>` items for the expense list inside the `render()` function.
2.  **Event Delegation (`e.target.closest`)**:
    * Instead of attaching listeners to every "Delete" button, a single listener is attached to the parent list (`<ul>`). We use event bubbling to detect clicks on dynamic elements.
3.  **DOM Updates**:
    * `innerHTML` and `textContent` are used to update the Summary Cards (Total, Spent, Remaining) instantly upon user interaction.
4.  **Style Manipulation**:
    * The **Progress Bar** width is calculated via JS and applied using `style.width`.
    * The `classList.toggle` method is used for switching **Dark Mode** and highlighting **Over Budget** warnings.
5.  **Form Handling**:
    * `e.preventDefault()` prevents the page from reloading on form submission.
    * Input validation ensures no empty or negative numbers are entered.

---

## 📂 Project Structure
```text
/SmartBudgetPro
│
├── index.html      # Main structure and UI layout
├── style.css       # Styling, Variables (CSS custom properties), and Animations
├── script.js       # All logic, DOM manipulation, and LocalStorage handling
└── README.md       # Project documentation

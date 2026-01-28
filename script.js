// --- Selectors ---
const budgetInput = document.getElementById("budgetInput");
const setBudgetBtn = document.getElementById("setBudgetBtn");
const totalBudgetEl = document.getElementById("totalBudget");
const totalSpentEl = document.getElementById("totalSpent");
const remainingEl = document.getElementById("remaining");
const remainingBox = document.getElementById("remainingBox");
const progressBar = document.getElementById("progressBar");
const budgetError = document.getElementById("budgetError");

const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("expenseTitle");
const amountInput = document.getElementById("expenseAmount");
const categoryInput = document.getElementById("expenseCategory");
const dateInput = document.getElementById("expenseDate");
const expenseError = document.getElementById("expenseError");

const expenseList = document.getElementById("expenseList");
const filterCategory = document.getElementById("filterCategory");
const emptyState = document.getElementById("emptyState");
const themeToggle = document.getElementById("themeToggle");
const exportBtn = document.getElementById("exportBtn");
const resetBtn = document.getElementById("resetBtn");

let myChart = null; // Variable to store the chart instance

// --- State Management ---
let budget = Number(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let isDarkMode = localStorage.getItem("darkMode") === "true";

// --- Initialization ---
if (isDarkMode) document.body.classList.add("dark-mode");
// Set today's date as default
dateInput.valueAsDate = new Date(); 
render();

// --- Event Listeners ---

// 1. Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  isDarkMode = !isDarkMode;
  localStorage.setItem("darkMode", isDarkMode);
  updateChart(); // Refresh chart colors
});

// 2. Set Budget
setBudgetBtn.addEventListener("click", () => {
  const value = Number(budgetInput.value);
  if (value <= 0) {
    budgetError.textContent = "Please enter a valid amount.";
    return;
  }
  budget = value;
  localStorage.setItem("budget", budget);
  budgetInput.value = "";
  budgetError.textContent = "";
  render();
});

// 3. Add Expense
expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  expenseError.textContent = "";

  if (budget <= 0) {
    expenseError.textContent = "Please set a budget first.";
    return;
  }

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!title || amount <= 0 || !category || !date) {
    expenseError.textContent = "Please fill in all fields.";
    return;
  }

  const newExpense = {
    id: Date.now(),
    title,
    amount,
    category,
    date
  };

  expenses.push(newExpense);
  
  // Clear form
  titleInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";
  dateInput.valueAsDate = new Date(); // Reset to today

  saveAndRender();
});

// 4. Delete Expense
expenseList.addEventListener("click", (e) => {
  if (e.target.closest(".delete-btn")) {
    const id = Number(e.target.closest(".delete-btn").dataset.id);
    expenses = expenses.filter(exp => exp.id !== id);
    saveAndRender();
  }
});

// 5. Filter Change
filterCategory.addEventListener("change", render);

// 6. Reset Data
resetBtn.addEventListener("click", () => {
  if (confirm("Are you sure? This will wipe all data.")) {
    localStorage.clear();
    location.reload();
  }
});

// 7. Export to CSV (Excel)
exportBtn.addEventListener("click", () => {
  if(expenses.length === 0) {
    alert("No data to export!");
    return;
  }
  
  let csvContent = "data:text/csv;charset=utf-8,ID,Title,Amount,Category,Date\n";
  
  expenses.forEach(e => {
    csvContent += `${e.id},${e.title},${e.amount},${e.category},${e.date}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "budget_data.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// --- Functions ---

function saveAndRender() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}

function render() {
  expenseList.innerHTML = "";
  
  // Filter logic
  const visibleExpenses = filterCategory.value === "All"
    ? expenses
    : expenses.filter(e => e.category === filterCategory.value);

  // Stats
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalSpent;
  const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;

  // Update DOM
  totalBudgetEl.textContent = formatMoney(budget);
  totalSpentEl.textContent = formatMoney(totalSpent);
  remainingEl.textContent = formatMoney(remaining);
  
  progressBar.style.width = `${Math.min(percentage, 100)}%`;
  progressBar.style.backgroundColor = percentage > 100 ? "#ef4444" : "#6366f1";
  
  if (remaining < 0) remainingBox.classList.add("over-budget");
  else remainingBox.classList.remove("over-budget");

  // Empty State
  if (visibleExpenses.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  // Render List
  visibleExpenses.slice().reverse().forEach(exp => { // Show newest first
    const li = document.createElement("li");
    li.className = "expense-item";
    li.innerHTML = `
      <div class="item-left">
        <span class="item-title">${exp.title}</span>
        <span class="item-date">${exp.date} • <span style="color:var(--primary)">${exp.category}</span></span>
      </div>
      <div class="item-right">
        <span class="item-amount">₹${formatMoney(exp.amount)}</span>
        <button class="delete-btn" data-id="${exp.id}">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;
    expenseList.appendChild(li);
  });

  updateChart();
}

function updateChart() {
  const ctx = document.getElementById('expenseChart').getContext('2d');
  
  // Aggregate data for chart
  const categories = {};
  expenses.forEach(e => {
    categories[e.category] = (categories[e.category] || 0) + e.amount;
  });

  const labels = Object.keys(categories);
  const data = Object.values(categories);

  // Destroy old chart if exists to avoid glitches
  if (myChart) myChart.destroy();

  // Create new Chart
  myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: isDarkMode ? '#f9fafb' : '#1f2937' // Dynamic text color
          }
        }
      }
    }
  });
}

function formatMoney(amount) {
  return amount.toLocaleString("en-IN");
}
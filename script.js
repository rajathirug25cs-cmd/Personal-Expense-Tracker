// Personal Expense Tracker - web version
// Expenses are saved in localStorage. The Python version in this
// repository saves the same kind of data in a CSV file.

const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description-input");
const categoryInput = document.getElementById("category-input");
const amountInput = document.getElementById("amount-input");
const dateInput = document.getElementById("date-input");
const formMessage = document.getElementById("form-message");
const searchInput = document.getElementById("search-input");
const filterInput = document.getElementById("filter-input");
const expenseList = document.getElementById("expense-list");
const emptyMessage = document.getElementById("empty-message");

let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("personalExpenses")) || [];
} catch (error) {
  expenses = [];
}

function saveExpenses() {
  localStorage.setItem("personalExpenses", JSON.stringify(expenses));
}

function money(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function todayText() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return today.getFullYear() + "-" + month + "-" + day;
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function totalOf(list) {
  return list.reduce(function (sum, expense) {
    return sum + Number(expense.amount);
  }, 0);
}

function updateDashboard() {
  const today = todayText();
  const thisMonth = today.slice(0, 7);
  setText("stat-total", money(totalOf(expenses)));
  setText(
    "stat-month",
    money(totalOf(expenses.filter(function (e) {
      return e.date.startsWith(thisMonth);
    })))
  );
  setText(
    "stat-today",
    money(totalOf(expenses.filter(function (e) {
      return e.date === today;
    })))
  );
  setText("stat-count", expenses.length);
}

function formatDate(dateText) {
  return new Date(dateText + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderExpenses() {
  if (!expenseList) return;
  expenseList.innerHTML = "";

  const query = searchInput.value.trim().toLowerCase();
  const category = filterInput.value;
  const visible = expenses
    .filter(function (expense) {
      const matchesSearch =
        expense.description.toLowerCase().includes(query) ||
        expense.category.toLowerCase().includes(query);
      const matchesCategory = category === "all" || expense.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort(function (a, b) {
      return b.date.localeCompare(a.date) || b.id - a.id;
    });

  visible.forEach(function (expense) {
    const item = document.createElement("li");
    item.className = "expense";

    const content = document.createElement("div");
    content.className = "expense-content";

    const title = document.createElement("strong");
    title.textContent = expense.description;

    const meta = document.createElement("div");
    meta.className = "expense-meta";
    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category";
    categoryBadge.textContent = expense.category;
    const dateBadge = document.createElement("span");
    dateBadge.className = "date";
    dateBadge.textContent = "📅 " + formatDate(expense.date);
    meta.appendChild(categoryBadge);
    meta.appendChild(dateBadge);

    content.appendChild(title);
    content.appendChild(meta);

    const amount = document.createElement("strong");
    amount.className = "amount";
    amount.textContent = money(expense.amount);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      expenses = expenses.filter(function (e) {
        return e.id !== expense.id;
      });
      saveExpenses();
      renderExpenses();
    });

    item.appendChild(content);
    item.appendChild(amount);
    item.appendChild(deleteButton);
    expenseList.appendChild(item);
  });

  emptyMessage.style.display = visible.length === 0 ? "block" : "none";
  emptyMessage.textContent =
    expenses.length === 0
      ? "No expenses yet. Add your first expense above."
      : "No expenses match this search or filter.";
  updateDashboard();
  renderSummary();
}

function groupTotals(keyFunction) {
  const totals = {};
  expenses.forEach(function (expense) {
    const key = keyFunction(expense);
    totals[key] = (totals[key] || 0) + Number(expense.amount);
  });
  return totals;
}

function renderBars(containerId, totals, labelFunction) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  const entries = Object.entries(totals).sort(function (a, b) {
    return b[1] - a[1];
  });
  const highest = entries.length ? entries[0][1] : 0;

  entries.forEach(function ([key, total]) {
    const row = document.createElement("div");
    row.className = "summary-row";

    const label = document.createElement("div");
    label.className = "summary-label";
    const name = document.createElement("strong");
    name.textContent = labelFunction ? labelFunction(key) : key;
    const value = document.createElement("span");
    value.textContent = money(total);
    label.appendChild(name);
    label.appendChild(value);

    const track = document.createElement("div");
    track.className = "bar-track";
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.width = (highest === 0 ? 0 : (total / highest) * 100) + "%";
    track.appendChild(bar);

    row.appendChild(label);
    row.appendChild(track);
    container.appendChild(row);
  });

  return entries;
}

function renderSummary() {
  if (!document.getElementById("summary-total")) return;

  const total = totalOf(expenses);
  const categoryTotals = groupTotals(function (expense) {
    return expense.category;
  });
  const monthTotals = groupTotals(function (expense) {
    return expense.date.slice(0, 7);
  });
  const categoryEntries = renderBars("category-summary", categoryTotals);
  renderBars("month-summary", monthTotals, function (month) {
    return new Date(month + "-01T00:00:00").toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });
  });

  setText("summary-total", money(total));
  setText(
    "summary-average",
    money(expenses.length === 0 ? 0 : total / expenses.length)
  );
  setText(
    "summary-highest",
    categoryEntries.length ? categoryEntries[0][0] : "-"
  );
  setText("summary-count", expenses.length);
  document.getElementById("category-empty").style.display =
    expenses.length === 0 ? "block" : "none";
  document.getElementById("month-empty").style.display =
    expenses.length === 0 ? "block" : "none";
}

if (form) {
  dateInput.value = todayText();
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const amount = Number(amountInput.value);
    if (!descriptionInput.value.trim() || amount <= 0 || !dateInput.value) {
      formMessage.textContent = "Please enter a description, valid amount and date.";
      return;
    }

    expenses.push({
      id: Date.now(),
      description: descriptionInput.value.trim(),
      category: categoryInput.value,
      amount: amount,
      date: dateInput.value,
    });
    saveExpenses();
    descriptionInput.value = "";
    amountInput.value = "";
    dateInput.value = todayText();
    formMessage.textContent = "✅ Expense added and saved.";
    renderExpenses();
  });

  searchInput.addEventListener("input", renderExpenses);
  filterInput.addEventListener("change", renderExpenses);

  document.getElementById("sample-btn").addEventListener("click", function () {
    const today = todayText();
    const month = today.slice(0, 8);
    const sample = [
      ["Lunch", "Food", 80, today],
      ["Bus ticket", "Travel", 30, today],
      ["Notebook", "Study", 60, month + "05"],
      ["Mobile recharge", "Recharge", 199, month + "10"],
      ["Snacks", "Food", 50, month + "15"],
    ];
    sample.forEach(function ([description, category, amount, date], index) {
      expenses.push({
        id: Date.now() + index,
        description: description,
        category: category,
        amount: amount,
        date: date,
      });
    });
    saveExpenses();
    formMessage.textContent = "Sample data loaded for demo.";
    renderExpenses();
  });

  document.getElementById("export-btn").addEventListener("click", function () {
    if (expenses.length === 0) {
      formMessage.textContent = "Add an expense before exporting CSV.";
      return;
    }
    const rows = [["date", "category", "description", "amount"]];
    expenses.forEach(function (expense) {
      rows.push([expense.date, expense.category, expense.description, expense.amount]);
    });
    const csv = rows
      .map(function (row) {
        return row
          .map(function (value) {
            return '"' + String(value).replaceAll('"', '""') + '"';
          })
          .join(",");
      })
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "expenses.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  });

  document.getElementById("clear-btn").addEventListener("click", function () {
    if (expenses.length && confirm("Delete all saved expenses?")) {
      expenses = [];
      saveExpenses();
      formMessage.textContent = "All expenses cleared.";
      renderExpenses();
    }
  });
}

renderExpenses();
renderSummary();

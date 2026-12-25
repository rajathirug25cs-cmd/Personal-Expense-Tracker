# Personal Expense Tracker

A beginner-friendly expense tracker with two versions:

1. **Python command-line version** - practise functions, dictionaries,
   CSV file handling and simple tests.
2. **Web version** - HTML, CSS and JavaScript dashboard with summary pages.

Both versions solve the same real-life problem: recording daily expenses
and understanding category-wise spending.

## Live Demo

https://rajathirug25cs-cmd.github.io/Personal-Expense-Tracker/

## Web Version Pages

- **Dashboard** (`index.html`) - add, search, filter and delete expenses
- **Summary** (`summary.html`) - category-wise and month-wise spending
- **About** (`about.html`) - project idea, technologies and learning notes

## Features

- Add an expense with category, description, amount and date
- Dashboard cards for total spent, this month, today and entry count
- Search expenses and filter by category
- Category-wise and month-wise summary bars
- Highest category and average expense
- Export web expenses as a CSV file
- Load sample data for a quick demo
- Web data saved in `localStorage`
- Python data saved in `expenses.csv`
- Responsive design for mobile and desktop

## Run the Web Version

Open the live demo above, or open `index.html` in a browser.
No installation is needed.

## Run the Python Version

You need Python 3 installed. No extra libraries are required.

```bash
python expense_tracker.py
```

Then choose from the menu:

```text
1. Add expense
2. List all expenses
3. Search expenses
4. Category totals
5. Exit
```

## Sample Python Run

```text
=== Personal Expense Tracker ===

1. Add expense
...
Choose an option (1-5): 2
Date         Category        Description               Amount
-----------------------------------------------------------------
2026-12-25   Food            Lunch                     Rs.80.00
2026-12-25   Travel          Bus ticket                Rs.30.00
-----------------------------------------------------------------
Total: Rs.110.00
```

## Run the Tests

```bash
python test_expense_tracker.py
```

## What I Learned

- Writing small Python functions, each doing one job
- Using lists and dictionaries to store data
- Reading and writing CSV files with the `csv` module
- Handling wrong input with `try` / `except`
- Writing simple tests to check my own code
- DOM manipulation, events and `localStorage` in JavaScript
- Calculating totals, averages and category summaries
- Building responsive multi-page websites and publishing with GitHub Pages

## Future Improvements

- Edit an expense
- Monthly budget limit and warning
- Login and database storage after learning backend development

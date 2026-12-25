# Personal Expense Tracker

A beginner-friendly Python command-line project to track daily expenses.
I built this while learning Python, to practise functions, lists,
dictionaries and file handling with a real-life use case.

## Features

- Add an expense with category, description and amount
- List all expenses with a grand total
- Search expenses by keyword (category or description)
- See total spending per category (Food, Travel, Study, ...)
- Expenses are saved to `expenses.csv`, so data stays after closing

## How to Run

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

## Sample Run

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

- Writing small functions, each doing one job
- Using lists and dictionaries to store data
- Reading and writing CSV files with the `csv` module
- Handling wrong input with `try` / `except`
- Writing simple tests to check my own code

## Future Improvements

- Monthly summary
- Edit and delete an expense
- A simple web version after I learn more HTML/CSS/JavaScript

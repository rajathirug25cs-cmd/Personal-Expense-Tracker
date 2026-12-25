"""Personal Expense Tracker - a beginner Python command-line project.

Add, list and search daily expenses, see category totals,
and save everything to a CSV file.
"""

import csv
import os
from collections import defaultdict
from datetime import date

CSV_FILE = "expenses.csv"
FIELDS = ["date", "category", "description", "amount"]


def load_expenses(filename=CSV_FILE):
    """Read expenses from the CSV file. Returns an empty list if no file."""
    if not os.path.exists(filename):
        return []
    with open(filename, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        expenses = []
        for row in reader:
            row["amount"] = float(row["amount"])
            expenses.append(row)
        return expenses


def save_expenses(expenses, filename=CSV_FILE):
    """Save all expenses to the CSV file."""
    with open(filename, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(expenses)


def add_expense(expenses, category, description, amount, expense_date=None):
    """Add one expense to the list and return it."""
    if amount <= 0:
        raise ValueError("Amount must be greater than 0")
    expense = {
        "date": expense_date or str(date.today()),
        "category": category.strip().title(),
        "description": description.strip(),
        "amount": float(amount),
    }
    expenses.append(expense)
    return expense


def search_expenses(expenses, keyword):
    """Find expenses where category or description contains the keyword."""
    keyword = keyword.lower()
    return [
        e for e in expenses
        if keyword in e["category"].lower() or keyword in e["description"].lower()
    ]


def category_totals(expenses):
    """Return a dict of total amount spent per category."""
    totals = defaultdict(float)
    for e in expenses:
        totals[e["category"]] += e["amount"]
    return dict(totals)


def show_expenses(expenses):
    if not expenses:
        print("No expenses found.")
        return
    print(f"{'Date':<12} {'Category':<15} {'Description':<25} Amount")
    print("-" * 65)
    for e in expenses:
        print(f"{e['date']:<12} {e['category']:<15} {e['description']:<25} Rs.{e['amount']:.2f}")
    total = sum(e["amount"] for e in expenses)
    print("-" * 65)
    print(f"Total: Rs.{total:.2f}")


def main():
    expenses = load_expenses()
    print("=== Personal Expense Tracker ===")
    while True:
        print("\n1. Add expense")
        print("2. List all expenses")
        print("3. Search expenses")
        print("4. Category totals")
        print("5. Exit")
        choice = input("Choose an option (1-5): ").strip()

        if choice == "1":
            category = input("Category (Food/Travel/Study/Other): ")
            description = input("Description: ")
            try:
                amount = float(input("Amount (Rs.): "))
                add_expense(expenses, category, description, amount)
                save_expenses(expenses)
                print("Expense added and saved.")
            except ValueError:
                print("Please enter a valid amount greater than 0.")
        elif choice == "2":
            show_expenses(expenses)
        elif choice == "3":
            keyword = input("Search keyword: ")
            show_expenses(search_expenses(expenses, keyword))
        elif choice == "4":
            totals = category_totals(expenses)
            if not totals:
                print("No expenses yet.")
            for category, total in totals.items():
                print(f"{category}: Rs.{total:.2f}")
        elif choice == "5":
            print("Goodbye!")
            break
        else:
            print("Invalid choice, please try again.")


if __name__ == "__main__":
    main()

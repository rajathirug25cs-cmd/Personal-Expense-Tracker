"""Simple tests for the expense tracker. Run: python test_expense_tracker.py"""

import os
import tempfile

from expense_tracker import (
    add_expense,
    category_totals,
    load_expenses,
    save_expenses,
    search_expenses,
)


def run_tests():
    expenses = []
    add_expense(expenses, "food", "Lunch", 80, "2026-12-25")
    add_expense(expenses, "Travel", "Bus ticket", 30, "2026-12-25")
    add_expense(expenses, "Food", "Tea", 20, "2026-12-25")
    assert len(expenses) == 3

    totals = category_totals(expenses)
    assert totals["Food"] == 100
    assert totals["Travel"] == 30

    results = search_expenses(expenses, "bus")
    assert len(results) == 1 and results[0]["description"] == "Bus ticket"

    try:
        add_expense(expenses, "Food", "Bad", -5)
        raise AssertionError("Negative amount should fail")
    except ValueError:
        pass

    with tempfile.TemporaryDirectory() as folder:
        path = os.path.join(folder, "test.csv")
        save_expenses(expenses, path)
        loaded = load_expenses(path)
        assert len(loaded) == 3
        assert loaded[0]["amount"] == 80

    print("All tests passed!")


if __name__ == "__main__":
    run_tests()

import SummaryCard from "../components/SummaryCard";
import IncomeForm from "../components/IncomeForm";
import ExpenseForm from "../components/ExpenseForm";
import "../styles/dashboard.css";

function Dashboard({ incomes, setIncomes, expenses, setExpenses }) {
  const totalIncome = incomes.reduce((sum, inc) => sum + inc.amount, 0);
  const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = totalIncome - totalExpense;

  // Recent transactions
  const transactions = [
    ...incomes.map((i) => ({ ...i, type: "Income" })),
    ...expenses.map((e) => ({ ...e, type: "Expense" })),
  ]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  return (
    <div className="dashboard">
      <h1>Family Dashboard</h1>

      {/* Summary Section */}
      <div className="summary-container">
        <SummaryCard title="Total Income" amount={totalIncome} color="#4caf50" />
        <SummaryCard title="Total Expenses" amount={totalExpense} color="#f44336" />
        <SummaryCard title="Balance" amount={balance} color="#2196f3" />
      </div>

      {/* Forms Section */}
      <div className="forms-container">
        <IncomeForm
          onAddIncome={(income) =>
            setIncomes([...incomes, { ...income, id: Date.now() }])
          }
        />
        <ExpenseForm
          onAddExpense={(expense) =>
            setExpenses([...expenses, { ...expense, id: Date.now() }])
          }
        />
      </div>

      {/* Recent Transactions */}
      <div className="transactions-container">
        <h2>Recent Transactions</h2>
        {transactions.length === 0 ? (
          <p>No transactions yet. Start adding income or expenses!</p>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className={t.type.toLowerCase()}>
                  <td>{t.type}</td>
                  <td>{t.description}</td>
                  <td>₹{t.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Monthly Summary */}
      <div className="monthly-summary">
        <h2>Monthly Overview</h2>
        <p>Coming soon: Track how much your family earned and spent each month.</p>
      </div>
    </div>
  );
}

export default Dashboard;

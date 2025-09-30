import "../styles/forms.css";

function ExpenseForm({ onAddExpense }) {
  let description = "";
  let amount = 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || amount <= 0) return;
    onAddExpense({ description, amount: Number(amount) });
    e.target.reset();
  };

  return (
    <div className="form-box">
      <h3>Add Expense</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Category" onChange={(e) => (description = e.target.value)} />
        <input type="number" placeholder="Amount" onChange={(e) => (amount = e.target.value)} />
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default ExpenseForm;

import "../styles/forms.css";

function IncomeForm({ onAddIncome }) {
  let description = "";
  let amount = 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || amount <= 0) return;
    onAddIncome({ description, amount: Number(amount) });
    e.target.reset();
  };

  return (
    <div className="form-box">
      <h3>Add Income</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Source" onChange={(e) => (description = e.target.value)} />
        <input type="number" placeholder="Amount" onChange={(e) => (amount = e.target.value)} />
        <button type="submit">Add Income</button>
      </form>
    </div>
  );
}

export default IncomeForm;

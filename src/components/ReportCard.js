function ReportCard({ month, income, expense, balance }) {
  return (
    <div className="report-card">
      <h3>{month}</h3>
      <p><strong>Income:</strong> ₹{income.toLocaleString()}</p>
      <p><strong>Expense:</strong> ₹{expense.toLocaleString()}</p>
      <p><strong>Balance:</strong> ₹{balance.toLocaleString()}</p>
    </div>
  );
}

export default ReportCard;

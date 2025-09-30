import "../styles/summarycard.css";

function SummaryCard({ title, amount, color }) {
  return (
    <div className="summary-card" style={{ borderLeft: `6px solid ${color}` }}>
      <h3>{title}</h3>
      <p style={{ color }}>₹{amount.toLocaleString()}</p>
    </div>
  );
}

export default SummaryCard;

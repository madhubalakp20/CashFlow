import "../styles/badges.css";

function Badges({ incomes, expenses }) {
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpense;

  // Simple badge logic
  const badges = [];

  if (balance >= 10000) {
    badges.push({ title: "Starter Saver", desc: "Saved ₹10,000", icon: "💰" });
  }
  if (balance >= 50000) {
    badges.push({ title: "Halfway Hero", desc: "Saved ₹50,000", icon: "⭐" });
  }
  if (balance >= 100000) {
    badges.push({ title: "Lakhs Achiever", desc: "Saved ₹1,00,000", icon: "🏆" });
  }
  if (expenses.length >= 10) {
    badges.push({ title: "Expense Tracker", desc: "Logged 10+ expenses", icon: "📊" });
  }

  return (
    <div className="badges">
      <h1>🏅 Family Badges</h1>
      <div className="badge-grid">
        {badges.length === 0 ? (
          <p>No badges earned yet. Keep tracking your family budget!</p>
        ) : (
          badges.map((b, index) => (
            <div key={index} className="badge-card">
              <span className="badge-icon">{b.icon}</span>
              <h2>{b.title}</h2>
              <p>{b.desc}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Badges;

import { useState, useEffect } from "react";
import "../styles/achievements.css";

function Achievements({ incomes, expenses }) {
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpense;

  const milestones = [
    {
      title: "🎉 First Savings",
      condition: balance > 0,
      description: "You recorded your first positive balance!",
      tip: "Every big saving starts with small steps. 👨‍👩‍👧‍👦",
    },
    {
      title: "💰 Saved ₹10,000",
      condition: balance >= 10000,
      description: "Great job! You have saved over ₹10,000!",
      tip: "This money could fund a family trip or emergency fund. ✈️",
    },
    {
      title: "📆 Consistent Saver",
      condition: incomes.length >= 5,
      description: "You’ve added income 5 times — consistency wins!",
      tip: "Consistency builds trust and financial security. 🔑",
    },
    {
      title: "🛡️ 20% Savings Rate",
      condition: totalIncome > 0 && balance / totalIncome >= 0.2,
      description: "You saved 20% or more of your income this month!",
      tip: "Saving habits ensure a strong future for your family. 🌱",
    },
  ];

  const unlockedMilestones = milestones.filter((m) => m.condition);

  const [popupQueue, setPopupQueue] = useState([]);
  const [currentPopup, setCurrentPopup] = useState(null);

  // Detect newly unlocked achievements
  useEffect(() => {
    setPopupQueue(unlockedMilestones);
  }, [totalIncome, totalExpense, incomes.length]);

  // Show popups one by one
  useEffect(() => {
    if (popupQueue.length > 0 && !currentPopup) {
      const [next, ...rest] = popupQueue;
      setCurrentPopup(next);
      setPopupQueue(rest);

      // Auto close after 4s
      const timer = setTimeout(() => {
        setCurrentPopup(null);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [popupQueue, currentPopup]);

  // Close manually
  const handleClose = () => {
    setCurrentPopup(null);
  };

  return (
    <div className="achievements">
      <h1>🏆 Achievements & Milestones</h1>

      <div className="milestone-grid">
        {milestones.map((m, index) => (
          <div
            key={index}
            className={`milestone-card ${m.condition ? "unlocked" : "locked"}`}
          >
            <h2>{m.title}</h2>
            <p>{m.description}</p>
            <span className="status">
              {m.condition ? "✅ Unlocked" : "🔒 Locked"}
            </span>
            {/* extra family/savings tip */}
            <div className="tip">{m.tip}</div>
          </div>
        ))}
      </div>

      {/* 🎉 Popup Celebration */}
      {currentPopup && (
        <div className="popup">
          <div className="popup-content">
            <button className="close-btn" onClick={handleClose}>
              ✖
            </button>
            <h2>{currentPopup.title}</h2>
            <p>{currentPopup.description}</p>
          </div>
        </div>
      )}

      {/* Footer motivational line */}
      <footer className="achievements-footer">
        💡 Smart savings today ensure a brighter tomorrow for your family ❤️
      </footer>
    </div>
  );
}

export default Achievements;

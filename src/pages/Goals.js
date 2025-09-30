import { useState } from "react";
import "../styles/goals.css";

function Goals({ incomes, expenses }) {
  const [goal, setGoal] = useState(50000); // default goal ₹50,000
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpense;

  const progress = goal > 0 ? Math.min((balance / goal) * 100, 100) : 0;

  return (
    <div className="goals">
      <h1>🎯 Family Savings Goal</h1>
      <div className="goal-card">
        <h2>Target Goal: ₹{goal.toLocaleString()}</h2>
        <p>Current Savings: ₹{balance.toLocaleString()}</p>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="progress-text">{progress.toFixed(1)}% Completed</p>
      </div>

      {/* Change goal */}
      <div className="goal-input">
        <label>Set a new goal: </label>
        <input
          type="number"
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
        />
      </div>

      {progress >= 100 && (
        <div className="goal-success">
          🎉 Congratulations! You reached your savings goal!
        </div>
      )}
    </div>
  );
}

export default Goals;

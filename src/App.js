import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Achievements from "./pages/Achievements";
import Goals from "./pages/Goals";      // ✅ new
import Badges from "./pages/Badges";    // ✅ new

function App() {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={
            <Dashboard
              incomes={incomes}
              setIncomes={setIncomes}
              expenses={expenses}
              setExpenses={setExpenses}
            />
          }
        />
        <Route
          path="/achievements"
          element={<Achievements incomes={incomes} expenses={expenses} />}
        />
        <Route
          path="/goals"
          element={<Goals incomes={incomes} expenses={expenses} />}
        />
        <Route
          path="/badges"
          element={<Badges incomes={incomes} expenses={expenses} />}
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Take Control of Your Family Finances</h1>
        <p>Track income, manage expenses, and build a secure future with CashFlowr.</p>
        <a href="/dashboard" className="btn-primary">Get Started</a>
      </div>
      <div className="hero-image">
        <img src="https://img.freepik.com/free-vector/budget-management-accounts_603843-1682.jpg?semt=ais_hybrid&w=740&q=80" alt="Family Budget" />
      </div>
    </section>
  );
}

export default HeroSection;

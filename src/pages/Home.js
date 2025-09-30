import HeroSection from "../components/HeroSection";
import "../styles/home.css";

function Home() {
  return (
    <div>
      <HeroSection />
      <section className="features">
        <div className="feature-card">
          <img src="https://imageio.forbes.com/specials-images/imageserve/67874a28f017c80ed324338f/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds" alt="Track Expenses" />
          <h3>Track Expenses</h3>
          <p>Log daily spending and see where money flows.</p>
        </div>
        <div className="feature-card">
          <img src="https://www.shutterstock.com/image-vector/expense-rubber-stamp-seal-decorative-260nw-2665677473.jpg" alt="Reports" />
          <h3>Monthly Reports</h3>
          <p>Get insights into your financial health.</p>
        </div>
        <div className="feature-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaYKBYmAWZGSTGWVxn1nURKH8GBt7K1HOFyg&s" alt="Reports" />
          <h3>Smart Savings</h3>
          <p>Set goals and achieve them with CashFlowr.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;

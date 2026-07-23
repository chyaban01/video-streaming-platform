import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/subscription.css";
import { useNavigate } from "react-router-dom";

function Subscription() {
    const navigate = useNavigate();

  const plans = [
    {
      name: "Basic",
      price: "₹99",
      features: [
        "HD Videos",
        "Watch Later",
        "Community Access",
        "Email Support",
      ],
    },
    {
      name: "Premium",
      price: "₹199",
      features: [
        "Full HD Videos",
        "No Ads",
        "Video Downloads",
        "Priority Support",
      ],
    },
    {
      name: "Pro",
      price: "₹399",
      features: [
        "4K Streaming",
        "No Ads",
        "Live Events",
        "VIP Support",
      ],
    },
  ];

  const handleSubscribe = (plan) => {
    alert(`You selected the ${plan} plan.`);
    navigate("/payment");
    
};

  return (
    <>
      <Navbar />

      <div className="subscription">

        <h1>Choose Your Plan</h1>
        <p>Upgrade your experience with StreamHub Premium.</p>

        <div className="plans">

          {plans.map((plan) => (

            <div className="plan-card" key={plan.name}>

              <h2>{plan.name}</h2>

              <h3>{plan.price}<span>/month</span></h3>

              <ul>
                {plan.features.map((feature, index) => (
                  <li key={index}>✔ {feature}</li>
                ))}
              </ul>

              <button
    type="button"
    onClick={() => handleSubscribe(plan.name)}
>
    Subscribe
</button>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Subscription;
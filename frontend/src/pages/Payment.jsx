import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/payment.css";

function Payment() {

    return (

        <>
            <Navbar />

            <div className="payment">

                <div className="payment-card">

                    <h1>Complete Your Payment</h1>

                    <p>Upgrade to StreamHub Premium</p>

                    <div className="amount">

                        ₹199

                    </div>

                    <form>

                        <label>Card Holder Name</label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                        />

                        <label>Card Number</label>

                        <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                        />

                        <div className="row">

                            <div>

                                <label>Expiry</label>

                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                />

                            </div>

                            <div>

                                <label>CVV</label>

                                <input
                                    type="password"
                                    placeholder="123"
                                />

                            </div>

                        </div>

                        <button>

                            Pay Now

                        </button>

                    </form>

                </div>

            </div>

            <Footer />

        </>

    )

}

export default Payment;
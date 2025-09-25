
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";  
import SectionTitle from "../components/SectionTitle";
import CheckOutForm from "../components/CheckOutForm";
const stripePromise = loadStripe(import.meta.env.VITE_LOAD_STRIPE_KEY);

const Payment = () => {
    return (
        <div>
            <SectionTitle heading={'Payment'} subHeading={'Please Pay Money To Eat'}></SectionTitle>
            <div>
               
    <Elements stripe={stripePromise}>
      <CheckOutForm />
    </Elements>
            </div>
        </div>
    );
};

export default Payment;
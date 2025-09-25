import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import useCart from "../customHook/useCart";
import { useEffect, useState } from "react";
import useAxiosPublic from "../customHook/useAxiosPublic";
import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthProvider";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


const CheckOutForm = () => {
  const{user}=useContext(AuthContext)
  const stripe = useStripe();
  const navigate=useNavigate()
  const elements = useElements();
  const axiosPublic=useAxiosPublic()
  const[clientSecret,setClientSecret]=useState('')
  const[transactionId,setTransactionId]=useState('')
  const[error,setError]=useState('')
 const [cart,refetch]=useCart()
 const totalPrice=cart.reduce((total,item)=>total+item.price,0)
//console.log(totalPrice)
 useEffect(()=>{
if(totalPrice>0){
  axiosPublic.post('/create-payment-intent',{price:totalPrice})
  .then(res=>{
    console.log('Client Secret :', res.data.clientSecret)
    setClientSecret(res.data.clientSecret)
  })
}
 },[axiosPublic,totalPrice])
  const handleSubmit = async (event) => {
    // Block native form submission.
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }
    const card = elements.getElement(CardElement);

    if (card == null) {
      return;
    }

    // Use your card Element with other Stripe.js APIs
    const {error, paymentMethod} = await stripe.createPaymentMethod({
      type: 'card',
      card,
    });

    if (error) {
      console.log('[error]', error);
      setError(error.message)
    } else {
      console.log('[PaymentMethod]', paymentMethod);
      setError('')
    }
    const{paymentIntent,error:confirmError}=await stripe.confirmCardPayment(clientSecret,{
 payment_method:{
  card:card,
  billing_details:{
email:user?.email || 'anonymous',
name:user?.displayName || 'anonymous'
  }
 }
    })
    if(confirmError){
      console.log('Confirm Error')
    }else{
      console.log('Payment Intent',paymentIntent)
      if(paymentIntent.status==='succeeded'){
        setTransactionId(paymentIntent.id)
        const payment={
          email:user.email,
          category:cart.map(item=>item?.category),
          price:totalPrice,
          transactionId:paymentIntent.id,
          date:new Date(),
          cartIds:cart.map(item=>item._id),
          menuIds:cart.map(item=>item.menuId),
          status:'pending'
        }
        axiosPublic.post('/payments',payment)
        .then(res=>{
          console.log('Payment Saved',res.data)
            refetch()
          if(res.data?.paymentResult?.insertedId){
            Swal.fire({
  position: "center",
  icon: "success",
  title: "Your balance is Paid",
  showConfirmButton: false,
  timer: 2000
});
navigate('/dashboard/paymentHistory')
          }
        
        })
      }
    }
  };

  return (
    <div>
      
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
            invalid: {
              color: '#9e2146',
            },
          },
        }}
      />
      <button className="btn btn-primary" type="submit" disabled={!stripe || !clientSecret}>
        Pay
      </button>
      <p className="text-xl text-red-500">{error}</p>
      {transactionId && <p className="text-2xl text-blue-500">Your TransactionId :{transactionId}</p>}
    </form>
    </div>
  );
};

export default CheckOutForm;
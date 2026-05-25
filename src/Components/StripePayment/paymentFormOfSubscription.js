import StripeCheckout from 'react-stripe-checkout';
import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

function PaymentOfSubscription() {
  const publishableKey =
    'pk_test_51KsSFfBwcVu6C4LzbU58xgpU609TJTH0r0fAsCKKKeTmp6lkKMbykSc0HvTAWxsB3LLYrSCyRxy8YgvVudjkbu9s00ly025e4a';
  const [product, setProduct] = useState({
    name: 'Subscription payment',
    price: 5,
  });
  const priceForStripe = product.price * 100;

  const handleSuccess = () => {
    MySwal.fire({
      icon: 'success',
      title: 'Payment was successful',
      time: 4000,
    });
  };
  const handleFailure = () => {
    MySwal.fire({
      icon: 'error',
      title: 'Payment was not successful',
      time: 4000,
    });
  };
  const payNow = async token => {
    try {
      const response = await axios({
        // url: 'http://localhost:5000/payment',
        url: 'http://localhost:5000/api/V1/subscription/subscriptionBuying',
        method: 'post',
        data: {
          // amount: product.price * 100,
          token,
          subscriptionId:"649952b587df6a4e7e6c8eb1",
          organizerid:"649ffed1a7aabeb642c9a974",
          planId:"649952b587df6a4e7e6c8eb2",
        },
      });
      if (response.status === 200) {
        handleSuccess();
      }
    } catch (error) {
      handleFailure();
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h2>Complete React & Stripe payment integration</h2>
      <p>
        <span>Product: </span>
        {product.name}
      </p>
      <p>
        <span>Price: </span>${product.price}
      </p>
      <StripeCheckout
        stripeKey={publishableKey}
        label="Pay Now"
        name="Pay With Credit Card"
        billingAddress
        shippingAddress
        amount={priceForStripe}
        description={`Your total is $${product.price}`}
        token={payNow}
      />
    </div>
  );
}

export default PaymentOfSubscription;
import StripeCheckout from 'react-stripe-checkout';
import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

function Payment() {
  const publishableKey =
    'pk_test_51KsSFfBwcVu6C4LzbU58xgpU609TJTH0r0fAsCKKKeTmp6lkKMbykSc0HvTAWxsB3LLYrSCyRxy8YgvVudjkbu9s00ly025e4a';
  const [product, setProduct] = useState({
    name: 'Ticket for Event',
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
        url: 'http://localhost:5000/api/V1/users/paidticket/BuyPaidTicket',
        method: 'post',
        data: {
          // amount: product.price * 100,
          token,
          customerId:"64a981bd7a2eca2a3b1c540c",
          ticketId:"64abda71ae87b83b36b696db",
          numberOfTicket: 2,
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

export default Payment;
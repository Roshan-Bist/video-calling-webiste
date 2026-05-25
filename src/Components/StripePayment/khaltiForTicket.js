import React from "react";
import MyKey from "../khalti/khaltiKey";
import KhaltiCheckout from "khalti-checkout-web";

export default function Khalti() {

  publicKey = MyKey.publicTestKey
  productIdentity = "13875368"
  productName = "Funtastic Event"
  productUrl = "http://localhost:3000"
 
  let checkout = new KhaltiCheckout(payNow);
  // let Amount = req.body.Amount

  let buttonStyles = {
    backgroundColor: "purple",
    padding: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    border: "1px solid white",
  };
  const payNow = async token => {
    try {
      const response = await axios({
        // url: 'http://localhost:5000/payment',
        url: 'http://localhost:5000/api/V1/khalti/payment',
        method: 'post',
        data: {
          // amount: product.price * 100,
          token,
          amount: 1000,
          customerId:"64a981bd7a2eca2a3b1c540c",
          ticketId:"64abda71ae87b83b36b696db",
          numberOfTicket: 2,
        },
      });
      if(response.status === 200){
        console.log("sucessfull")
      }
    }catch(error){

    }
  }
  return (
    <div>
      <button
        onClick={() => checkout(payNow)}
        style={buttonStyles}
      >
        Pay Via Khalti
      </button>
    </div>
  );
}
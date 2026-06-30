import React from "react";
import StripeCheckout from "react-stripe-checkout";

const StripeCheckoutComponent = StripeCheckout.default || StripeCheckout;

const StripeButton = ({ price }) => {
    const priceForStripe = price * 100;
    const publishableKey = "pk_test_51Tn3Ow7iAyTh8fM88C8S4IksKuMGtTHvHqZQLOlLL00ZndfQwbTnZVNdp2jSVLzXEkraeqcFBQuj23m6D4IAmche00e2CGVnQX";

    const onToken = token => {
        console.log(token);
    };

    return (
        <StripeCheckoutComponent
            label="Pay Now"
            name="Crown Clothing"
            billingAddress
            shippingAddress
            description={`Your total is $${price}`}
            amount={priceForStripe}
            panelLabel="Pay Now"
            token={onToken}
            stripeKey={publishableKey}
        />
    );
};

export default StripeButton;

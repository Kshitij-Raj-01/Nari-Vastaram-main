import React, { useEffect } from "react";
import AddressCard from "../AddressCard/AddressCard";
import { Button } from "@mui/material";
import CartItem from "../Cart/CartItem";
import { useDispatch, useSelector } from "react-redux";
import { getOrderById } from "../../../State/Order/Action";
import { useLocation, useNavigate } from "react-router-dom";
import { codPayment, createPayment } from "../../../State/Payment/Action"; // The codPayment action is now an async thunk

console.log("OrderSummary.jsx file is loaded");

const OrderSummary = () => {
  console.log("OrderSummary component is rendering");
  const dispatch = useDispatch();
  const location = useLocation();
  const { order } = useSelector((store) => store);
  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get("order_id");
  const navigate = useNavigate();
  const isCODAvailable = true;

  console.log("Order ID from URL:", orderId);

  useEffect(() => {
    if (orderId) {
      console.log("Fetching order for ID:", orderId);
      dispatch(getOrderById(orderId));
    }
  }, [dispatch, orderId]);

  const handleOnlinePayment = async () => {
    if (orderId) {
      try {
        // This dispatch will now correctly return a promise with .unwrap()
        const result = await dispatch(createPayment(orderId)).unwrap();
        if (result && result.payment_link_url) {
          window.location.href = result.payment_link_url;
        } else {
          throw new Error("Payment link not received.");
        }
      } catch (error) {
        alert("Failed to create payment: " + error);
      }
    } else {
      alert("No order ID found to process payment.");
    }
};

  // 💖 Updated `handleCOD` to use .unwrap() for reliable promise handling
  const handleCOD = async () => {
    if (orderId) {
      try {
        const result = await dispatch(codPayment(orderId)).unwrap();
        // Assuming your backend returns the order ID or a success message
        // Redirect to a success page. The order ID is now available in `result`.
        navigate(`/payment/success?order_id=${result.orderId}`);
      } catch (error) {
        alert("Failed to place COD order: " + error);
      }
    } else {
      alert("No order ID found to process COD.");
    }
  };

  if (!order || !order.order || !order.order.shippingAddress) {
    return (
      <div className="p-10 text-center text-gray-600">
        Loading your order summary...
      </div>
    );
  }

  return (
    <div>
      <div className="p-5 shadow-lg rounded-md border mb-10 bg-[#F1EDE1]">
        <AddressCard address={order.order.shippingAddress} />
      </div>

      <div className="lg:grid grid-cols-3 lg:px-16 relative">
        <div className="col-span-2 space-y-5">
          {order.order.orderItems?.map((item, idx) => (
            <CartItem key={idx} item={item} />
          ))}
        </div>

        <div className="px-5 sticky top-0 h-[100vh] mt-5 lg:mt-0">
          <div className="border p-5 bg-[#F1EDE1]">
            <p className="uppercase font-bold opacity-60 pb-4">
              Price Details
            </p>

            <div className="space-y-3 font-semibold mb-10">
              <div className="flex justify-between pt-3 text-black">
                <span>Price</span>
                <span>₹{order.order.totalPrice}</span>
              </div>
              <div className="flex justify-between pt-3">
                <span>Discount</span>
                <span className="text-green-600">
                  - ₹{order.order.discount}
                </span>
              </div>
              <div className="flex justify-between pt-3 text-black">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>
              <hr />
              <div className="flex justify-between pt-3 text-black font-bold">
                <span>Total Amount</span>
                <span className="text-green-600">
                  ₹{order.order.totalDiscountedPrice}
                </span>
              </div>
            </div>

            <Button
              variant="contained"
              className="w-full mt-5"
              sx={{ px: "2.5rem", py: ".7rem", bgcolor: "#9155fd" }}
              onClick={handleOnlinePayment}
            >
              Checkout
            </Button>

            {isCODAvailable && (
              <Button
                variant="contained"
                onClick={handleCOD}
                className="w-full"
                sx={{ px: "2.5rem", py: ".7rem", bgcolor: "#9155fd", mt: 2 }}
              >
                Pay on Delivery
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
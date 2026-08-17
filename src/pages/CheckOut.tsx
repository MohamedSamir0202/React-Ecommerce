import { useState } from "react";
import Nav from "../components/pages/CheckOut/Nav";
import Form from "../components/pages/CheckOut/Form";
import Cart from "../components/pages/CheckOut/Cart";
import { useCartStore } from "../store/cartStore";

type CheckoutFormData = {
  firstName: string;
  company: string;
  streetAddress: string;
  apartment: string;
  townAddress: string;
  state: string;
  phone: string;
  email: string;
  saveInfo: boolean;
};

export default function CheckOut() {
  const items = useCartStore((state) => state.items);

  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: "",
    company: "",
    streetAddress: "",
    apartment: "",
    townAddress: "",
    state: "",
    phone: "",
    email: "",
    saveInfo: false,
  });

  const [paymentMethod, setPaymentMethod] = useState<"bank" | "cash">(
    "cash"
  );

  const [coupon, setCoupon] = useState("");

  const handleApplyCoupon = () => {
    console.log("Coupon:", coupon);
  };

  const handlePlaceOrder = () => {
    const subtotal = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = {
      customer: formData,
      items,
      paymentMethod,
      coupon,
      subtotal,
      shipping: 0,
      total: subtotal,
    };

    console.log("Order:", order);
  };

  return (
    <div className="app-container">
      <Nav />

      <h2 className="mb-10 text-[27px] font-medium tracking-wide text-gray-900">
        Billing Details
      </h2>

      <div className="mb-20 grid grid-cols-1 gap-10 lg:mb-[140px] lg:grid-cols-[1fr_527px] lg:gap-[80px]">
        <Form onChange={setFormData} />

        <Cart
          paymentMethod={paymentMethod}
          onPaymentChange={setPaymentMethod}
          coupon={coupon}
          onCouponChange={setCoupon}
          onApplyCoupon={handleApplyCoupon}
          onPlaceOrder={handlePlaceOrder}
        />
      </div>
    </div>
  );
}
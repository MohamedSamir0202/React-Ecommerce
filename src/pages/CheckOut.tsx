import Nav from "../components/pages/CheckOut/Nav";
import Form from "../components/pages/CheckOut/Form";
import Cart from "../components/pages/CheckOut/Cart";

export default function CheckOut() {
  return (
    <div className="app-container">
      <Nav />

      <h2 className="mb-10 text-[27px] font-medium tracking-wide text-gray-900">
        Billing Details
      </h2>

      <div className="mb-20 grid grid-cols-1 gap-10 lg:mb-[140px] lg:grid-cols-[1fr_527px] lg:gap-[80px]">
        <Form />
        <Cart />
      </div>
    </div>
  );
}

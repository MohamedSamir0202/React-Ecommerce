
import Nav from "../components/pages/Cart/Nav";
import Table from "../components/pages/Cart/Table";
import CheckOut from "../components/pages/Cart/Cheakout";

export default function Cart() {
  return (
    <>
      <div className="app-container">
        <Nav />
        <Table />
        <CheckOut />
      </div>
    </>
  );
}

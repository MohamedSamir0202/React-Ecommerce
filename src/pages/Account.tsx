import Nav from "../components/pages/Account/Nav";
import Cart from "../components/pages/Account/Cart";
import Form from "../components/pages/Account/Form";
export default function Account() {
  return (
    <>
      <div className="app-container">
        <Nav />

        <div className="mt-20 mb-[140px] flex justify-between  gap-10 ">
          
            <Cart />
          <Form />
        </div>
      </div>
    </>
  );
}

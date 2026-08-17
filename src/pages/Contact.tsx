import Nav from "../components/pages/Contact/Nav";
import Card from "../components/pages/Contact/Card";
import Form from "../components/pages/Contact/Form";
export default function Contact() {
  return (
    <>
      <div className="app-container">
        <Nav />
        <div className="mb-20 flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-8">
          <Card />
          <Form />
        </div>
      </div>
    </>
  );
}


import Nav from "../components/pages/About/Nav";
import Main from "../components/pages/About/Main";
import Customer from "../components/pages/About/Customer";
import Impleye from "../components/pages/About/Impleye";
import Sevice from "../components/pages/Home/Service";
export default function About() {
  return (
    <>
      <div className="app-container">
        <Nav />

        <Main />

        <Customer />

        <Impleye />
        <Sevice />
      </div>
    </>
  );
}

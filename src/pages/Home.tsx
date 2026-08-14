import Side from "../components/pages/Home/Side";
import Sales from "../components/pages/Home/Sales";
import Categories from "../components/pages/Home/Categories";
import BestSelling from "../components/pages/Home/BestSelling";
import NewProduct from "../components/pages/Home/NewProduct";
import Arrival from "../components/pages/Home/Arrival";
import Sevice from "../components/pages/Home/Service";
import image from "../assets/images/image.png";


function Home() {
  return (

      <>
        <Side />
        <Sales />
        <Categories />

        <BestSelling />

        <section className="app-container my-10">
          <img
            src={image}
            alt="Promo"
            className="w-full"
          />
        </section>

        <NewProduct />

        <Arrival />
              
        <Sevice />
      </>

  );
}

export default Home;
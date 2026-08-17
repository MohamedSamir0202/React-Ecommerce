
import FreeIcon from "../../icons/FreeIcon";
import CustomerIcon from "../../icons/CustomerIcon";
import MoneyIcon from "../../icons/MoneyIcon";

export default function Service() {
  return (
    <section className="app-container mb-20 flex flex-col items-center gap-14 md:mb-[140px] md:flex-row md:justify-between md:gap-6">
      <div className="flex w-full flex-col items-center gap-4 text-center md:w-auto">
        <FreeIcon />

        <h3 className="font-bold">
          FREE AND FAST DELIVERY
        </h3>

        <p className="text-sm md:text-base">
          Free delivery for all orders over $140
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-4 text-center md:w-auto">
        <CustomerIcon />

        <h3 className="font-bold">
          24/7 CUSTOMER SERVICE
        </h3>

        <p className="text-sm md:text-base">
          Friendly 24/7 customer support
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-4 text-center md:w-auto">
        <MoneyIcon />

        <h3 className="font-bold">
          MONEY BACK GUARANTEE
        </h3>

        <p className="text-sm md:text-base">
          We return money within 30 days
        </p>
      </div>
    </section>
  );
}


import FreeIcon from "../../icons/FreeIcon";
import CustomerIcon from "../../icons/CustomerIcon";
import MoneyIcon from "../../icons/MoneyIcon";

export default function Service() {
    return (
        <section className="app-container my-10 flex items-center justify-between">
            <div className="flex flex-col items-center gap-4">
                <FreeIcon />

                <h3 className="font-bold">
                    FREE AND FAST DELIVERY
                </h3>

                <p>
                    Free delivery for all orders over $140
                </p>
            </div>

            <div className="flex flex-col items-center gap-4">
                <CustomerIcon />

                <h3 className="font-bold">
                    24/7 CUSTOMER SERVICE
                </h3>

                <p>
                    Friendly 24/7 customer support
                </p>
            </div>

            <div className="flex flex-col items-center gap-4">
                <MoneyIcon />

                <h3 className="font-bold">
                    MONEY BACK GUARANTEE
                </h3>

                <p>
                    We return money within 30 days
                </p>
            </div>
        </section>
    );
}
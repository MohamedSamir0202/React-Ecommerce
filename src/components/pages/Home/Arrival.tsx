import arrivals from "../../../assets/images/arrivals.png";

export default function Arrival() {
    return (
        <section className="app-container my-10">
            <div>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-5 rounded-md bg-brand-primary" />

                    <h2 className="text-2xl text-brand-primary">
                        Featured
                    </h2>
                </div>

                <h3 className="my-10 text-3xl font-semibold">
                    New Arrivals
                </h3>

                <div className="my-10">
                    <img
                        src={arrivals}
                        alt="New Arrivals"
                        className="block w-full"
                    />
                </div>
            </div>
        </section>
    );
}
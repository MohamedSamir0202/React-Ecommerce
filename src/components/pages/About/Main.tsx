
import about from "../../../assets/images/about.png";

export default function Main() {
  return (
    <div className="my-8 flex flex-col items-center justify-between gap-8 sm:my-10 lg:my-16 lg:flex-row lg:gap-10">
      <div className="w-full lg:w-[525px]">
        <h2 className="my-4 text-2xl font-bold sm:text-3xl lg:my-5">
          Our Story
        </h2>

        <p className="my-3 text-sm leading-6 sm:text-base sm:leading-7">
          Launched in 2015, Exclusive is South Asia’s premier online shopping
          marketplace with an active presence in Bangladesh. Supported by a wide
          range of tailored marketing, data and service solutions, Exclusive has
          10,500 sellers and 300 brands and serves 3 million customers across
          the region.
        </p>

        <p className="text-sm leading-6 sm:text-base sm:leading-7">
          Exclusive has more than 1 Million products to offer, growing at a very
          fast pace. Exclusive offers a diverse assortment in categories ranging
          from consumer.
        </p>
      </div>

      <div className="w-full lg:w-auto">
        <img
          src={about}
          alt="About Exclusive"
          className="mx-auto h-auto w-full max-w-[705px] object-contain"
        />
      </div>
    </div>
  );
}

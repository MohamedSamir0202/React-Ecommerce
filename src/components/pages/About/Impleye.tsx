
import man from "../../../assets/images/man.png";
import women from "../../../assets/images/women.png";

export default function Impleye() {
  return (
    <div className="mb-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mb-[196px] lg:grid-cols-3 lg:gap-5">
      <div className="w-full overflow-hidden rounded-md">
        <img
          src={man}
          alt="manImage"
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="w-full overflow-hidden rounded-md">
        <img
          src={women}
          alt="womanImage"
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="w-full overflow-hidden rounded-md">
        <img
          src={man}
          alt="manImage"
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}



import CallIcon from "../../icons/CallIcon";
import MassageIcon from "../../icons/MassageIcon";

export default function Card() {
  return (
    <div className="w-full rounded-md p-6 shadow-2xl sm:p-8 lg:h-[457px] lg:w-[340px] lg:p-0">
      <div className="mx-auto my-4 w-full border-b pb-8 sm:my-6 sm:w-[270px] lg:my-10 lg:h-[160px] lg:pb-0">
        <div className="mb-5 flex items-center gap-4">
          <CallIcon />
          <h2 className="text-xl sm:text-2xl">Call To Us</h2>
        </div>

        <p className="mb-2 text-sm">
          We are available 24/7, 7 days a week.
        </p>

        <p className="text-sm">Phone: +8801611112222</p>
      </div>

      <div className="mx-auto w-full sm:w-[270px] lg:h-[200px]">
        <div className="mb-5 flex items-center gap-4">
          <MassageIcon />
          <h2 className="text-xl sm:text-2xl">Write To US</h2>
        </div>

        <p className="mb-2 text-sm leading-6">
          Fill out our form and we will contact you within 24 hours.
        </p>

        <p className="mb-3 text-sm">
          Emails: customer@exclusive.com
        </p>

        <p className="text-sm">
          Emails: support@exclusive.com
        </p>
      </div>
    </div>
  );
}



import Button from "../../ui/Button";

export default function Form() {
  return (
    <div className="w-full rounded-md shadow-2xl lg:h-[457px] lg:w-[800px]">
      <form className="flex flex-col p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Your Name *"
            className="h-[50px] w-full rounded-md px-4 py-2 shadow-md outline-none"
          />

          <input
            type="email"
            placeholder="Your Email *"
            className="h-[50px] w-full rounded-md px-4 py-2 shadow-md outline-none"
          />

          <input
            type="text"
            placeholder="Your Phone *"
            className="h-[50px] w-full rounded-md px-4 py-2 shadow-md outline-none"
          />
        </div>

        <textarea
          placeholder="Your Massage"
          className="mt-5 h-[180px] w-full resize-none rounded-md px-4 py-3 shadow-md outline-none sm:mt-8 sm:h-[207px]"
        />

        <div className="mt-6 flex justify-end sm:mt-8">
          <Button text="Send Massage" />
        </div>
      </form>
    </div>
  );
}


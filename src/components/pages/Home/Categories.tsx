
import {
  PhoneIcon,
  CameraIcon,
  SmartWatchIcon,
  ComputerIcon,
  GamingIcon,
} from "../../icons/CategoryIcon";
import LeftIcon from "../../icons/LeftIcon";
import RightIcon from "../../icons/RightIcon";

export default function Categories() {
  return (
    <section className="app-container my-10 border-b pb-10">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="h-9 w-4 rounded-md bg-brand-primary sm:h-10 sm:w-5" />

        <h2 className="text-xl text-brand-primary sm:text-2xl">
          Categories
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-medium sm:text-3xl">
          Browse By Category
        </h3>

        <div className="flex gap-3 self-end sm:gap-4">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
          >
            <LeftIcon />
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
          >
            <RightIcon />
          </button>
        </div>
      </div>

      <div className="my-8 grid grid-cols-2 gap-4 sm:my-10 sm:grid-cols-3 lg:grid-cols-5">
        <div className="border-category flex min-h-[140px] flex-col items-center justify-center gap-3 text-center transition hover:bg-brand-primary hover:text-surface-light">
          <PhoneIcon />
          <span>Phone</span>
        </div>

        <div className="border-category flex min-h-[140px] flex-col items-center justify-center gap-3 text-center transition hover:bg-brand-primary hover:text-surface-light">
          <ComputerIcon />
          <span>Computer</span>
        </div>

        <div className="border-category flex min-h-[140px] flex-col items-center justify-center gap-3 text-center transition hover:bg-brand-primary hover:text-surface-light">
          <SmartWatchIcon />
          <span>Smart Watch</span>
        </div>

        <div className="border-category flex min-h-[140px] flex-col items-center justify-center gap-3 text-center transition hover:bg-brand-primary hover:text-surface-light">
          <CameraIcon />
          <span>Camera</span>
        </div>

        <div className="border-category flex min-h-[140px] flex-col items-center justify-center gap-3 text-center transition hover:bg-brand-primary hover:text-surface-light">
          <GamingIcon />
          <span>Gaming</span>
        </div>
      </div>
    </section>
  );
}

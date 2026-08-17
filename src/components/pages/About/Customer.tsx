
import {
  HomeIcon,
  MonyIcon,
  CustomerIcon,
  BocityIcon,
} from "../../icons/HomeIcon";

export default function Customer() {
  return (
    <div className="my-16 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:my-[140px] lg:grid-cols-4">
      <div className="border-category-about !w-full min-w-0 overflow-hidden transition hover:bg-brand-primary hover:text-surface-light">
        <HomeIcon />
      </div>

      <div className="border-category-about !w-full min-w-0 overflow-hidden transition hover:bg-brand-primary hover:text-surface-light">
        <MonyIcon />
      </div>

      <div className="border-category-about !w-full min-w-0 overflow-hidden transition hover:bg-brand-primary hover:text-surface-light">
        <CustomerIcon />
      </div>

      <div className="border-category-about !w-full min-w-0 overflow-hidden transition hover:bg-brand-primary hover:text-surface-light">
        <BocityIcon />
      </div>
    </div>
  );
}

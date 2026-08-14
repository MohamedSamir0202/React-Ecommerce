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
        <section className="border-b pb-10 app-container my-10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-5 rounded-md bg-brand-primary" />
        
                    <h2 className="text-2xl text-brand-primary">
                      Categories
                    </h2>
                  </div>
        
                  <div className="mt-8 flex items-center justify-between">
                    <h3 className="text-3xl">
                      Browse By Category
                    </h3>
        
                    <div className="flex gap-2">
                      <button>
                        <LeftIcon />
                      </button>
        
                      <button>
                        <RightIcon />
                      </button>
                    </div>
                  </div>
        
                  <div className="my-10 flex items-center justify-between">
                    <div className="border-category hover:bg-brand-primary hover:text-surface-light">
                      <PhoneIcon />
                      <span>Phone</span>
                    </div>
        
                    <div className="border-category hover:bg-brand-primary hover:text-surface-light">
                      <ComputerIcon />
                      <span>Computer</span>
                    </div>
        
                    <div className="border-category hover:bg-brand-primary hover:text-surface-light">
                      <SmartWatchIcon />
                      <span>Smart Watch</span>
                    </div>
        
                    <div className="border-category hover:bg-brand-primary hover:text-surface-light">
                      <CameraIcon />
                      <span>Camera</span>
                    </div>
        
                    <div className="border-category hover:bg-brand-primary hover:text-surface-light">
                      <GamingIcon />
                      <span>Gaming</span>
                    </div>
                  </div>
                </section>
    )
}
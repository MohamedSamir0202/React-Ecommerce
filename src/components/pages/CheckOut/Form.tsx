import { useState } from "react";

type CheckoutFormData = {
  firstName: string;
  company: string;
  streetAddress: string;
  apartment: string;
  townAddress: string;
  state: string;
  phone: string;
  email: string;
  saveInfo: boolean;
};

type FormProps = {
  onChange: (data: CheckoutFormData) => void;
};

export default function Form({ onChange }: FormProps) {
  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: "",
    company: "",
    streetAddress: "",
    apartment: "",
    townAddress: "",
    state: "",
    phone: "",
    email: "",
    saveInfo: false,
  });

  const handleChange = (
    field: keyof CheckoutFormData,
    value: string | boolean
  ) => {
    const updatedData = {
      ...formData,
      [field]: value,
    };

    setFormData(updatedData);
    onChange(updatedData);
  };

  return (
    <div className="w-full">
      <form className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            First Name<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="name"
            value={formData.firstName}
            onChange={(event) =>
              handleChange("firstName", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Company Name
          </label>

          <input
            type="text"
            id="company"
            value={formData.company}
            onChange={(event) =>
              handleChange("company", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="streetAddress"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Street Address<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="streetAddress"
            value={formData.streetAddress}
            onChange={(event) =>
              handleChange("streetAddress", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="apartment"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Apartment, floor, etc. (optional)
          </label>

          <input
            type="text"
            id="apartment"
            value={formData.apartment}
            onChange={(event) =>
              handleChange("apartment", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="townAddress"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Town/City<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="townAddress"
            value={formData.townAddress}
            onChange={(event) =>
              handleChange("townAddress", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="state"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            State<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="state"
            value={formData.state}
            onChange={(event) =>
              handleChange("state", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Phone Number<span className="text-brand-primary">*</span>
          </label>

          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(event) =>
              handleChange("phone", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Email Address<span className="text-brand-primary">*</span>
          </label>

          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(event) =>
              handleChange("email", event.target.value)
            }
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div className="flex items-start gap-3 pt-1">
          <input
            type="checkbox"
            id="saveInfo"
            checked={formData.saveInfo}
            onChange={(event) =>
              handleChange("saveInfo", event.target.checked)
            }
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-brand-primary"
          />

          <label
            htmlFor="saveInfo"
            className="cursor-pointer text-[12px] leading-5 text-gray-700"
          >
            Save this information for faster check-out next time
          </label>
        </div>
      </form>
    </div>
  );
}

import signup from "../assets/images/signup.png";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="auth-container flex flex-col items-center gap-10 py-8 sm:py-12 lg:flex-row lg:justify-between lg:gap-10 lg:py-0">
      <div className="w-full lg:w-auto">
        <img
          src={signup}
          alt="login"
          className="h-auto w-full max-w-[805px] object-contain"
        />
      </div>

      <div className="w-full max-w-[371px] lg:h-[530px] lg:w-[371px]">
        <div>
          <h2 className="text-2xl sm:text-3xl">
            Log in to Exclusive
          </h2>

          <p className="my-3">
            Enter your details below
          </p>
        </div>

        <form className="mt-8 flex w-full flex-col gap-4">
          <input
            type="text"
            placeholder="Email or Phone Number"
            className="my-3 h-[32px] w-full border-b outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="my-3 h-[32px] w-full border-b outline-none sm:mb-6"
          />

          <div className="flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button text="Log In" />

            <Link
              to="#"
              className="text-center text-sm text-brand-primary sm:text-left"
            >
              Forget Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}


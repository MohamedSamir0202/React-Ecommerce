
import signup from "../assets/images/signup.png";
import google from "../assets/images/google.png";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="auth-container flex flex-col items-center gap-10 py-8 sm:py-12 lg:flex-row lg:justify-between lg:gap-10 lg:py-0">
      <div className="w-full lg:w-auto">
        <img
          src={signup}
          alt="signup"
          className="h-auto w-full max-w-[805px] object-contain"
        />
      </div>

      <div className="w-full max-w-[371px] lg:h-[530px] lg:w-[371px]">
        <div>
          <h2 className="text-2xl sm:text-3xl">
            Create an account
          </h2>

          <p className="my-3">
            Enter your details below
          </p>
        </div>

        <form className="mt-6 flex w-full flex-col gap-4 sm:mt-8">
          <input
            type="text"
            placeholder="Name"
            className="my-3 h-[32px] w-full border-b outline-none"
          />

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

          <Button text="Create Account" />

          <img
            src={google}
            alt="Continue with Google"
            className="h-auto w-full object-contain"
          />

          <p className="text-center text-sm sm:text-base">
            Already have account?
            <span className="px-2 sm:px-4">
              <Link
                to="/login"
                className="underline underline-offset-4"
              >
                Login
              </Link>
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

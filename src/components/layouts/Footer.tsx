
import qrcode from "../../assets/images/qrcode.png";
import googleplay from "../../assets/images/googleplay.png";
import appstore from "../../assets/images/appstore.png";
import SendIcon from "../icons/SendIcon";
import {
  FasebookIcon,
  InstagramIcon,
  TwitterIcon,
  LinkendinIcon,
} from "../icons/SocialIcon";

export const Footer = () => {
  return (
    <footer className="w-full bg-surface-dark text-surface-light">
      <div className="app-container grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:flex lg:justify-between lg:gap-6">
        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="my-3 text-2xl font-bold">Exclusive</h2>
          <h3 className="my-3">Subscribe</h3>
          <p className="my-3">Get 10% off your first order</p>

          <div className="relative my-4 w-full max-w-[300px]">
            <input
              type="text"
              placeholder="Email Address"
              className="w-full rounded-md border border-surface-light bg-transparent px-4 py-2 pr-12 text-surface-light outline-none"
            />

            <button
              type="button"
              className="absolute right-0 top-0 flex h-full w-11 items-center justify-center"
            >
              <SendIcon />
            </button>
          </div>
        </div>

        <div>
          <h2 className="my-3 text-xl font-bold lg:text-2xl">Support</h2>

          <div className="text-sm leading-7 lg:text-base">
            <p className="my-2">
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>

            <p className="my-2">exclusive@gmail.com</p>

            <p className="my-2">+88015-88888-9999</p>
          </div>
        </div>

        <div>
          <h2 className="my-3 text-xl font-bold lg:text-2xl">Account</h2>

          <ul className="my-3 space-y-3 text-sm lg:text-base">
            <li>
              <a href="#" className="transition hover:text-gray-300">
                My Account
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Login / Register
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Cart
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Wishlist
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Shop
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="my-3 text-xl font-bold lg:text-2xl">Quick Link</h2>

          <ul className="my-3 space-y-3 text-sm lg:text-base">
            <li>
              <a href="#" className="transition hover:text-gray-300">
                Privacy Policy
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Terms Of Use
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                FAQ
              </a>
            </li>

            <li>
              <a href="#" className="transition hover:text-gray-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="my-3 text-xl font-bold lg:text-2xl">
            Download App
          </h2>

          <p className="my-3 text-sm lg:text-base">
            Save $3 with App New User Only
          </p>

          <div className="flex items-center gap-3">
            <div className="h-20 w-20 shrink-0">
              <img
                src={qrcode}
                alt="qrcode"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex w-28 flex-col gap-2">
              <img
                src={googleplay}
                alt="googleplay"
                className="w-full object-contain"
              />

              <img
                src={appstore}
                alt="appstore"
                className="w-full object-contain"
              />
            </div>
          </div>

          <div className="my-5 flex items-center gap-6">
            <FasebookIcon />
            <TwitterIcon />
            <InstagramIcon />
            <LinkendinIcon />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
        Copyright © 2026 Exclusive. All rights reserved.
      </div>
    </footer>
  );
};


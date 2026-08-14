import qrcode from "../../assets/images/qrcode.png";
import googleplay from "../../assets/images/googleplay.png";
import appstore from "../../assets/images/appstore.png";
import SendIcon from "../icons/SendIcon";
import { FasebookIcon, InstagramIcon, TwitterIcon, LinkendinIcon } from "../icons/SocialIcon";
export const Footer = () => {
    return (
        <footer className="w-full bg-surface-dark text-surface-light h-[440px]">
            <div className="app-container flex justify-between py-10">
                <div>
                    <h2 className="text-2xl font-bold my-3">Exclusive</h2>
                    <h3 className="my-3">Subscribe</h3>
                    <p className="my-3">Get 10% off your first order</p>
                    <div className="relative my-3">
                        <input
                            type="text"
                            placeholder="Email Address"
                            className="px-4 py-2 rounded-md border" />
                        <button className="absolute right-0 top-0 bottom-0"><SendIcon /></button>
                    </div>    
                </div>
                <div>
                    <h2 className="text-2xl font-bold my-3">Support</h2>
                    <p className="my-3">111 Bijoy sarani, Dhaka,<br />  DH 1515, Bangladesh.</p>
                    <p className="my-3">exclusive@gmail.com</p>
                    <p className="my-3">+88015-88888-9999</p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold my-3">Account</h2>
                    <ul className="my-3">
                        <li className="my-3">
                            <a href="#">My Account</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Login / Register</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Cart</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Wishlist</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Shop</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-2xl font-bold my-3">Quick Link</h2>
                    <ul className="my-3">
                        <li className="my-3">
                            <a href="#">Privacy Policy</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Terms Of Use</a>
                        </li>
                        <li className="my-3">
                            <a href="#">FAQ</a>
                        </li>
                        <li className="my-3">
                            <a href="#">Contact</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-2xl font-bold my-3">Download App</h2>
                    <p className="my-3">
                        Save $3 with App New User Only
                    </p>
                    <div className="flex gap-2">
                        <div className="my-3 h-19 w-19">
                            <img src={qrcode} alt="qrcode" />
                        </div>
                        <div className="h-8 w-26 my-2">
                            <img className="my-2" src={googleplay} alt="googleplay" />
                            <img src={appstore} alt="appstore" />
                        </div>
                    </div>
                    <div className="flex gap-6 my-3">
                        <FasebookIcon />
                        <TwitterIcon />
                        <InstagramIcon />
                        <LinkendinIcon />
                    </div>
                </div>
            </div>

        </footer>
    )
}
import { Link } from "react-router-dom";
import CallIcon from "../components/icons/CallIcon";
import MassageIcon from "../components/icons/MassageIcon";
import Button from "../components/ui/Button";
export default function Contact() {
    return (
        <>
            <div className="app-container">
                <nav className="my-10">
                    <ul className="flex gap-4">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <span>/</span>
                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                    </ul>
                </nav>
                <div className="flex justify-between mb-20">
                    <div className="w-[340px] h-[457px] shadow-2xl rounded-md flex flex-col items-center">
                        <div className="w-[270px] h-[160px] my-10 border-b">
                            <div className="flex items-center gap-4 mb-5">
                                <CallIcon />
                                <h2 className="text-2xl">Call To Us</h2>
                            </div>
                            <p className="mb-2 text-sm">
                                We are available 24/7, 7 days a week.
                            </p>
                            <p className="text-sm">
                                Phone: +8801611112222
                            </p>
                        </div>
                        <div className="w-[270px] h-[200px] ">
                            <div className="flex items-center gap-4 mb-5">
                                <MassageIcon />
                                <h2>
                                    Write To US
                                </h2>
                            </div>
                            <p className="mb-2 text-sm">
                                Fill out our form and we will contact
                                <br />
                                you within 24 hours.
                            </p>
                            <p className="text-sm md-3">
                                Emails: customer@exclusive.com
                            </p>
                            <p className="text-sm md-3">
                                Emails: support@exclusive.com
                            </p>
                        </div>
                    </div>
                    <div className="w-[800px] h-[457px] shadow-2xl rounded-md flex flex-col items-center my-[]:">
                        <form className="flex flex-col items-center p-10">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        className="px-4 py-2 rounded-md shadow-md w-[235px] h-[50px] "
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your Email *"
                                        className="px-4 py-2 rounded-md shadow-md w-[235px] h-[50px] "
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Phone *"
                                        className="px-4 py-2 rounded-md shadow-md w-[235px] h-[50px] "
                                    />
                                </div>
                            </div>
                            <div>
                                <textarea
                                    placeholder="Your Massage"
                                    className="px-4 py-2 rounded-md shadow-md w-[737px] h-[207px] mt-8 ">
                                    
                                </textarea>
                            </div>
                            <div className="mt-8 flex justify-end">
                                <Button text="Send Massage" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
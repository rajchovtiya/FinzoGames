'use client';
import RandomGamesPage from "@/commponats/RandomGamesPage";
import games from "@/data/gameData";
import Link from "next/link";

const ContactUs = () => {
    return (
        <div className="text-white px-5 md:px-10 py-10 flex items-center justify-center">
            <div className="flex flex-col lg:flex-row gap-10 items-center justify-center">
                <div className="lg:w-2/3 w-full">
                    <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
                    <p className="text-lg text-[#A8D0E6] leading-relaxed mb-6">
                        Have a question, suggestion, or just want to say hello?
                        We'd love to hear from you! Feel free to reach out to us using the contact form below.
                        We strive to respond to all inquiries within 24 hours.
                        Your feedback is valuable to us as we continue to improve and enhance our gaming platform.
                        Thank you for choosing <span className="font-semibold text-white">FinzoGames</span>!
                    </p>

                    <div className="bg-[#0A2E42] p-6 rounded-2xl shadow-md">
                        <h3 className="text-2xl font-bold mb-4">Send Us a Message</h3>
                        <form className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="p-3 rounded-xl bg-[#00273D] text-white outline-none"
                                required
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="p-3 rounded-xl bg-[#00273D] text-white outline-none"
                                required
                            />
                            <textarea
                                placeholder="Your Message"
                                rows={5}
                                className="p-3 rounded-xl bg-[#00273D] text-white outline-none"
                                required
                            ></textarea>
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-[#00D3D5] to-[#0091E9] px-6 py-3 rounded-xl font-semibold text-white hover:opacity-90 transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Side - Popular & Best Games */}
                {/* <div className="lg:w-1/3 w-full">
                    <RandomGamesPage />
                </div> */}
            </div>
        </div>
    );
};

export default ContactUs;

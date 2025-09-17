"use client";
import RandomGamesPage from "@/commponats/RandomGamesPage";
import games from "@/data/gameData";
import Link from "next/link";

const PrivacyPolicy = () => {
    return (
        <div className="text-white px-5 md:px-10 py-10 space-y-10 flex items-center justify-center">
            <div className="flex flex-col lg:flex-row gap-10 items-center justify-center">

                {/* Left Side - Privacy Policy */}
                <div className="lg:w-2/3 w-full space-y-6">
                    <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

                    <p className="text-lg text-[#A8D0E6] leading-relaxed mb-4">
                        At <span className="font-semibold"></span> FinzoGames, we take your privacy very seriously. This Privacy Policy explains what information we collect, how we use it, and the measures we take to protect your personal data while providing you a safe and enjoyable gaming experience. We encourage you to read this policy carefully and understand how your information is handled.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">1. Information We Collect</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        We may collect information automatically when you access our platform, such as:
                        <ul className="list-disc list-inside mt-2 ml-4">
                            <li>Device information (type, operating system, browser)</li>
                            <li>IP address and geolocation data (for regional settings)</li>
                            <li>Usage patterns, gameplay interactions, and session duration</li>
                            <li>Cookies and similar tracking technologies</li>
                        </ul>
                        Personal information like name, email, or payment details is only collected when voluntarily provided by you, such as when submitting a contact form or registering for support.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">2. How We Use Your Information</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        Your information is used for the following purposes:
                        <ul className="list-disc list-inside mt-2 ml-4">
                            <li>Enhancing game performance and fixing bugs</li>
                            <li>Customizing content to improve your gaming experience</li>
                            <li>Maintaining platform security and preventing unauthorized access</li>
                            <li>Analyzing traffic and usage trends for future improvements</li>
                            <li>Responding to inquiries, suggestions, or feedback you submit</li>
                        </ul>
                        We never sell, trade, or rent your personal data to third parties for marketing purposes.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">3. Cookies and Tracking Technologies</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        Our platform uses cookies and similar technologies to enhance your experience, including:
                        <ul className="list-disc list-inside mt-2 ml-4">
                            <li>Remembering your game preferences and settings</li>
                            <li>Tracking performance metrics to improve gameplay</li>
                            <li>Analyzing traffic and engagement to optimize platform design</li>
                        </ul>
                        You can control cookie settings via your browser, but disabling cookies may affect some platform features.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">4. Third-Party Services</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        Some games on our platform may use third-party services such as:
                        <ul className="list-disc list-inside mt-2 ml-4">
                            <li>Analytics providers to measure usage and improve features</li>
                            <li>Advertisement networks for displaying ads</li>
                            <li>Payment processors (if any future in-game purchases are enabled)</li>
                        </ul>
                        These providers have their own privacy policies, and we encourage you to review them to understand how they collect and use your data.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">5. Children’s Privacy</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        Our platform is intended for general audiences. We do not knowingly collect personal information from children under 13 years of age. If we become aware that personal information from a child under 13 has been collected, we will promptly delete it. Parents or guardians can contact us to request deletion of any such information.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">6. Data Security</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        We implement appropriate technical and organizational measures to protect your information from unauthorized access, alteration, disclosure, or destruction. This includes encryption of sensitive data, secure server infrastructure, and strict internal access controls. While we strive to ensure your data is secure, no system is completely immune to breaches. Users are encouraged to exercise caution when sharing sensitive information.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">7. User Rights</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        You have the right to:
                        <ul className="list-disc list-inside mt-2 ml-4">
                            <li>Request access to personal information you have shared with us</li>
                            <li>Request correction or deletion of your data</li>
                            <li>Withdraw consent for data processing where applicable</li>
                            <li>Opt out of marketing communications or cookies where applicable</li>
                        </ul>
                        To exercise these rights, please contact us using the information provided below.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">8. Updates to Privacy Policy</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        We may update this Privacy Policy periodically to reflect changes in our practices, services, or regulatory requirements. The revised policy will always be available on this page with an updated effective date. We encourage users to review this policy regularly to stay informed.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">9. Contact Information</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us at:
                        <br />
                        <span className="font-semibold"> (FinzoGames)</span>
                        <br />
                        📧 Email: <a href="mailto:support@FinzoGames.com" className="text-[#00D3D5]">support@finzogames.com</a>
                        <br />
                        We will respond promptly and assist you with any privacy-related inquiries.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6 mb-3">10. Additional Information</h2>
                    <p className="text-[#A8D0E6] mb-4">
                        We are committed to transparency. Users are encouraged to reach out if they have questions about how we handle cookies, third-party services, or data collected for analytics. Our goal is to provide a safe, trustworthy environment where you can enjoy games without concern.
                    </p>
                </div>

                {/* Right Side - Popular Games */}
                {/* <div className="lg:w-1/3 w-full">
                    <RandomGamesPage />
                </div> */}
            </div>
        </div>
    );
};

export default PrivacyPolicy;

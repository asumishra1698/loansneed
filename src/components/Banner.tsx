"use client";

import LoansneedButton from "@/components/LoansneedButton";
import Image from "next/image";

interface HomeBannerProps {
    title?: React.ReactNode;
    features?: readonly string[];
    bgImage?: string;
    formTitle?: string;
}

const defaultFeatures = [
    "Courses starting from ₹8 Lakhs*",
    "Scholarship worth ₹10,00,000*",
    "Offer letter in less than 48 hours*",
];

export default function HomeBanner({
    title = (<><span>Loansneed - Your <br /> Study Abroad Consultant</span></>),
    features = defaultFeatures,
    bgImage = "/banner4.jpg",
    formTitle = "Start your Study Abroad Journey",
}: HomeBannerProps) {
    return (
        <section className="relative flex flex-col md:flex-row min-h-[80vh] w-full mt-25">
            <Image
                src={bgImage}
                alt="Loansneed Banner Background"
                fill
                className="object-cover object-center -z-10"
                priority
            />
            <div className="flex-1 flex flex-col justify-center px-8 py-16 md:py-0 md:pl-20 text-white">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                    {title}
                </h1>
                <ul className="mb-8 space-y-2 text-lg">
                    {features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                            <span className="text-green-400">✔</span> {feature}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex-1 flex items-center justify-center p-4 md:p-0">
                {/* Place your form component here */}
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">{formTitle}</h2>
                    <form className="space-y-4">
                        <input type="text" name="fullName" placeholder="Enter Full Name*" className="w-full border rounded px-4 py-2" required maxLength={35} onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('Please enter your full name (max 35 characters)')} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} />
                        <input type="email" name="email" placeholder="Enter Email Address*" className="w-full border rounded px-4 py-2" required maxLength={35} onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('Please enter a valid email address (max 35 characters)')} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} />
                        <div className="flex items-center border rounded px-2 py-2">
                            <span className="mr-2">🇮🇳 +91</span>
                            <input type="tel" name="mobile" placeholder="Mobile number*" className="flex-1 outline-none" required pattern="^\d{10}$" minLength={10} maxLength={10} inputMode="numeric" onKeyPress={e => {if (!/[0-9]/.test(e.key)) e.preventDefault();}} onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('Please enter a valid 10-digit mobile number')} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} />
                        </div>
                        <select name="state" className="w-full border rounded px-4 py-2" required onInvalid={e => (e.target as HTMLSelectElement).setCustomValidity('Please select your state')} onInput={e => (e.target as HTMLSelectElement).setCustomValidity('')}>
                            <option value="">Select State</option>
                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                            <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                            <option value="Assam">Assam</option>
                            <option value="Bihar">Bihar</option>
                            <option value="Chhattisgarh">Chhattisgarh</option>
                            <option value="Goa">Goa</option>
                            <option value="Gujarat">Gujarat</option>
                            <option value="Haryana">Haryana</option>
                            <option value="Himachal Pradesh">Himachal Pradesh</option>
                            <option value="Jharkhand">Jharkhand</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Kerala">Kerala</option>
                            <option value="Madhya Pradesh">Madhya Pradesh</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Manipur">Manipur</option>
                            <option value="Meghalaya">Meghalaya</option>
                            <option value="Mizoram">Mizoram</option>
                            <option value="Nagaland">Nagaland</option>
                            <option value="Odisha">Odisha</option>
                            <option value="Punjab">Punjab</option>
                            <option value="Rajasthan">Rajasthan</option>
                            <option value="Sikkim">Sikkim</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                            <option value="Telangana">Telangana</option>
                            <option value="Tripura">Tripura</option>
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="Uttarakhand">Uttarakhand</option>
                            <option value="West Bengal">West Bengal</option>
                            <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                            <option value="Chandigarh">Chandigarh</option>
                            <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                            <option value="Ladakh">Ladakh</option>
                            <option value="Lakshadweep">Lakshadweep</option>
                            <option value="Puducherry">Puducherry</option>
                        </select>
                        <select name="service" className="w-full border rounded px-4 py-2" required onInvalid={e => (e.target as HTMLSelectElement).setCustomValidity('Please select a service')} onInput={e => (e.target as HTMLSelectElement).setCustomValidity('')}>
                                <option value="">Select Service</option>
                                <option value="Personal Loan">Personal Loan</option>
                                <option value="Business Loan">Business Loan</option>
                                <option value="Home Loan">Home Loan</option>
                                <option value="Car Loan">Car Loan</option>
                                <option value="Over Draft">Over Draft</option>
                                <option value="Credit Card">Credit Card</option>
                                <option value="Gold Loan">Gold Loan</option>
                                <option value="Fixed Deposits">Fixed Deposits</option>
                        </select>
                        <div className="flex items-center">
                            <input type="checkbox" name="terms" className="mr-2" required onInvalid={e => (e.target as HTMLInputElement).setCustomValidity('You must agree to the terms and privacy policy')} onInput={e => (e.target as HTMLInputElement).setCustomValidity('')} />
                            <span className="text-sm">I have read and agreed to <a href="#" className="underline">terms</a> & <a href="#" className="underline">privacy policy</a></span>
                        </div>
                        <LoansneedButton type="submit" className="w-full py-3 font-semibold text-lg">Book your free consultation</LoansneedButton>
                    </form>
                </div>
            </div>
        </section>
    );
}

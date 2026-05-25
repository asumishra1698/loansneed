import HomeBanner from "@/components/Banner";
import LoansneedButton from "@/components/LoansneedButton";
import TestimonialsSlider from "@/components/TestimonialsSlider";
import Link from "next/link";

const services = [
  { name: "Personal Loan", description: "Flexible personal loans for your needs.", image: "/personal-loan.png" },
  { name: "Business Loan", description: "Empower your business with our loan options.", image: "/business-loan.png" },
  { name: "Home Loan", description: "Affordable home loans for your dream house.", image: "/home-loan.png" },
  { name: "Car Loan", description: "Drive your dream car with easy car loans.", image: "/car-loan.png" },
  { name: "Over Draft", description: "Manage cash flow with our overdraft facility.", image: "/over-draft.png" },
  { name: "Credit Card", description: "Get credit cards with great rewards.", image: "/credit-card.png" },
  { name: "Gold Loan", description: "Quick gold loans at best rates.", image: "/gold-loan.png" },
  { name: "Fixed Deposits", description: "Grow your savings with fixed deposits.", image: "/fixed-deposits.png" },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans dark:bg-black">
      <HomeBanner
        title="Reliable Loan Services Offering Fast, Flexible, and Transparent Solutions"
        features={["Feature 1", "Feature 2"]}
        bgImage="/banner4.jpg"
        formTitle="Contact Us for More Information"
      />
      <section className="max-w-7xl mx-auto py-12 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service) => (
          <div key={service.name} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition">
            <img src={service.image} alt={service.name} className="h-24 w-24 object-contain mb-4" />
            <h3 className="text-xl font-bold mb-2 text-green-700">{service.name}</h3>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <Link href={`/services/${service.name.toLowerCase().replace(/ /g, '-')}`} className="mt-auto w-full">
              <LoansneedButton className="w-full">
                View More
              </LoansneedButton>
            </Link>
          </div>
        ))}
      </section>     
       {/* Testimonials Section (Slider) */}
            <TestimonialsSlider />     
    </div>
  );
}
import HomeBanner from "@/components/Banner";
import TestimonialsSlider from "@/components/TestimonialsSlider";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen font-sans dark:bg-black">
      <HomeBanner
        title="Reliable Loan Services Offering Fast, Flexible, and Transparent Solutions"
        features={["Feature 1", "Feature 2"]}
        bgImage="/banner4.jpg"
        formTitle="Custom Form Title"
      />
      {/* About Us Section */}
      <section className="py-8 px-4 md:px-20">
        <h2 className="text-3xl font-bold mb-4 text-green-700">About Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-gray-700 text-lg mb-2 text-justify">
              At Loansneed, we are committed to providing fast, flexible, and transparent loan solutions tailored to your needs. With years of experience in the financial sector, our team ensures a seamless and trustworthy process for every customer. Whether you are looking for personal, business, or specialized loans, we guide you every step of the way.
            </p>
            <p className="text-gray-700 text-lg text-justify">
              Our mission is to empower individuals and businesses by making finance accessible and hassle-free. We pride ourselves on our customer-centric approach, competitive rates, and a wide network of partners. Discover how Loansneed can help you achieve your financial goals today.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 w-full">
            <div className="flex-1 flex flex-col gap-4">
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Loansneed Team" className="rounded-xl shadow-lg object-cover w-full h-48 md:h-64 transition-transform duration-300 hover:scale-105" />
            </div>
            <div className="flex-1 flex flex-col gap-4 justify-end">
              <img src="https://images.unsplash.com/photo-1515168833906-d2a3b82b1a48?auto=format&fit=crop&w=600&q=80" alt="Customer Service" className="rounded-xl shadow-lg object-cover w-full h-48 md:h-64 transition-transform duration-300 hover:scale-105" />
            </div>
          </div>
        </div>
      </section>


      {/* Services Grid Section */}
      <section className="py-12 px-4 md:px-20">
        <h2 className="text-4xl font-bold text-center text-green-900 mb-2">We make financing Easier, Simpler & Faster</h2>
        <p className="text-center text-gray-500 text-lg mb-10">Provide financial solution that match your needs and help you build a better future.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Service Card 1 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/instant_personal_loans.webp" alt="Instant Personal Loans" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Instant Personal Loans</div>
          </div>
          {/* Service Card 2 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/two_wheeler_loans.webp" alt="Two-Wheeler Loans" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Two-Wheeler Loans</div>
          </div>
          {/* Service Card 3 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/unsecured_business_loans.webp" alt="Unsecured Business Loans" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Unsecured Business Loans</div>
          </div>
          {/* Service Card 4 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/loan_against_property.webp" alt="Loan Against Property" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Loan Against Property</div>
          </div>
          {/* Service Card 5 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/used_car_loans.webp" alt="Used Car Loans" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Used Car Loans</div>
          </div>
          {/* Service Card 6 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/home_loans.webp" alt="Home Loans" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Home Loans</div>
          </div>
          {/* Service Card 7 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/insurance.webp" alt="Insurance" width={100} height={100} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">Insurance</div>
          </div>
          {/* Service Card 8 */}
          <div className="bg-green-50 rounded-lg flex flex-col items-center justify-center py-0 px-4 shadow-sm hover:shadow-lg transition-shadow">
            <img src="services/NCl_logo.svg" alt="New Car Loan" width={75} height={75} />
            <div className="font-bold text-green-900 mt-4 mb-1 text-center">New Car Loan</div>
          </div>
        </div>
      </section>

      {/* Testimonials Section (Slider) */}
      <TestimonialsSlider />
    </div>
  );
}

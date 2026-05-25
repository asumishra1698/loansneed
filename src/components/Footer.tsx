
import PartnersSlider from "./PartnersSlider";

const Footer: React.FC = () => (
  <>
    <PartnersSlider />
    <section className="max-w-full mx-auto py-2 px-2 md:px-20">
      <a href="/services" className="text-blue-600 hover:underline">← View All Services</a>
    </section>
    <footer className="w-full p-4 bg-white shadow mt-auto flex justify-center">
      <span className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Loansneed. All rights reserved. | Design By Gonardweb</span>
    </footer>
  </>
);

export default Footer;

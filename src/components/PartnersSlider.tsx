"use client";
import React from "react";
import dynamic from "next/dynamic";
const Slider = dynamic(() => import("react-slick"), { ssr: false });
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const partners = [
  { src: "/partners/loansneed-bajaj.png", alt: "Loansneed Bajaj" },
  { src: "/partners/loansneed-canara.png", alt: "Loansneed Canara" },
  { src: "/partners/loansneed-edelweiss.png", alt: "Loansneed Edelweiss" },
  { src: "/partners/loansneed-fullertion.png", alt: "Loansneed Fullertion" },
  { src: "/partners/loansneed-hdfc.png", alt: "Loansneed HDFC" },
  { src: "/partners/loansneed-hfl.png", alt: "Loansneed Bajaj Finserv" },
  { src: "/partners/loansneed-icici.png", alt: "Loansneed ICICI" },
  { src: "/partners/loansneed-iifl.gif", alt: "Loansneed IIFL" },
  { src: "/partners/loansneed-indiabulls.png", alt: "Loansneed Indiabulls" },
  { src: "/partners/loansneed-indusind.png", alt: "Loansneed Indusind" },
  { src: "/partners/loansneed-magma.png", alt: "Loansneed Magma" },
  { src: "/partners/loansneed-pnb.png", alt: "Loansneed PNB" },
  { src: "/partners/loansneed-rbl.png", alt: "Loansneed RBL" },
  { src: "/partners/loansneed-religare.png", alt: "Loansneed Religare" },
];

const PartnersSlider: React.FC = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <section className="py-8 px-4 md:px-20">
      <h2 className="text-center text-2xl font-semibold text-orange-500 mb-8">Our Partners</h2>
      <div className="max-w-full mx-auto">
        <Slider {...settings}>
          {partners.map((partner, idx) => (
            <div key={idx} className="flex justify-center items-center">
              <div className="bg-white border p-1 rounded shadow-sm flex items-center justify-center h-20 m-1">
                <Image src={partner.src} alt={partner.alt} width={160} height={60} objectFit="contain" />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default PartnersSlider;

"use client";
import { useState, useEffect } from 'react';

interface Testimonial {
    name: string;
    service: string;
    description: string;
    date: string;
    stars: number;
    profile: string;
}

interface TestimonialsSliderProps {
    serviceFilter?: string;
    showFilterDropdown?: boolean;
}

const SERVICES = [
    "All Services",
    "Personal Loan",
    "Business Loan",
    "Home Loan",
    "Over Draft",
    "Car Loan",
    "Credit Card",
    "Gold Loan",
    "Fixed Deposits"

];

export default function TestimonialsSlider({
    serviceFilter,
    showFilterDropdown = true
}: TestimonialsSliderProps) {

    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slidesToShow, setSlidesToShow] = useState(4);
    const [selectedService, setSelectedService] = useState('All Services');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/testimonials.json')
            .then(res => res.json())
            .then(data => {
                setTestimonials(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error loading testimonials:', err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        const updateSlides = () => {
            if (typeof window !== 'undefined') {
                const width = window.innerWidth;
                if (width < 640) setSlidesToShow(1);
                else if (width < 768) setSlidesToShow(2);
                else if (width < 1024) setSlidesToShow(3);
                else setSlidesToShow(4);
            }
        };
        updateSlides();
        window.addEventListener('resize', updateSlides);
        return () => window.removeEventListener('resize', updateSlides);
    }, []);

    const filteredTestimonials = serviceFilter
        ? testimonials.filter(t => t.service === serviceFilter)
        : selectedService === 'All Services'
            ? testimonials
            : testimonials.filter(t => t.service === selectedService);

    const infiniteTestimonials = [...filteredTestimonials, ...filteredTestimonials];
    const totalSlides = Math.max(1, Math.ceil(filteredTestimonials.length / slidesToShow));

    useEffect(() => {
        setCurrentSlide(0);
    }, [serviceFilter, selectedService, slidesToShow]);

    useEffect(() => {
        if (loading || filteredTestimonials.length === 0) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => {
                const nextSlide = prev + 1;
                return nextSlide >= totalSlides ? 0 : nextSlide;
            });
        }, 10000);

        return () => clearInterval(interval);
    }, [totalSlides, loading, filteredTestimonials.length]);

    const visibleTestimonials = infiniteTestimonials.slice(
        currentSlide * slidesToShow,
        (currentSlide + 1) * slidesToShow
    );

    const nextSlide = () => {
        setCurrentSlide((prev) => prev >= totalSlides - 1 ? 0 : prev + 1);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => prev === 0 ? totalSlides - 1 : prev - 1);
    };

    const getGridCols = () => {
        if (slidesToShow === 1) return 'grid-cols-1';
        if (slidesToShow === 2) return 'sm:grid-cols-2';
        if (slidesToShow === 3) return 'md:grid-cols-3';
        return 'lg:grid-cols-4';
    };

    if (loading) {
        return (
            <section className="max-w-7xl mx-auto py-12 px-4 md:px-0">
                <div className="text-center py-16">
                    <p className="text-gray-600 text-lg">Loading testimonials...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="max-w-7xl mx-auto py-12 px-4 md:px-0">
            <h2 className="text-3xl font-bold text-center text-green-900 mb-2">
                What Our Customers Say
            </h2>

            {serviceFilter && (
                <div className="flex justify-center mb-8">
                    <div className="text-green-800 px-6 py-3 rounded-lg font-semibold">
                        {serviceFilter} Customer Reviews ({filteredTestimonials.length} reviews)
                    </div>
                </div>
            )}

            {showFilterDropdown && !serviceFilter && (
                <div className="flex justify-center mb-8">
                    <select
                        className="border border-green-300 rounded-lg px-4 py-2 text-green-900 font-semibold focus:outline-none focus:ring-2 focus:ring-green-400 bg-white shadow-md min-w-[200px]"
                        value={selectedService}
                        onChange={e => {
                            setSelectedService(e.target.value);
                            setCurrentSlide(0);
                        }}
                    >
                        {SERVICES.map(service => (
                            <option key={service} value={service}>{service}</option>
                        ))}
                    </select>
                </div>
            )}

            <div className="relative">
                <div className="relative">
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg p-2 rounded-full transition-all duration-300 z-10 md:left-0 hover:scale-110"
                        aria-label="Previous testimonials"
                    >
                        <svg className="w-6 h-6 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div className={`grid ${getGridCols()} gap-6 transition-transform duration-500 ease-in-out`}>
                        {visibleTestimonials.map((t, idx) => (
                            <div
                                key={`${currentSlide}-${idx}`}
                                className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-green-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                            >
                                <img
                                    src={t.profile}
                                    alt={t.name}
                                    className="w-16 h-16 rounded-full mb-3 object-cover border-3 border-green-200 shadow-md group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="flex items-center justify-center mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < t.stars ? 'text-yellow-400' : 'text-gray-300'}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                                        </svg>
                                    ))}
                                </div>
                                <div className="font-semibold text-green-900 mb-2 text-lg">{t.name}</div>
                                <div className="text-green-700 text-xs font-semibold mb-1">{t.service}</div>
                                <div className="text-gray-600 text-sm mb-2 font-medium">{t.date}</div>
                                <div className="text-gray-700 font-medium italic">"{t.description}"</div>
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg p-2 rounded-full transition-all duration-300 z-10 md:right-0 hover:scale-110"
                        aria-label="Next testimonials"
                    >
                        <svg className="w-6 h-6 text-green-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
                <div className="text-center mt-6 text-sm text-gray-500">
                    Slide {currentSlide + 1} of {totalSlides} ({filteredTestimonials.length} reviews)
                </div>
            </div>
        </section>
    );
}

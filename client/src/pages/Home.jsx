import React, { useEffect } from "react";
import DestinationCard from "../components/DestinationCard";
import TestimonialCard from "../components/TestimonialCard";
import AOS from "aos";
import "aos/dist/aos.css";

function Home() {
    useEffect(() => {
        AOS.init({ duration: 1000, once: false }); // duration in ms
    }, []);
    const destinations = [
        {
            image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg",
            title: "Paris, France",
            description: "The city of lights and love, known for the Eiffel Tower."
        },
        {
            image: "https://media.gettyimages.com/id/675172642/photo/pura-ulun-danu-bratan-temple-in-bali.jpg?b=1&s=170667a&w=0&k=20&c=i6eVZIrC53B4jl-I4p3YIn9ZRViyVoMbRdp-NznLDUE=",
            title: "Bali, Indonesia",
            description: "Beautiful beaches, temples, and rich cultural heritage."
        },
        {
            image: "https://th.bing.com/th/id/OIP.WsGJhIjjUOCnJm7oPoWa8gHaE8?w=266&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
            title: "Dubai, UAE",
            description: "Luxury shopping, ultramodern architecture, and nightlife."
        },
        {
            image: "https://th.bing.com/th/id/OSK.HEROPPJTgTzvyjKI9513p8KNdsN8HhVx6t8XW_RLZQU4lEpI?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Skardu, Pakistan",
            description: "A paradise of mountains, lakes, and breathtaking landscapes in Gilgit-Baltistan."
        },
        {
            image: "https://th.bing.com/th/id/OSK.HERO8vcl5FZbzj21W8F7-p7aYgHURab4IBIFo4AjlV_5foE?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Islamabad, Pakistan",
            description: "The beautiful capital city with stunning hills, clean roads, and modern architecture."
        },
        {
            image: "https://th.bing.com/th/id/OSK.HEROPrWk3Lv9zzOofC1CfDOLGsOQ52sSEJC50YctNNKE4Yoc?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            title: "Naran Kaghan, Pakistan",
            description: "Lush valleys, snow-capped peaks, and scenic lakes in northern Pakistan."
        }
    ];


    const testimonials = [
        {
            image: "https://randomuser.me/api/portraits/women/1.jpg",
            name: "Sarah Khan",
            location: "Lahore, Pakistan",
            message: "Amazing experience! The trip was well planned.",
            rating: 5
        },
        {
            image: "https://randomuser.me/api/portraits/men/2.jpg",
            name: "Ali Raza",
            location: "Karachi, Pakistan",
            message: "Had a wonderful vacation thanks to your team!",
            rating: 4
        },
        {
            image: "https://randomuser.me/api/portraits/women/5.jpg",
            name: "Fatima Noor",
            location: "Islamabad, Pakistan",
            message: "Loved every moment! The destinations were breathtaking.",
            rating: 5
        },
        {
            image: "https://randomuser.me/api/portraits/men/8.jpg",
            name: "Hassan Malik",
            location: "Faisalabad, Pakistan",
            message: "Professional service and friendly guides. Highly recommended!",
            rating: 4
        },
        {
            image: "https://randomuser.me/api/portraits/women/9.jpg",
            name: "Maria Ahmed",
            location: "Skardu, Pakistan",
            message: "A dream come true! The trip was smooth and well organized.",
            rating: 5
        },
        {
            image: "https://randomuser.me/api/portraits/men/11.jpg",
            name: "Usman Shah",
            location: "Multan, Pakistan",
            message: "Great value for money and unforgettable memories!",
            rating: 4
        }
    ];


    return (
        <>
            {/* Hero Section */}
            <section
                className="bg-dark text-light text-center d-flex align-items-center justify-content-center"
                style={{
                    height: "60vh",
                    backgroundImage:
                        "url('https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="bg-dark bg-opacity-50 p-5 rounded" data-aos="zoom-in">
                    <h1 className="fw-bold">Explore the World with TravelGo</h1>
                    <p>Your adventure starts here!</p>

                    {/* Booking Form */}
                    <form className="row g-2 mt-3 justify-content-center">
                        <div className="col-auto">
                            <input
                                type="date"
                                className="form-control"
                                placeholder="Start Date"
                                required
                            />
                        </div>
                        <div className="col-auto">
                            <input
                                required
                                type="date"
                                className="form-control"
                                placeholder="End Date"
                            />
                        </div>
                        <div className="col-auto">
                            <button type="submit" className="btn btn-warning fw-bold px-4">
                                Book Now
                            </button>
                        </div>
                    </form>
                </div>
            </section>


            {/* Featured Destinations */}
            <section className="container my-5">
                <h2 className="text-center mb-4 fw-bold" data-aos="zoom-in">
                    Featured Destinations
                </h2>
                <div className="row g-4">
                    {destinations.map((dest, index) => (
                        <div
                            className="col-md-4"
                            key={index}
                            data-aos="zoom-in"
                            data-aos-delay={index * 100} // stagger effect
                        >
                            <DestinationCard {...dest} />
                        </div>
                    ))}
                </div>
            </section>


            {/* Testimonials */}
            <section className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-4 fw-bold" data-aos="fade-up">
                        What Our Customers Say
                    </h2>
                    <div className="row g-4">
                        {testimonials.map((t, index) => (
                            <div
                                className="col-md-6 col-lg-4"
                                key={index}
                                data-aos="flip-left"
                                data-aos-delay={index * 100}
                            >
                                <TestimonialCard {...t} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    );
}

export default Home;

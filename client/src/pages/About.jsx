import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/About.css";

function About() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="container my-5">
      {/* Title */}
      <h1 className="fw-bold mb-4 text-center" data-aos="fade-down">
        About Us
      </h1>

      {/* Intro */}
      <p className="lead text-center" data-aos="fade-up">
        At <strong>TravelGo</strong>, we believe traveling is not just about reaching a
        destination, but about the stories you create along the way. Our passion
        is to connect you with unique experiences, hidden gems, and unforgettable adventures.
      </p>

      {/* Mission / Vision */}
      <section
        className="my-5 p-4 bg-light border rounded shadow-sm"
        data-aos="zoom-in"
      >
        <h3 className="fw-bold text-center mb-3">Our Mission</h3>
        <p className="text-center">
          To make travel <strong>accessible</strong>, <strong>enjoyable</strong>, and{" "}
          <strong>unforgettable</strong> for everyone. We handpick the best
          destinations, ensure comfort, and curate trips that create memories
          for a lifetime.
        </p>
        <h3 className="fw-bold text-center mt-4 mb-3">Our Vision</h3>
        <p className="text-center">
          To be the most trusted travel partner globally, known for personalized
          services, ethical practices, and sustainable tourism initiatives.
        </p>
      </section>

      {/* Team */}
      <section className="mt-5">
        <h3 className="fw-bold text-center mb-4" data-aos="fade-up">
          Meet Our Team
        </h3>
        <div className="row g-4">
          <div
            className="col-md-4 text-center team-member"
            data-aos="flip-left"
          >
            <img
              src="https://randomuser.me/api/portraits/men/10.jpg"
              alt="John Smith"
              className="rounded-circle mb-3 shadow"
              width="130"
              height="130"
            />
            <h5>John Smith</h5>
            <p className="text-muted">CEO & Founder</p>
            <p className="small">
              With over 15 years of experience in the travel industry, John
              ensures every journey is well-planned and memorable.
            </p>
          </div>

          <div
            className="col-md-4 text-center team-member"
            data-aos="flip-left"
            data-aos-delay="100"
          >
            <img
              src="https://randomuser.me/api/portraits/women/15.jpg"
              alt="Jane Doe"
              className="rounded-circle mb-3 shadow"
              width="130"
              height="130"
            />
            <h5>Jane Doe</h5>
            <p className="text-muted">Travel Consultant</p>
            <p className="small">
              Jane specializes in creating custom itineraries that match our
              clients' dream destinations and budgets.
            </p>
          </div>

          <div
            className="col-md-4 text-center team-member"
            data-aos="flip-left"
            data-aos-delay="200"
          >
            <img
              src="https://randomuser.me/api/portraits/men/20.jpg"
              alt="Ali Khan"
              className="rounded-circle mb-3 shadow"
              width="130"
              height="130"
            />
            <h5>Ali Khan</h5>
            <p className="text-muted">Tour Manager</p>
            <p className="small">
              Ali leads tours with unmatched enthusiasm, ensuring every traveler
              feels comfortable and engaged.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;

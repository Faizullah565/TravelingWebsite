import React, { useState } from "react";

function Contact() {
    const [name, setName]= useState()
    const [email, setEmail]= useState()
    const [message,setMessage]= useState()
    const handleContact= (e)=>{
        e.preventDefault()
        console.log(name, email, message)
        alert("Message sent Susscessfully")
    }
  return (
    <div className="container my-5">
      <h1 className="fw-bold mb-4 text-center">Contact Us</h1>
      <div className="row g-4">
        {/* Contact Form */}
        <div className="col-md-6">
          <form onSubmit={handleContact} className="p-4 border rounded shadow-sm bg-light">
            <input type="text" onChange={(e)=>setName(e.target.value)} className="form-control mb-3" placeholder="Name" required />
            <input type="email" onChange={(e)=>setEmail(e.target.value)} className="form-control mb-3" placeholder="Email" required />
            <textarea onChange={(e)=>setMessage(e.target.value)} className="form-control mb-3" placeholder="Message" rows="5" required></textarea>
            <button className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="col-md-6">
          <h5>Our Office</h5>
          <p>📞 +92 300 1234567</p>
          <p>📧 info@travelgo.com</p>
          <p>🏢 G-7/4, Street #40, Islamabad, Pakistan</p>
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d..."
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;

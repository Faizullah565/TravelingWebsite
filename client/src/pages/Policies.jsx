import React from "react";

function Policies() {
  return (
    <div className="container py-5 bg-light rounded shadow-sm">
      <h1 className="fw-bold mb-4 text-center">Our Policies</h1>

      {/* Privacy Policy */}
      <section className="mb-4">
        <h4 className="fw-bold">Privacy Policy</h4>
        <p>
          We value your privacy and are committed to protecting your personal data. 
          This policy outlines how we collect, use, and protect the information you provide 
          when you interact with our website.
        </p>
        <ul>
          <li>
            <strong>Information Collection:</strong> We collect personal details such as 
            your name, email, and contact number when you fill out forms or book trips.
          </li>
          <li>
            <strong>Use of Information:</strong> Your information is used solely for 
            booking purposes, customer support, and sending promotional offers (only with consent).
          </li>
          <li>
            <strong>Data Security:</strong> We use industry-standard encryption and secure 
            servers to protect your data from unauthorized access.
          </li>
          <li>
            <strong>Third-Party Sharing:</strong> We do not sell your data. Limited 
            information may be shared with trusted travel partners for booking purposes only.
          </li>
        </ul>
      </section>

      {/* Terms & Conditions */}
      <section className="mb-4">
        <h4 className="fw-bold">Terms & Conditions</h4>
        <p>
          By booking a trip with us, you agree to abide by the following terms and conditions. 
          Please read them carefully before confirming your booking.
        </p>
        <ul>
          <li>
            <strong>Booking Confirmation:</strong> Your booking is confirmed only after 
            full payment or a confirmed deposit.
          </li>
          <li>
            <strong>Cancellation Policy:</strong> Cancellations made within 7 days of the 
            trip date may incur a cancellation fee of up to 50% of the trip cost.
          </li>
          <li>
            <strong>Travel Documents:</strong> Customers are responsible for ensuring they 
            have valid passports, visas, and other travel documents.
          </li>
          <li>
            <strong>Liability:</strong> We are not responsible for any loss, injury, or 
            damage during your travel, except where required by law.
          </li>
        </ul>
      </section>

      {/* Cookie Policy */}
      <section>
        <h4 className="fw-bold">Cookie Policy</h4>
        <p>
          Our website uses cookies to enhance your browsing experience. By continuing 
          to use our site, you consent to the use of cookies in accordance with this policy.
        </p>
        <ul>
          <li>
            <strong>What Are Cookies?</strong> Cookies are small text files stored on your 
            device when you visit a website.
          </li>
          <li>
            <strong>How We Use Cookies:</strong> We use cookies for analytics, personalization, 
            and to remember your preferences.
          </li>
          <li>
            <strong>Managing Cookies:</strong> You can disable cookies through your browser 
            settings, but some parts of the site may not function properly.
          </li>
        </ul>
      </section>
    </div>
  );
}

export default Policies;

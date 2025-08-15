import { BsFacebook, BsInstagram, BsTwitter } from "react-icons/bs";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-4">
      <div className="container">
        <div className="row">
          
          {/* Company Info */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">TravelGo</h5>
            <p>Your adventure starts here! Explore the world with comfort and style.</p>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="mb-1">📍 123 Main Street, Lahore, Pakistan</p>
            <p className="mb-1">📞 +92 300 1234567</p>
            <p className="mb-0">📧 info@travelgo.com</p>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Follow Us</h5>
            <a href="https://www.facebook.com/" className="text-light me-3 fs-4"><BsFacebook /></a>
            <a href="https://www.instagram.com/" className="text-light me-3 fs-4"><BsInstagram /></a>
            <a href="https://twitter.com/" className="text-light fs-4"><BsTwitter /></a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center mt-3 border-top pt-2">
          <p className="mb-0">&copy; {new Date().getFullYear()} TravelGo. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";

const Footer = () => {
  return (
<footer className="footer">
      <div className="container py-3">
        <div className="row gy-1">

          

          {/* Column 2 */}
          <div className="col-md-4">
           
             
          </div>

          {/* Column 3 */}
          <div className="col-md-4">
            <h6 className="fw-semibold">Follow Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="footer-link">Facebook</a>
              <a href="#" className="footer-link">Twitter</a>
              <a href="#" className="footer-link">Instagram</a>
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center small text-muted">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
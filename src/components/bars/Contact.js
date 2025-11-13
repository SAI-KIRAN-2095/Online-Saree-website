import React from "react";

export default function ContactPage() {
  return (
    <div className="container py-3">
      <div className="row">
        {/* Left Column - Form */}
        <div className="col-md-7">
          <h2 className="fw-bold">Contact our team</h2>
          <p className="text-muted">
            Got any questions about the product or scaling on our platform? We’re here to help. 
            Chat to our friendly team 24/7 and get onboard in less than 5 minutes.
          </p>

          <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">First name</label>
                <input type="text" className="form-control" placeholder="First name" />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Last name</label>
                <input type="text" className="form-control" placeholder="Last name" />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" placeholder="you@company.com" />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone number</label>
              <div className="input-group">
                <span className="input-group-text">US</span>
                <input type="text" className="form-control" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="4" placeholder="Leave us a message..."></textarea>
            </div>

            {/* Services checkboxes */}
            <div className="mb-3">
              <label className="form-label">Services</label>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="web" />
                    <label className="form-check-label" htmlFor="web">Website design</label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="ux"/>
                    <label className="form-check-label" htmlFor="ux">UX design</label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="research" />
                    <label className="form-check-label" htmlFor="research">User research</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="content" />
                    <label className="form-check-label" htmlFor="content">Content creation</label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="strategy" />
                    <label className="form-check-label" htmlFor="strategy">Strategy & consulting</label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="other" />
                    <label className="form-check-label" htmlFor="other">Other</label>
                  </div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-dark w-100">Send message</button>
          </form>
        </div>

        {/* Right Column - Contact Info */}
        <div className="col-md-5 mt-5 mt-md-0 ps-md-5">
          <h5 className="fw-bold mb-3">Chat with us</h5>
          <p className="text-muted">Speak to our friendly team via live chat.</p>
          <p><i className="bi bi-chat-dots me-2"></i> <a href="/">Start a live chat</a></p>
          <p><i className="bi bi-envelope me-2"></i> <a href="/">Shoot us an email</a></p>
          <p><i className="bi bi-twitter-x me-2"></i> <a href="/">Message us on X</a></p>

          <h5 className="fw-bold mt-4 mb-3">Call us</h5>
          <p className="text-muted">Call our team Mon–Fri from 8am to 5pm.</p>
          <p><i className="bi bi-telephone me-2"></i> <a href="tel:+15550000000">+1 (555) 000-0000</a></p>

          <h5 className="fw-bold mt-4 mb-3">Visit us</h5>
          <p className="text-muted">Chat to us in person at our Melbourne HQ.</p>
          <p><i className="bi bi-geo-alt me-2"></i> <a href="/">100 Smith Street, Collingwood VIC 3066</a></p>
        </div>
      </div>
    </div>
  );
}

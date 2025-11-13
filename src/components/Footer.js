import React from 'react';
import { Container, Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import { FaPhoneAlt, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#f2f2f2', padding: '40px 0', fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>
      <Container>
        <Row>
          {/* Left Side: Logo and Contact */}
          <Col md={3} className="mb-4">
            <img
              src="http://localhost:3000/static/media/icon.d3236a4d9bc729bf0a4a.png"
              alt="Kalamandir Logo"
              style={{ width: '150px', marginBottom: '20px' }}
            />
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#d81e1e' }}>
              <FaPhoneAlt size={32} />
              <span style={{ fontWeight: '700', fontSize: '18px', marginLeft: '10px', color: '#000' }}>9852 9852 99</span>
            </div>
            <p style={{ marginBottom: '6px', color: '#555' }}>amarnath@gmail.com</p>
            <p style={{ marginBottom: '6px', color: '#555' }}>Track Your Order</p>
            <p style={{ marginBottom: '20px', color: '#555' }}>Stores</p>
            <div style={{ display: 'flex', gap: '15px', fontSize: '18px', color: '#555' }}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: 'inherit' }}>
                <FaFacebookF />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: 'inherit' }}>
                <FaInstagram />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style={{ color: 'inherit' }}>
                <FaYoutube />
              </a>
            </div>
          </Col>

          {/* Shop */}
          <Col md={2} className="mb-4">
            <h6 style={{ borderBottom: '2px solid #d81e1e', paddingBottom: '5px', fontWeight: '700' }}>Shop</h6>
            <ul className="list-unstyled mt-3">
              {['Festive', 'Wedding', 'Party', 'Video Call Shopping'].map((item) => (
                <li key={item} style={{ marginBottom: '8px', color: '#555' }}>{item}</li>
              ))}
            </ul>
          </Col>

          {/* Get to Know Us */}
          <Col md={2} className="mb-4">
            <h6 style={{ borderBottom: '2px solid #d81e1e', paddingBottom: '5px', fontWeight: '700' }}>GET TO KNOW US</h6>
            <ul className="list-unstyled mt-3">
              {['FAQ', 'Blog', 'Awards', 'Media', 'Stores', 'Virtual Tour'].map((item) => (
                <li key={item} style={{ marginBottom: '8px', color: '#555' }}>{item}</li>
              ))}
            </ul>
          </Col>

          {/* User Policy */}
          <Col md={2} className="mb-4">
            <h6 style={{ borderBottom: '2px solid #d81e1e', paddingBottom: '5px', fontWeight: '700' }}>USER POLICY</h6>
            <ul className="list-unstyled mt-3">
              {['Privacy Policy', 'Terms & Conditions', 'Disclaimer', 'Return Policy', 'Shipping Policy'].map((item) => (
                <li key={item} style={{ marginBottom: '8px', color: '#555' }}>{item}</li>
              ))}
            </ul>
          </Col>

          {/* Newsletter */}
          <Col md={3} className="mb-4">
            <h6 style={{ borderBottom: '2px solid #d81e1e', paddingBottom: '5px', fontWeight: '700' }}>Join Our Newsletter</h6>
            <p style={{ marginTop: '15px', color: '#555' }}>
              Sign up for our e-mail to get latest news.
            </p>
            <Form>
              <InputGroup className="mb-3">
                <Form.Control
                  placeholder="Your email letter"
                  aria-label="Your email letter"
                  style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                />
                <Button
                  variant="dark"
                  type="submit"
                  style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, fontWeight: '700' }}
                >
                  Subscribe
                </Button>
              </InputGroup>
            </Form>
            <h6 style={{ borderBottom: '2px solid #d81e1e', paddingBottom: '5px', fontWeight: '700', marginBottom: '15px' }}>
              We Accept
            </h6>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              {/* Example payment icons, use your own images */}
              <img src="https://i.ibb.co/4W9Xnq5/visa.png" alt="Visa" style={{ height: '30px' }} />
              <img src="https://i.ibb.co/1mDc2c4/mastercard.png" alt="MasterCard" style={{ height: '30px' }} />
              <img src="https://i.ibb.co/nCxmNGr/upi.png" alt="UPI" style={{ height: '30px' }} />
            </div>
            
            <a href='/chatbot'><h1 style={{color:"black"}}>AI CHAT_BOT</h1></a>
            <a href='https://www.google.com/maps/dir/CMRIT+OLD+BOYS+HOSTEL,+BLOCK-A,+Sri+Nivasa+Reddy+Layout,+AECS+Layout,+Marathahalli,+Bengaluru,+Karnataka/Anantapur,+Srinivas+Nagar,+Anantapur,+Andhra+Pradesh+515004/@12.906795,77.4842306,10.64z/data=!4m13!4m12!1m5!1m1!1s0x3bae137b1eba28b9:0x43ee4811847949a6!2m2!1d77.7107911!2d12.9668191!1m5!1m1!1s0x3bb14acfc5518733:0xfac2743a70833355!2m2!1d77.5948746!2d14.686463?entry=ttu&g_ep=EgoyMDI1MTEwOS4wIKXMDSoASAFQAw%3D%3D'><h1 style={{color:"black"}}>MAP</h1></a>
          </Col>
        </Row>
        <hr />
        <Row className="justify-content-center">
          <Col md="auto" className="text-center" style={{ color: '#555', fontSize: '13px' }}>
            © Copyright 2024 Kalamandir. All Rights Reserved
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

const DownloadApp = () => {
  return (
    <Container
      fluid
      className="p-5"
      style={{
        background: "linear-gradient(135deg, #f8f9fa 25%, #e9ecef 25%, #e9ecef 50%, #f8f9fa 50%, #f8f9fa 75%, #e9ecef 75%, #e9ecef 100%)",
        minHeight: "400px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <Row className="align-items-center">
        {/* Left Text and Buttons */}
        <Col md={6} className="text-start">
          <h1 className="mb-4" style={{ fontWeight: "700" }}>
            Download <br /> our new app!
          </h1>
          <Row className="align-items-center mb-4">
            <Col xs="auto">
              {/* QR Code */}
              <Image
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://www.company.name.com"
                alt="QR Code"
                style={{ width: "100px", height: "100px", border: "1px solid #000" }}
              />
            </Col>
            <Col>
              <small
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  padding: "5px 12px",
                  borderRadius: "4px",
                  fontWeight: "600"
                }}
              >
                Scan me
              </small>
            </Col>
          </Row>

          <Row className="g-3">
            <Col xs="auto">
              <Button
                variant="dark"
                className="d-flex align-items-center"
                style={{ borderRadius: "50px" }}
              >
                <span style={{ marginRight: 8 }}>Download on the</span>
                <strong>Lorem ipsum</strong>
              </Button>
            </Col>
            <Col xs="auto">
              <Button
                variant="dark"
                className="d-flex align-items-center"
                style={{ borderRadius: "50px" }}
              >
                {/* Play icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="bi bi-play-fill me-2"
                  viewBox="0 0 16 16"
                >
                  <path d="M11.596 8.697L5.658 12.517A.5.5 0 0 1 5 12.066V3.934a.5.5 0 0 1 .659-.433l5.938 3.82a.5.5 0 0 1 0 .866z" />
                </svg>
                <span>Download on the</span>
                <strong className="ms-1">Lorem ipsum</strong>
              </Button>
            </Col>
          </Row>

          <p className="mt-5 text-muted" style={{ fontSize: "14px" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ornare nisl at nisi faucibus, sed consequat dui porttitor.
          </p>

          <p className="mt-3">
            <a href="https://www.company.name.com" target="_blank" rel="noopener noreferrer">
              www.company.name.com
            </a>
          </p>
        </Col>

        {/* Right Phone Image Placeholder */}
        <Col md={6} className="text-center">
          <div
            style={{
              width: "250px",
              height: "500px",
              border: "8px solid #222",
              borderRadius: "40px",
              margin: "0 auto",
              position: "relative",
              backgroundColor: "#fff"
            }}
          >
            {/* Speaker bar */}
            <div
              style={{
                width: "60px",
                height: "6px",
                backgroundColor: "#222",
                borderRadius: "3px",
                position: "absolute",
                top: "16px",
                left: "50%",
                transform: "translateX(-50%)"
              }}
            />
            {/* Screen area can be empty or include an image */}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default DownloadApp;

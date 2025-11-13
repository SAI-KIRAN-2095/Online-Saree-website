// import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const ShippingDelivery = () => {
  return (
    <Container className="py-5">
      <h1 className="mb-4 text-center">Shipping & Delivery</h1>
      
      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow">
            <Card.Body>
              <Card.Title>Shipping Policy</Card.Title>
              <Card.Text>
                We offer worldwide shipping with multiple shipping options to suit
                your needs. Orders are processed within 1-2 business days.
              </Card.Text>
              <ul>
                <li>Standard Shipping: 5-7 business days</li>
                <li>Express Shipping: 2-3 business days (additional fees apply)</li>
                <li>Free shipping on orders over $50</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Delivery Information</Card.Title>
              <Card.Text>
                Delivery times may vary depending on your location and shipping option chosen.
                You will receive a tracking number once your order has shipped.
              </Card.Text>
              <ul>
                <li>Most delivery locations serviced daily</li>
                <li>Weekend delivery available in select areas</li>
                <li>Contact customer service for special delivery requests</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={5}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Track Your Order</Card.Title>
              <Card.Text>
                Enter your tracking number to see your shipment status.
              </Card.Text>
              <a className="nav-link " aria-disabled="true" href="/track">TRACK YOUR ORDER</a>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ShippingDelivery;

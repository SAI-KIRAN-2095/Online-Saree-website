import React from 'react';
import { Container, Row, Col, Card, ListGroup, Button, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import amar from '../Asserts/amar.jpeg';
import icon from '../Asserts/icon.png'
// Note: You would typically use a library like react-icons for the actual icons.
// For this example, we'll use placeholder text or simple text for icons.

// --- Dummy Data ---
const userData = {
  name: "Amarnath Reddy",
  email: "Amarnath002@gmail.com",
  phone: "+91 9491428699",
  lastLogin: "07 Aug 2025 14:54",
  location: "New York, NY (US)",
  // Placeholder img
};

const accountsData = [
  { name: "Active account", number: "8040 5000 8998 4525", status: "Active" },
  { name: "Blocked account", number: "7582 5890 2512 3540", status: "Blocked" },
];

const billsData = [
  { name: "Phone bill", paid: true },
  { name: "Internet bill", paid: false },
  { name: "House rent", paid: true },
  { name: "Income tax", paid: true },
];

const Sidebar = () => (
  <div style={{ minHeight: '100vh', padding: '20px 10px', backgroundColor: '#fff', boxShadow: '2px 0 5px rgba(0,0,0,0.05)' }}>
    <div className="mb-5 text-center">
      {/* Orange Logo Placeholder */}
<img src={icon} className="card-img-top" alt=""/>    </div>
    <ListGroup variant="flush">
      {['My dashboard', 'Accounts', 'Mobile', 'Payments', 'Complaints', 'Supports'].map((item, index) => (
        <ListGroup.Item 
          key={index} 
          action 
          active={item === 'My dashboard'} // Highlight 'My dashboard'
          className="d-flex align-items-center"
          style={{ border: 'none', backgroundColor: item === 'My dashboard' ? '#FFF5F5' : 'transparent', color: item === 'My dashboard' ? '#FF6F61' : '#6c757d' }}
        >
          {/* Icon Placeholder */}
          <span className="me-3">{/* [Icon] */}</span> 
          {item}
        </ListGroup.Item>
      ))}
    </ListGroup>
  </div>
);

const Header = () => (
  <div className="d-flex justify-content-between align-items-center p-3" style={{ borderBottom: '1px solid #eee' }}>
    <h4 className="mb-0 text-muted">
      My finance dashboard <small className="text-secondary ms-2">Welcome to  payment portal</small>
    </h4>
    <div className="d-flex align-items-center">
      <div className="me-2 text-end">Hello Amarnath Reddy</div>
      <img src={amar} roundedCircle style={{ width: '35px', height: '35px', borderRadius: '50px' }} alt="..." />
    </div>
  </div>
);

const FinanceDashboard = () => {
  return (
    <div className="d-flex bg-light min-vh-100" style={{ position: 'relative', overflowX: 'hidden' }}>
      
      {/* --- Abstract Background Shape (Mimics the pink/green splash) --- */}
      <div style={{
          position: 'absolute',
          bottom: '-50px',
          right: '-50px',
          width: '300px',
          height: '300px',
          background: 'linear-gradient(45deg, #FF00FF, #00FF00)',
          borderRadius: '50% 0 0 50%',
          opacity: 0.1,
          zIndex: 0,
      }}></div>

      {/* --- 1. SIDEBAR --- */}
      <Col md={2} className="p-0 z-index-1">
        <Sidebar />
      </Col>

      {/* --- 2. MAIN CONTENT AREA --- */}
      <Col md={10} className="p-0 z-index-1">
        <Header />
        <Container fluid className="p-4">
          <Row>
            
            {/* --- LEFT COLUMN (PROFILE CARD) --- */}
            <Col md={6} className="mb-4">
              <Card className="shadow-sm border-0 h-100 p-3" style={{ borderRadius: '15px' }}>
                <Card.Body className="d-flex flex-column align-items-center text-center">
                  <img src={amar} style={{ width: '200px', height: '250px', objectFit: 'cover', borderRadius: '10px' }} className="mb-3" alt="..." />
                  
                  <div className="w-100 text-start mt-3">
                    <small className="text-muted float-end">Last Login {userData.lastLogin}</small>
                    <h5 className="mb-3 border-bottom pb-2">My profile</h5>
                    
                    <p className="mb-1"><strong>{userData.name}</strong></p>
                    <p className="mb-1 text-muted">{userData.phone}</p>
                    <p className="mb-3 text-muted">{userData.email}</p>
                    
                    <Button variant="outline-warning" size="sm" className="me-2">SMS alerts activation</Button>
                    <Button variant="danger" className="mt-3">Save</Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* --- RIGHT COLUMN (ACCOUNTS & BILLS) --- */}
            <Col md={6}>
              <Row>
                {/* --- ACCOUNTS CARD --- */}
                <Col xs={12} className="mb-4">
                  <Card className="shadow-sm border-0 p-3" style={{ borderRadius: '15px' }}>
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <Card.Title>My xPay accounts</Card.Title>
                        <Button variant="light" size="sm">Edit</Button>
                      </div>
                      
                      {accountsData.map((account, index) => (
                        <div key={index} className="d-flex justify-content-between align-items-center py-2 border-bottom-0">
                          <div>
                            <p className="mb-0 fw-bold">{account.name}</p>
                            <p className="text-muted small">{account.number}</p>
                          </div>
                          <Badge 
                            style={{ 
                              background: account.status === 'Active' ? 'linear-gradient(45deg, #FF5733, #FFC300)' : 'linear-gradient(45deg, #58D68D, #2ECC71)', 
                              color: 'white', 
                              padding: '8px 12px',
                              borderRadius: '20px'
                            }}
                          >
                            {account.status === 'Active' ? 'Block Account' : 'Unblock Account'}
                          </Badge>
                        </div>
                      ))}
                    </Card.Body>
                  </Card>
                </Col>

                {/* --- BILLS CARD --- */}
                <Col xs={12} className="mb-4">
                  <Card className="shadow-sm border-0 p-3" style={{ borderRadius: '15px' }}>
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <Card.Title>My bills</Card.Title>
                        <Button variant="light" size="sm">Filter by</Button>
                      </div>
                      <ListGroup variant="flush">
                        {billsData.map((bill, index) => (
                          <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center px-0 border-bottom-0">
                            <div className="d-flex align-items-center">
                              <span style={{ height: '10px', width: '10px', borderRadius: '50%', backgroundColor: bill.paid ? '#2ECC71' : '#E74C3C', marginRight: '10px' }}></span>
                              {bill.name}
                            </div>
                            <Badge 
                              style={{ 
                                background: bill.paid ? 'linear-gradient(45deg, #2ECC71, #58D68D)' : 'linear-gradient(45deg, #E74C3C, #F1948A)', 
                                color: 'white',
                                padding: '8px 12px',
                                borderRadius: '20px'
                              }}
                            >
                              {bill.paid ? 'Bill paid' : 'Not paid'}
                            </Badge>
                          </ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card.Body>
                  </Card>
                </Col>

              </Row>
            </Col>
          </Row>
        </Container>
      </Col>
    </div>
  );
};

export default FinanceDashboard;
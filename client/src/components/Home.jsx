import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container className="home-page">
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body className="p-5">
              <div className="text-center mb-4">
                <h1 className="display-4 fw-bold text-danger">
                  ⚡ Welcome to Pokémon Trainer! ⚡
                </h1>
                <p className="lead text-muted mt-3">
                  Your ultimate Pokémon catching adventure starts here
                </p>
              </div>

              <div className="my-5">
                <h2 className="text-center mb-4 text-danger">How It Works</h2>
                
                <Row className="g-4">
                  <Col md={4}>
                    <Card className="h-100 border-danger">
                      <Card.Body className="text-center">
                        <div className="mb-3 pokemon-icon-container">
                          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="35" r="12" fill="#dc3545"/>
                            <rect x="38" y="47" width="24" height="30" rx="4" fill="#343a40"/>
                            <rect x="42" y="55" width="16" height="20" rx="2" fill="#6c757d"/>
                            <circle cx="50" cy="25" r="8" fill="#ffc107"/>
                            <circle cx="50" cy="85" r="6" fill="#dc3545"/>
                            <circle cx="50" cy="85" r="4" fill="#fff"/>
                            <circle cx="50" cy="85" r="2" fill="#dc3545"/>
                            <line x1="50" y1="83" x2="50" y2="87" stroke="#dc3545" strokeWidth="1"/>
                          </svg>
                        </div>
                        <h3 className="fw-bold">Create Trainers</h3>
                        <p className="text-muted small">
                          Start by creating your trainers in the Trainers page. 
                          Each trainer can have their own team of Pokémon!
                        </p>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={4}>
                    <Card className="h-100 border-danger">
                      <Card.Body className="text-center">
                        <div className="mb-3 pokemon-icon-container">
                          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="50" r="25" fill="none" stroke="#dc3545" strokeWidth="4"/>
                            <line x1="65" y1="65" x2="80" y2="80" stroke="#dc3545" strokeWidth="4" strokeLinecap="round"/>
                            <circle cx="50" cy="50" r="20" fill="#fff"/>
                            <circle cx="50" cy="50" r="10" fill="#dc3545"/>
                            <circle cx="50" cy="50" r="8" fill="#fff"/>
                            <circle cx="50" cy="50" r="4" fill="#dc3545"/>
                            <line x1="50" y1="48" x2="50" y2="52" stroke="#fff" strokeWidth="1"/>
                          </svg>
                        </div>
                        <h3 className="fw-bold">Browse Pokémon</h3>
                        <p className="text-muted small">
                          Explore hundreds of Pokémon in the Pokémon page. 
                          View details, stats, and abilities for each one!
                        </p>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={4}>
                    <Card className="h-100 border-danger">
                      <Card.Body className="text-center">
                        <div className="mb-3 pokemon-icon-container">
                          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="50" cy="50" r="35" fill="#fff" stroke="#343a40" strokeWidth="3"/>
                            <path d="M 15 50 L 85 50" stroke="#343a40" strokeWidth="3"/>
                            <circle cx="50" cy="50" r="20" fill="#dc3545"/>
                            <circle cx="50" cy="50" r="15" fill="#fff"/>
                            <circle cx="50" cy="50" r="8" fill="#343a40"/>
                            <circle cx="50" cy="50" r="5" fill="#fff"/>
                            <path d="M 50 42 L 50 58" stroke="#343a40" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <h3 className="fw-bold">Catch & Build Teams</h3>
                        <p className="text-muted small">
                          Catch up to 6 Pokémon per trainer. Build your dream team 
                          and manage your collection!
                        </p>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </div>

              <div className="bg-light p-4 rounded my-4">
                <h3 className="fw-bold text-danger mb-3">⚠️ Important Rules:</h3>
                <ul className="mb-0">
                  <li className="mb-2">Each trainer can have a maximum of <strong>6 Pokémon</strong> in their team</li>
                  <li className="mb-2">You must have at least one trainer created before catching Pokémon</li>
                  <li className="mb-2">Select a trainer to assign caught Pokémon to their team</li>
                  <li>You cannot delete the currently selected trainer</li>
                </ul>
              </div>

              <div className="text-center mt-5">
                <Link to="/trainers" className="btn btn-light btn-lg me-3 mb-2 home-page-btn">
                  Get Started - Create a Trainer
                </Link>
                <Link to="/pokemon/page/0" className="btn btn-light btn-lg mb-2 home-page-btn">
                  Browse Pokémon
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
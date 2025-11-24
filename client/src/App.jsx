import { Routes, Route, Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import Home from "./components/Home";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";
import TrainerManager from "./components/TrainerManager";
import "./css/App.css";

function App() {
  return (
    <div className="App">
      <Navbar bg="danger" variant="dark" expand="lg" className="mb-4 sticky-top">
        <Container fluid="lg">
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <img src="/pokeball.svg" alt="Pokeball" className="me-2" style={{ width: '24px', height: '24px' }} />
            <span>Pokémon Trainer</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" className="fw-semibold">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/pokemon/page/0" className="fw-semibold">
                Pokémon
              </Nav.Link>
              <Nav.Link as={Link} to="/trainers" className="fw-semibold">
                Trainers
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid="lg" className="px-3 px-md-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/page/:pagenum" element={<PokemonList />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
          <Route path="/trainers" element={<TrainerManager />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;

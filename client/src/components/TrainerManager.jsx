import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Alert,
  Badge,
  ListGroup,
} from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import {
  addTrainer,
  deleteTrainer,
  selectTrainer,
  selectAllTrainers,
  selectSelectedTrainerId,
} from '../redux/trainersSlice';

function TrainerManager() {
  const dispatch = useDispatch();
  const trainers = useSelector(selectAllTrainers);
  const selectedTrainerId = useSelector(selectSelectedTrainerId);
  const [newTrainerName, setNewTrainerName] = useState('');
  const [error, setError] = useState('');

  const handleAddTrainer = (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = newTrainerName.trim();

    if (!trimmedName) {
      setError('Trainer name cannot be empty!');
      return;
    }

    if (trimmedName.length < 2) {
      setError('Trainer name must be at least 2 characters long!');
      return;
    }

    // Check for duplicate names
    const nameExists = trainers.some(
      (trainer) => trainer.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (nameExists) {
      setError('A trainer with this name already exists!');
      return;
    }

    dispatch(addTrainer({ name: trimmedName }));
    setNewTrainerName('');
  };

  const handleDeleteTrainer = (trainerId) => {
    if (trainerId === selectedTrainerId) {
      alert('Cannot delete the currently selected trainer!');
      return;
    }

    const trainer = trainers.find((t) => t.id === trainerId);
    if (
      trainer &&
      trainer.team.length > 0 &&
      !window.confirm(
        `Are you sure you want to delete ${trainer.name}? This will release all ${trainer.team.length} Pokémon from their team.`
      )
    ) {
      return;
    }

    dispatch(deleteTrainer(trainerId));
  };

  const handleSelectTrainer = (trainerId) => {
    dispatch(selectTrainer(trainerId));
  };

  return (
    <Container className="py-4 trainer-manager">
      <h1 className="mb-4 text-danger">Trainer Management</h1>

      {/* Add Trainer Form */}
      <Card className="shadow mb-4" style={{ borderColor: 'rgb(220, 53, 69)', borderWidth: '2px' }}>
        <Card.Header style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
          <strong style={{ color: 'rgb(220, 53, 69)' }}>Create New Trainer</strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleAddTrainer}>
            <Row className="align-items-end">
              <Col md={8}>
                <Form.Group>
                  <Form.Label htmlFor="trainerName" style={{ color: '#000000' }}>Trainer Name</Form.Label>
                  <Form.Control
                    id="trainerName"
                    type="text"
                    placeholder="Enter trainer name..."
                    value={newTrainerName}
                    onChange={(e) => setNewTrainerName(e.target.value)}
                    maxLength={30}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Button 
                  type="submit" 
                  className="w-100"
                  style={{ 
                    backgroundColor: '#ffffff', 
                    color: '#000000', 
                    borderColor: 'rgb(220, 53, 69)',
                    borderWidth: '2px'
                  }}
                >
                  Add Trainer
                </Button>
              </Col>
            </Row>
          </Form>
          {error && (
            <Alert variant="danger" className="mt-3 mb-0">
              {error}
            </Alert>
          )}
        </Card.Body>
      </Card>

      {/* Info Alert */}
      {trainers.length === 0 && (
        <Alert variant="info">
          <Alert.Heading>No Trainers Yet!</Alert.Heading>
          <p>
            Create your first trainer to start catching Pokémon. You'll need at
            least one trainer before you can build a team.
          </p>
        </Alert>
      )}

      {/* Trainers List */}
      {trainers.length > 0 && (
        <>
          <h2 className="mb-3">Your Trainers ({trainers.length})</h2>
          <Row className="g-4">
            {trainers.map((trainer) => {
              const isSelected = trainer.id === selectedTrainerId;

              return (
                <Col key={trainer.id} lg={6}>
                  <Card
                    className={`shadow h-100 ${
                      isSelected ? 'border-danger border-3' : 'border-0'
                    }`}
                  >
                    <Card.Header
                      className={
                        isSelected ? 'bg-danger text-white' : 'bg-light'
                      }
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <strong className="fs-5">{trainer.name}</strong>
                        <div>
                          {isSelected && (
                            <Badge bg="warning" text="dark" className="me-2">
                              Selected
                            </Badge>
                          )}
                          <Badge bg="secondary">
                            {trainer.team.length}/6 Pokémon
                          </Badge>
                        </div>
                      </div>
                    </Card.Header>

                    <Card.Body>
                      {/* Team Display */}
                      {trainer.team.length === 0 ? (
                        <p className="text-muted text-center py-3">
                          No Pokémon in team yet.
                          <br />
                          <small>
                            Go to the{' '}
                            <Link to="/pokemon/page/0">Pokémon page</Link> to
                            catch some!
                          </small>
                        </p>
                      ) : (
                        <ListGroup variant="flush">
                          {trainer.team.map((pokemon) => (
                            <ListGroup.Item
                              key={pokemon.id}
                              className="d-flex align-items-center"
                            >
                              <Link
                                to={`/pokemon/${pokemon.id}`}
                                className="text-decoration-none flex-grow-1"
                              >
                                <div className="d-flex align-items-center">
                                  <img
                                    src={pokemon.sprite}
                                    alt={pokemon.name}
                                    style={{
                                      width: '50px',
                                      height: '50px',
                                      imageRendering: 'pixelated',
                                    }}
                                  />
                                  <span className="ms-3 text-capitalize text-dark">
                                    #{pokemon.id} {pokemon.name}
                                  </span>
                                </div>
                              </Link>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      )}
                    </Card.Body>

                    <Card.Footer className="bg-white">
                      <div className="d-flex gap-2">
                        {!isSelected ? (
                          <Button
                            variant="outline-danger"
                            size="sm"
                            className="flex-grow-1"
                            onClick={() => handleSelectTrainer(trainer.id)}
                          >
                            Select Trainer
                          </Button>
                        ) : (
                          <Button
                            variant="success"
                            size="sm"
                            className="flex-grow-1"
                            disabled
                          >
                            ✓ Currently Selected
                          </Button>
                        )}
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteTrainer(trainer.id)}
                          disabled={isSelected}
                          title={
                            isSelected
                              ? 'Cannot delete selected trainer'
                              : 'Delete trainer'
                          }
                        >
                          Delete
                        </Button>
                      </div>
                      {isSelected && (
                        <small className="text-muted d-block mt-2 text-center">
                          Cannot delete currently selected trainer
                        </small>
                      )}
                    </Card.Footer>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </>
      )}

      {/* Tips Section */}
      <Card className="shadow mt-4 bg-light" style={{ borderColor: 'rgb(220, 53, 69)', borderWidth: '2px' }}>
        <Card.Body>
          <h2 className="text-danger">💡 Tips:</h2>
          <ul className="mb-0">
            <li>Each trainer can have up to 6 Pokémon in their team</li>
            <li>Select a trainer to assign caught Pokémon to their team</li>
            <li>You cannot delete the currently selected trainer</li>
            <li>Click on a Pokémon to view its details</li>
          </ul>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default TrainerManager;
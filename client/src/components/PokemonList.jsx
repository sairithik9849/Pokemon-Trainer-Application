import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { useQuery } from '@apollo/client/react';
import { useSelector, useDispatch } from 'react-redux';
import { GET_POKEMON_PAGE } from '../graphql/queries';
import {
  catchPokemon,
  releasePokemon,
  selectSelectedTrainer,
} from '../redux/trainersSlice';

function PokemonList() {
  const { pagenum } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const pageNumber = parseInt(pagenum) || 0;

  const selectedTrainer = useSelector(selectSelectedTrainer);

  const { loading, error, data } = useQuery(GET_POKEMON_PAGE, {
    variables: { pagenum: pageNumber },
  });

  const isPokemonInTeam = (pokemonId) => {
    if (!selectedTrainer) return false;
    return selectedTrainer.team.some((p) => p.id === pokemonId);
  };

  const handleCatch = (pokemon) => {
    if (!selectedTrainer) {
      alert('Please create and select a trainer first!');
      navigate('/trainers');
      return;
    }

    if (selectedTrainer.team.length >= 6) {
      alert('This trainer\'s team is full! Release a Pokémon first.');
      return;
    }

    dispatch(
      catchPokemon({
        pokemon: {
          id: pokemon.id,
          name: pokemon.name,
          sprite: pokemon.sprite,
          officialArtwork: pokemon.officialArtwork,
        },
      })
    );
  };

  const handleRelease = (pokemonId) => {
    if (!selectedTrainer) return;

    dispatch(
      releasePokemon({
        pokemonId: pokemonId,
      })
    );
  };

  const getImageUrl = (pokemon) => {
    // For extra credit: Use official artwork first, fallback to sprite
    // Handle null, undefined, or empty string cases
    if (pokemon.officialArtwork && pokemon.officialArtwork.trim() !== '') {
      return pokemon.officialArtwork;
    }
    return pokemon.sprite || ''; // Fallback to sprite if official artwork not available
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="danger" />
        <p className="mt-3">Loading Pokémon...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Pokémon</Alert.Heading>
          <p>{error.message}</p>
        </Alert>
      </Container>
    );
  }

  if (!data || !data.pokemonPage || !data.pokemonPage.results) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          <Alert.Heading>404 - Page Not Found</Alert.Heading>
          <p>This page does not contain any Pokémon.</p>
          <Button variant="danger" onClick={() => navigate('/pokemon/page/0')}>
            Go to First Page
          </Button>
        </Alert>
      </Container>
    );
  }

  const { results, hasNext, hasPrevious } = data.pokemonPage;

  return (
    <Container className="py-4">
      {/* Trainer Info Banner */}
      {selectedTrainer && (
        <Alert variant="info" className="mb-4">
          <strong>Current Trainer:</strong> {selectedTrainer.name} | 
          <strong> Team Size:</strong> {selectedTrainer.team.length}/6
          {selectedTrainer.team.length === 6 && (
            <Badge bg="warning" text="dark" className="ms-2">
              Team Full!
            </Badge>
          )}
        </Alert>
      )}

      {!selectedTrainer && (
        <Alert variant="warning" className="mb-4">
          <strong>No Trainer Selected!</strong> Please{' '}
          <Link to="/trainers">create and select a trainer</Link> to catch Pokémon.
        </Alert>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-danger mb-0 fw-bold">
          Pokémon Collection - Page {pageNumber + 1}
        </h1>
        <Badge className="fs-6 px-3 py-2" style={{ backgroundColor: '#ff6b6b', color: '#ffffff' }}>
          {results.length} Pokémon
        </Badge>
      </div>

      {/* Pagination Controls - Top */}
      <div className="pagination-controls mb-4">
        <div>
          {hasPrevious && (
            <Button
              size="lg"
              onClick={() => navigate(`/pokemon/page/${pageNumber - 1}`)}
              className="px-4"
              style={{ backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }}
            >
              ← Previous Page
            </Button>
          )}
        </div>
        <div className="text-center">
          <Badge className="fs-6 px-3 py-2" style={{ backgroundColor: '#ff6b6b', color: '#ffffff' }}>
            Page {pageNumber + 1}
          </Badge>
        </div>
        <div>
          {hasNext && (
            <Button
              size="lg"
              onClick={() => navigate(`/pokemon/page/${pageNumber + 1}`)}
              className="px-4"
              style={{ backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }}
            >
              Next Page →
            </Button>
          )}
        </div>
      </div>

      {/* Pokemon Grid */}
      <Row className="g-4">
        {results.map((pokemon) => {
          const inTeam = isPokemonInTeam(pokemon.id);
          const imageUrl = getImageUrl(pokemon);

          return (
            <Col key={pokemon.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="pokemon-card shadow-sm h-100 border-0">
                <Link
                  to={`/pokemon/${pokemon.id}`}
                  className="text-decoration-none"
                >
                  <div className="pokemon-image p-3 text-center">
                    <img
                      src={imageUrl}
                      alt={pokemon.name}
                      className="img-fluid"
                      style={{ 
                        maxHeight: '150px',
                        objectFit: 'contain',
                        imageRendering: pokemon.officialArtwork ? 'auto' : 'pixelated'
                      }}
                      onError={(e) => {
                        // Additional fallback if image fails to load
                        e.target.src = pokemon.sprite;
                      }}
                    />
                  </div>
                </Link>
                
                <Card.Body className="d-flex flex-column">
                  <Link
                    to={`/pokemon/${pokemon.id}`}
                    className="text-decoration-none text-dark"
                  >
                    <Card.Title className="text-capitalize text-center mb-3">
                      #{pokemon.id} {pokemon.name}
                    </Card.Title>
                  </Link>

                  <div className="mt-auto">
                    {inTeam ? (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="w-100"
                        onClick={() => handleRelease(pokemon.id)}
                      >
                        Release
                      </Button>
                    ) : (
                      <Button
                        variant={!selectedTrainer || selectedTrainer.team.length >= 6 ? "danger" : undefined}
                        size="sm"
                        className={`w-100 ${!selectedTrainer || selectedTrainer.team.length >= 6 ? '' : 'btn-catch-enabled'}`}
                        onClick={() => handleCatch(pokemon)}
                        disabled={
                          !selectedTrainer || selectedTrainer.team.length >= 6
                        }
                        style={
                          !selectedTrainer || selectedTrainer.team.length >= 6
                            ? {}
                            : { backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }
                        }
                      >
                        Catch
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Pagination Controls - Bottom */}
      <div className="pagination-controls mt-5">
        <div>
          {hasPrevious && (
            <Button
              size="lg"
              onClick={() => navigate(`/pokemon/page/${pageNumber - 1}`)}
              className="px-4"
              style={{ backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }}
            >
              ← Previous Page
            </Button>
          )}
        </div>
        <div className="text-center">
          <Badge className="fs-6 px-3 py-2" style={{ backgroundColor: '#ff6b6b', color: '#ffffff' }}>
            Page {pageNumber + 1}
          </Badge>
        </div>
        <div>
          {hasNext && (
            <Button
              size="lg"
              onClick={() => navigate(`/pokemon/page/${pageNumber + 1}`)}
              className="px-4"
              style={{ backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }}
            >
              Next Page →
            </Button>
          )}
        </div>
      </div>
    </Container>
  );
}

export default PokemonList;
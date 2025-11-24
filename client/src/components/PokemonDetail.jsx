import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Badge,
  ProgressBar,
  ListGroup,
} from 'react-bootstrap';
import { useQuery } from '@apollo/client/react';
import { useSelector, useDispatch } from 'react-redux';
import { GET_POKEMON } from '../graphql/queries';
import {
  catchPokemon,
  releasePokemon,
  selectSelectedTrainer,
} from '../redux/trainersSlice';

function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const pokemonId = parseInt(id);

  const selectedTrainer = useSelector(selectSelectedTrainer);

  const { loading, error, data } = useQuery(GET_POKEMON, {
    variables: { id: pokemonId },
  });

  const isPokemonInTeam = () => {
    if (!selectedTrainer) return false;
    return selectedTrainer.team.some((p) => p.id === pokemonId);
  };

  const handleCatch = () => {
    if (!selectedTrainer) {
      alert('Please create and select a trainer first!');
      navigate('/trainers');
      return;
    }

    if (selectedTrainer.team.length >= 6) {
      alert("This trainer's team is full! Release a Pokémon first.");
      return;
    }

    const pokemon = data.pokemon;
    const imageUrl = pokemon.sprites?.other?.official_artwork?.front_default || 
                     pokemon.sprites?.front_default;

    dispatch(
      catchPokemon({
        pokemon: {
          id: pokemon.id,
          name: pokemon.name,
          sprite: pokemon.sprites?.front_default,
          officialArtwork: imageUrl,
        },
      })
    );
  };

  const handleRelease = () => {
    if (!selectedTrainer) return;

    dispatch(
      releasePokemon({
        pokemonId: pokemonId,
      })
    );
  };

  const getTypeColor = (type) => {
    const colors = {
      normal: 'secondary',
      fire: 'danger',
      water: 'primary',
      electric: 'warning',
      grass: 'success',
      ice: 'info',
      fighting: 'danger',
      poison: 'purple',
      ground: 'warning',
      flying: 'info',
      psychic: 'pink',
      bug: 'success',
      rock: 'secondary',
      ghost: 'dark',
      dragon: 'primary',
      dark: 'dark',
      steel: 'secondary',
      fairy: 'pink',
    };
    return colors[type] || 'secondary';
  };

  const getStatColor = (statValue) => {
    if (statValue >= 100) return 'success';
    if (statValue >= 70) return 'info';
    if (statValue >= 50) return 'warning';
    return 'danger';
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="danger" />
        <p className="mt-3">Loading Pokémon details...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Pokémon</Alert.Heading>
          <p>{error.message}</p>
          <Button variant="danger" onClick={() => navigate('/pokemon/page/0')}>
            Back to Pokémon List
          </Button>
        </Alert>
      </Container>
    );
  }

  if (!data || !data.pokemon) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          <Alert.Heading>404 - Pokémon Not Found</Alert.Heading>
          <p>The requested Pokémon does not exist.</p>
          <Button variant="danger" onClick={() => navigate('/pokemon/page/0')}>
            Back to Pokémon List
          </Button>
        </Alert>
      </Container>
    );
  }

  const pokemon = data.pokemon;
  const inTeam = isPokemonInTeam();
  // For extra credit: Use official artwork first, fallback to sprite
  // Handle null, undefined, or empty string cases
  const officialArtwork = pokemon.sprites?.other?.official_artwork?.front_default;
  const mainImage = (officialArtwork && officialArtwork.trim() !== '') 
    ? officialArtwork 
    : pokemon.sprites?.front_default || '';

  return (
    <Container className="py-4">
      {/* Back Button */}
      <Button
        variant="outline-danger"
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </Button>

      <Row>
        {/* Left Column - Image and Basic Info */}
        <Col lg={5}>
          <Card className="shadow border-0 mb-4">
            <Card.Body className="text-center">
              <h1 className="text-capitalize text-dark mb-3">
                {pokemon.name}
              </h1>
              <Badge bg="secondary" className="mb-3">
                #{pokemon.id}
              </Badge>

              <div className="pokemon-detail-image-container mb-3">
                <img
                  src={mainImage}
                  alt={pokemon.name}
                  className="img-fluid pokemon-detail-image"
                  style={{ maxHeight: '350px', position: 'relative', zIndex: 1 }}
                  onError={(e) => {
                    e.target.src = pokemon.sprites?.front_default;
                  }}
                />
              </div>

              {/* Types */}
              <div className="mb-3">
                <strong>Type:</strong>{' '}
                {pokemon.types.map((typeInfo) => (
                  <Badge
                    key={typeInfo.slot}
                    bg={getTypeColor(typeInfo.type.name)}
                    className="text-capitalize ms-1"
                  >
                    {typeInfo.type.name}
                  </Badge>
                ))}
              </div>

              {/* Catch/Release Button */}
              {inTeam ? (
                <Button
                  variant="outline-danger"
                  size="lg"
                  className="w-100"
                  onClick={handleRelease}
                >
                  Release from Team
                </Button>
              ) : (
                <Button
                  variant={!selectedTrainer || selectedTrainer?.team.length >= 6 ? "danger" : undefined}
                  size="lg"
                  className={`w-100 ${!selectedTrainer || selectedTrainer?.team.length >= 6 ? '' : 'btn-catch-enabled'}`}
                  onClick={handleCatch}
                  disabled={!selectedTrainer || selectedTrainer?.team.length >= 6}
                  style={
                    !selectedTrainer || selectedTrainer?.team.length >= 6
                      ? {}
                      : { backgroundColor: '#ffffff', color: 'rgb(220, 53, 69)', borderColor: 'rgb(220, 53, 69)' }
                  }
                >
                  {!selectedTrainer
                    ? 'Select a Trainer First'
                    : selectedTrainer.team.length >= 6
                    ? 'Team Full'
                    : 'Catch Pokémon'}
                </Button>
              )}

              {selectedTrainer && (
                <small className="text-muted d-block mt-2">
                  Trainer: {selectedTrainer.name} ({selectedTrainer.team.length}/6)
                </small>
              )}
            </Card.Body>
          </Card>

          {/* Sprites */}
          <Card className="shadow border-0">
            <Card.Header className="bg-danger text-white">
              <strong>Sprites Gallery</strong>
            </Card.Header>
            <Card.Body>
              <div className="sprite-gallery">
                {pokemon.sprites.front_default && (
                  <div className="text-center">
                    <img
                      src={pokemon.sprites.front_default}
                      alt="Front"
                      className="img-fluid"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <small className="d-block mt-2 fw-semibold">Front</small>
                  </div>
                )}
                {pokemon.sprites.back_default && (
                  <div className="text-center">
                    <img
                      src={pokemon.sprites.back_default}
                      alt="Back"
                      className="img-fluid"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <small className="d-block mt-2 fw-semibold">Back</small>
                  </div>
                )}
                {pokemon.sprites.front_shiny && (
                  <div className="text-center">
                    <img
                      src={pokemon.sprites.front_shiny}
                      alt="Shiny Front"
                      className="img-fluid"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <small className="d-block mt-2 fw-semibold">Shiny Front</small>
                  </div>
                )}
                {pokemon.sprites.back_shiny && (
                  <div className="text-center">
                    <img
                      src={pokemon.sprites.back_shiny}
                      alt="Shiny Back"
                      className="img-fluid"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <small className="d-block mt-2 fw-semibold">Shiny Back</small>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column - Detailed Info */}
        <Col lg={7}>
          {/* Physical Stats */}
          <Card className="shadow border-0 mb-4">
            <Card.Header className="bg-danger text-white">
              <strong>Physical Attributes</strong>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col xs={6}>
                  <strong>Height:</strong> {pokemon.height / 10} m
                </Col>
                <Col xs={6}>
                  <strong>Weight:</strong> {pokemon.weight / 10} kg
                </Col>
                <Col xs={12} className="mt-2">
                  <strong>Base Experience:</strong> {pokemon.base_experience}
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Stats */}
          <Card className="shadow border-0 mb-4">
            <Card.Header className="bg-danger text-white">
              <strong>Base Stats</strong>
            </Card.Header>
            <Card.Body>
              {pokemon.stats.map((statInfo) => {
                const statName = statInfo.stat.name
                  .replace('special-', 'Sp. ')
                  .replace('-', ' ')
                  .split(' ')
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ');

                return (
                  <div key={statInfo.stat.name} className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <strong>{statName}</strong>
                      <span>{statInfo.base_stat}</span>
                    </div>
                    <ProgressBar
                      now={(statInfo.base_stat / 255) * 100}
                      variant={getStatColor(statInfo.base_stat)}
                      style={{ height: '10px' }}
                    />
                  </div>
                );
              })}
            </Card.Body>
          </Card>

          {/* Abilities */}
          <Card className="shadow border-0 mb-4">
            <Card.Header className="bg-danger text-white">
              <strong>Abilities</strong>
            </Card.Header>
            <ListGroup variant="flush">
              {pokemon.abilities.map((abilityInfo) => (
                <ListGroup.Item key={abilityInfo.slot}>
                  <span className="text-capitalize">
                    {abilityInfo.ability.name.replace('-', ' ')}
                  </span>
                  {abilityInfo.is_hidden && (
                    <Badge bg="warning" text="dark" className="ms-2">
                      Hidden
                    </Badge>
                  )}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default PokemonDetail;
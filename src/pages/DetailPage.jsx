import { useParams, Link } from 'react-router-dom';
import { usePokemonDetail } from '../hooks/usePokemon';
import StatBar from '../components/StatBar';
import Loading from '../components/Loading';
import Error from '../components/Error';

function DetailPage() {
    const { id } = useParams();
    const { pokemon, loading, error, refetch } = usePokemonDetail(id);

    const formatId = (id) => {
        return `#${String(id).padStart(3, '0')}`;
    };

    const getImageUrl = () => {
        if (!pokemon) return '';
        return pokemon.sprites?.other?.['official-artwork']?.front_default
            || pokemon.sprites?.other?.dream_world?.front_default
            || pokemon.sprites?.front_default
            || '/placeholder.png';
    };

    const formatHeight = (height) => {
        // Height is in decimeters, convert to meters
        return `${(height / 10).toFixed(1)} m`;
    };

    const formatWeight = (weight) => {
        // Weight is in hectograms, convert to kg
        return `${(weight / 10).toFixed(1)} kg`;
    };

    if (loading) {
        return (
            <div className="container">
                <Loading message="Loading Pokémon details..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <Error message={error} onRetry={refetch} />
            </div>
        );
    }

    if (!pokemon) {
        return (
            <div className="container">
                <Error message="Pokémon not found" />
            </div>
        );
    }

    return (
        <div className="detail-page">
            <div className="container">
                {/* Back Button */}
                <Link to="/" className="back-button">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Back to List
                </Link>

                {/* Hero Section */}
                <div className="detail-hero">
                    <div className="detail-image-container">
                        <div className="detail-image-bg"></div>
                        <img
                            className="detail-image"
                            src={getImageUrl()}
                            alt={pokemon.name}
                        />
                    </div>

                    <div className="detail-info">
                        <span className="detail-number">{formatId(pokemon.id)}</span>
                        <h1 className="detail-name">{pokemon.name}</h1>

                        <div className="detail-types">
                            {pokemon.types.map(({ type }) => (
                                <span
                                    key={type.name}
                                    className={`type-badge type-${type.name}`}
                                >
                                    {type.name}
                                </span>
                            ))}
                        </div>

                        <div className="detail-physical">
                            <div className="physical-stat">
                                <span className="physical-stat-label">Height</span>
                                <span className="physical-stat-value">{formatHeight(pokemon.height)}</span>
                            </div>
                            <div className="physical-stat">
                                <span className="physical-stat-label">Weight</span>
                                <span className="physical-stat-value">{formatWeight(pokemon.weight)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <section className="stats-section">
                    <h2 className="stats-title">Base Stats</h2>
                    <div className="stats-grid">
                        {pokemon.stats.map((stat) => (
                            <StatBar key={stat.stat.name} stat={stat} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default DetailPage;

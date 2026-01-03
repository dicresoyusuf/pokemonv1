import { useState, useMemo } from 'react';
import { usePokemonList, useAllPokemon } from '../hooks/usePokemon';
import SearchBar from '../components/SearchBar';
import PokemonCard from '../components/PokemonCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import Error from '../components/Error';

function HomePage() {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const { pokemon, loading, error, totalPages, refetch } = usePokemonList(currentPage);
    const { allPokemon, loading: searchLoading } = useAllPokemon();

    // Filter Pokemon based on search term
    const filteredPokemon = useMemo(() => {
        if (!searchTerm.trim()) {
            return pokemon;
        }

        const searchLower = searchTerm.toLowerCase().trim();
        return allPokemon.filter(p =>
            p.name.toLowerCase().includes(searchLower)
        );
    }, [searchTerm, pokemon, allPokemon]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSearch = (value) => {
        setSearchTerm(value);
        if (value) {
            setCurrentPage(1);
        }
    };

    const isSearching = searchTerm.trim().length > 0;

    return (
        <div className="container">
            {/* Hero Section */}
            <section className="hero">
                <h1 className="hero-title">
                    Explore the <span>Pokémon</span> World
                </h1>
                <p className="hero-subtitle">
                    Discover all your favorite Pokémon, their abilities, stats, and more in this comprehensive Pokédex explorer.
                </p>
                <SearchBar value={searchTerm} onChange={handleSearch} />
            </section>

            {/* Pokemon Grid */}
            {loading && !isSearching ? (
                <Loading message="Catching Pokémon..." />
            ) : error ? (
                <Error message={error} onRetry={refetch} />
            ) : filteredPokemon.length === 0 ? (
                <div className="no-results">
                    <div className="no-results-icon">🔍</div>
                    <h3>No Pokémon Found</h3>
                    <p>Try a different search term</p>
                </div>
            ) : (
                <>
                    <div className="pokemon-grid">
                        {filteredPokemon.map((poke) => (
                            <PokemonCard key={poke.id} pokemon={poke} />
                        ))}
                    </div>

                    {/* Only show pagination when not searching */}
                    {!isSearching && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
        </div>
    );
}

export default HomePage;

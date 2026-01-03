import { useState, useEffect, useCallback } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';
const POKEMON_PER_PAGE = 20;

export function usePokemonList(page = 1) {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalCount, setTotalCount] = useState(0);

    const fetchPokemon = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const offset = (page - 1) * POKEMON_PER_PAGE;
            const response = await fetch(
                `${API_BASE}/pokemon?limit=${POKEMON_PER_PAGE}&offset=${offset}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch Pokémon list');
            }

            const data = await response.json();
            setTotalCount(data.count);

            // Fetch detailed info for each Pokemon
            const detailedPokemon = await Promise.all(
                data.results.map(async (poke) => {
                    const res = await fetch(poke.url);
                    if (!res.ok) throw new Error(`Failed to fetch ${poke.name}`);
                    return res.json();
                })
            );

            setPokemon(detailedPokemon);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        fetchPokemon();
    }, [fetchPokemon]);

    const totalPages = Math.ceil(totalCount / POKEMON_PER_PAGE);

    return { pokemon, loading, error, totalPages, refetch: fetchPokemon };
}

export function usePokemonDetail(id) {
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPokemon = useCallback(async () => {
        if (!id) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}/pokemon/${id}`);

            if (!response.ok) {
                throw new Error('Failed to fetch Pokémon details');
            }

            const data = await response.json();
            setPokemon(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchPokemon();
    }, [fetchPokemon]);

    return { pokemon, loading, error, refetch: fetchPokemon };
}

export function useAllPokemon() {
    const [allPokemon, setAllPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                // Fetch first 150 Pokemon names for search functionality
                const response = await fetch(`${API_BASE}/pokemon?limit=150`);
                if (!response.ok) throw new Error('Failed to fetch Pokémon');
                const data = await response.json();

                // Get detailed data for all Pokemon
                const detailed = await Promise.all(
                    data.results.map(async (poke, index) => {
                        const res = await fetch(poke.url);
                        return res.json();
                    })
                );

                setAllPokemon(detailed);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, []);

    return { allPokemon, loading, error };
}

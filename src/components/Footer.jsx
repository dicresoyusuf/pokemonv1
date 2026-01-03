function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p>
                    Built with ❤️ using React & <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer">PokéAPI</a>
                </p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} PokéDex Explorer
                </p>
            </div>
        </footer>
    );
}

export default Footer;

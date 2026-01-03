import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo">
                    <svg className="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path d="M2 50 H40" stroke="currentColor" strokeWidth="4" />
                        <path d="M60 50 H98" stroke="currentColor" strokeWidth="4" />
                        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="4" fill="none" />
                        <circle cx="50" cy="50" r="8" fill="currentColor" />
                    </svg>
                    PokéDex
                </Link>
            </div>
        </header>
    );
}

export default Header;

import { useEffect, useState } from "react";
import "./navbar.css";

type IconProps = {
    className?: string;
};

function HomeIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h14V9.5" />
            <path d="M9.5 21v-6h5v6" />
        </svg>
    );
}

function BriefcaseIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <path d="M3 12h18" />
        </svg>
    );
}

function CvIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h8" />
            <path d="M8 17h8" />
            <path d="M8 9h2" />
        </svg>
    );
}

function VacanciesIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </svg>
    );
}

function ProfileIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
    );
}

function SearchIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </svg>
    );
}

function LogoIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v10" />
            <path d="M7 12h10" />
        </svg>
    );
}

const navItems = [
    { href: "/", label: "Inicio", Icon: HomeIcon },
    { href: "/experiencias", label: "Mis experiencias", Icon: BriefcaseIcon },
    { href: "/evaluar-cv", label: "Evaluar mi CV", Icon: CvIcon },
    { href: "/vacantes", label: "Revisar vacantes", Icon: VacanciesIcon },
    { href: "/perfil", label: "Perfil", Icon: ProfileIcon },
];

function NavBar() {
    const [darkMode, setDarkMode] = useState<boolean>(() => {
        const saved = localStorage.getItem("theme");
        if (saved) return saved === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <header className="navbar">
            <a href="/" className="navbar-brand" aria-label="DTAqui - Ir a la página principal" title="Inicio">
                <LogoIcon className="navbar-icon" />
            </a>

            <form className="navbar-search" role="search" onSubmit={(e) => e.preventDefault()}>
                <SearchIcon className="search-icon" />
                <input
                    type="search"
                    name="q"
                    placeholder="Buscar..."
                    aria-label="Buscar"
                />
            </form>

            <nav className="pages-menu" aria-label="Navegación principal">
                {navItems.map(({ href, label, Icon }) => (
                    <a
                        key={href}
                        href={href}
                        className="pages-menu-item"
                        aria-label={label}
                        title={label}
                    >
                        <Icon className="navbar-icon" />
                        <span className="sr-only">{label}</span>
                    </a>
                ))}
            </nav>

            <label className="theme-toggle" htmlFor="theme-switch">
                <span className="theme-toggle-label">{darkMode ? "Oscuro" : "Claro"}</span>
                <input
                    id="theme-switch"
                    type="checkbox"
                    role="switch"
                    aria-checked={darkMode}
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                />
                <span className="theme-toggle-slider" aria-hidden="true"></span>
            </label>
        </header>
    );
}

export default NavBar;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const Navbar = ({ isDarkMode, toggleTheme }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Certifications', to: 'certifications' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-primary/20 shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="text-2xl font-black uppercase tracking-widest text-gradient cursor-pointer">
                    <Link to="home" smooth={true} duration={500}>RS</Link>
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            offset={-70}
                            className="text-textMain hover:text-primary transition-colors cursor-pointer text-sm font-medium uppercase tracking-wider"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button onClick={toggleTheme} className="p-2 ml-4 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                        {isDarkMode ? 'Light' : 'Dark'} Mode
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

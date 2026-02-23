import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="py-10 border-t border-primary/10 bg-black/5 dark:bg-black/20">
            <div className="container mx-auto px-6 flex flex-col items-center">
                <div className="flex gap-6 mb-8 text-2xl">
                    <a href="https://www.linkedin.com/in/roopan-siva-v-s/" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-primary transition-colors animate-float">
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/roopansiva" target="_blank" rel="noopener noreferrer" className="text-textMuted hover:text-textMain transition-colors animate-float-slow">
                        <FaGithub />
                    </a>
                    <a href="mailto:contact@roopansiva.com" className="text-textMuted hover:text-accent transition-colors animate-float-fast">
                        <FaEnvelope />
                    </a>
                </div>
                <p className="text-textMuted font-medium tracking-wide">
                    © {new Date().getFullYear()} Roopan Siva. All rights reserved.
                </p>
                <div className="mt-2 text-xs text-textMuted/50 tracking-widest uppercase">
                    Designed with React & Tailwind
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden bg-mesh">
            {/* Subtle floating background elements */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-12 h-12 rounded-full border border-primary/30"
                animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-20 h-20 rounded-lg border border-secondary/20 rotate-45"
                animate={{ y: [0, 40, 0], rotate: [45, 90, 45], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
            />

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-primary font-medium tracking-widest uppercase mb-4 text-sm md:text-base">
                        Welcome to my portfolio
                    </h2>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter uppercase relative">
                        Hi, I'm <br className="hidden md:block" />
                        <span className="text-gradient">Roopan Siva</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-textMuted max-w-2xl mx-auto mb-10"
                >
                    Software Engineer | Full Stack Developer | React Enthusiast
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-6"
                >
                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        offset={-70}
                        className="glass-card px-8 py-3 rounded-full text-textMain font-medium hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer shadow-lg hover:shadow-primary/50 relative overflow-hidden group"
                    >
                        <span className="relative z-10">View Projects</span>
                        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0"></div>
                    </Link>
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-70}
                        className="border border-primary/50 px-8 py-3 rounded-full text-textMain font-medium hover:bg-primary/10 transition-all duration-300 cursor-pointer shadow-lg"
                    >
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

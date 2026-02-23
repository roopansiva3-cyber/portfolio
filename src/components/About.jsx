import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden"
                    >
                        {/* Decorative blob */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/10 rounded-full blur-[60px] pointer-events-none"></div>

                        <p className="text-lg md:text-xl text-textMuted leading-relaxed mb-6 relative z-10">
                            I am a passionate <strong className="text-textMain font-semibold">Software Engineer</strong> dedicated to building high-performance, modern web applications. With a strong foundation in full-stack development, I thrive on turning complex problems into elegant, user-centric solutions.
                        </p>
                        <p className="text-lg md:text-xl text-textMuted leading-relaxed relative z-10">
                            My approach combines clean architecture with cutting-edge technologies like React to construct scalable systems that deliver a flawless user experience. I'm constantly learning and pushing the boundaries of what's possible on the web.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';

import { FaBuilding, FaGlobe, FaDatabase } from 'react-icons/fa';

const certificationsList = [
    {
        name: "Advanced Software Engineering Job Simulation",
        issuer: "Walmart",
        date: "Recent",
        icon: <FaBuilding className="text-3xl text-primary" />
    },
    {
        name: "Web Development",
        issuer: "Zapster",
        date: "Recent",
        icon: <FaGlobe className="text-3xl text-primary" />
    },
    {
        name: "Acquiring Data",
        issuer: "Nasscom",
        date: "Recent",
        icon: <FaDatabase className="text-3xl text-primary" />
    }
];

const Certifications = () => {
    return (
        <section id="certifications" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Licenses & <span className="text-primary">Certifications</span></h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {certificationsList.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 dark:bg-black/20 border border-primary/10 rounded-xl p-8 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 hover:-translate-y-2 group flex flex-col items-center text-center"
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                                {cert.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-textMain">{cert.name}</h3>
                            <p className="text-secondary font-semibold mb-2">{cert.issuer}</p>
                            <p className="text-textMuted text-sm mt-auto">{cert.date}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;

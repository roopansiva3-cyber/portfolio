import React from 'react';
import { motion } from 'framer-motion';

const projectList = [
    {
        title: "Smart IOT Water Quality Monitoring",
        description: "A mini project utilizing IoT sensors to monitor and transmit real-time water quality metrics.",
        tech: ["C", "IoT", "Sensors", "Hardware"],
        link: "#",
        image: "/water_iot_project.png"
    },
    {
        title: "Portfolio Website",
        description: "A modern, responsive personal portfolio to showcase projects and skills.",
        tech: ["React", "Tailwind CSS", "Framer Motion"],
        link: "#",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop" // Placeholder image for portfolio
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-black/5 dark:bg-black/20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projectList.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 group flex flex-col"
                        >
                            <div className="h-48 w-full overflow-hidden relative">
                                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10 mix-blend-overlay"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-2xl font-bold mb-3 text-textMain group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-textMuted mb-6 text-lg flex-1">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <a href={project.link} className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors duration-300 mt-auto">
                                    View Repository
                                    <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

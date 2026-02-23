import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaDatabase, FaTools, FaCode } from 'react-icons/fa';

const skillCategories = [
    {
        title: "Frontend",
        icon: <FaLaptopCode className="text-3xl text-primary mb-4" />,
        skills: [{ name: "React", level: 95 }, { name: "Tailwind CSS", level: 90 }, { name: "JavaScript / ES6+", level: 90 }, { name: "HTML/CSS", level: 95 }]
    },
    {
        title: "Backend & Databases",
        icon: <FaDatabase className="text-3xl text-primary mb-4" />,
        skills: [{ name: "Node.js", level: 85 }, { name: "MySQL", level: 80 }, { name: "SQL", level: 75 }, { name: "Express", level: 80 }]
    },
    {
        title: "Tools & Workflow",
        icon: <FaTools className="text-3xl text-primary mb-4" />,
        skills: [{ name: "Git / GitHub", level: 90 }, { name: "Excel", level: 85 }, { name: "Webpack / Vite", level: 85 }, { name: "Agile / Scrum", level: 80 }]
    },
    {
        title: "Languages",
        icon: <FaCode className="text-3xl text-primary mb-4" />,
        skills: [{ name: "Java", level: 85 }, { name: "C", level: 80 }, { name: "JavaScript", level: 95 }, { name: "Python", level: 75 }]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-black/5 dark:bg-black/20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Core <span className="text-primary">Skills</span></h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center sm:items-start"
                        >
                            {category.icon}
                            <h3 className="text-2xl font-semibold mb-6 text-primary">{category.title}</h3>
                            <div className="space-y-6">
                                {category.skills.map((skill, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium text-textMain">{skill.name}</span>
                                            <span className="text-textMuted text-sm">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.5 + (i * 0.1), ease: "easeOut" }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

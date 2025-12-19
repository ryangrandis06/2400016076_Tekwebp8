import React, { useState } from 'react';
import projectImg from '../assets/Frame 4 (1).png'; 

const Projects = () => {
    const dataProyek = [
        {
            id: 1,
            category: "UI/UX Design",
            title: "Creative Portfolio Platform",
            desc: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.",
            team: ["Budi Santoso", "Budi Santoso", "Budi Santoso"],
            image: projectImg
        },
        {
            id: 2,
            category: "Web Development",
            title: "Creative Portfolio Platform",
            desc: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.",
            team: ["Budi Santoso", "Budi Santoso", "Budi Santoso"],
            image: projectImg
        },
        {
            id: 3,
            category: "Mobile Development",
            title: "Creative Portfolio Platform",
            desc: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas.",
            team: ["Budi Santoso", "Budi Santoso", "Budi Santoso"],
            image: projectImg
        },
    ];

    const [index, setIndex] = useState(0);
    const item = dataProyek[index];


    
    const [currentIndex, setCurrentIndex] = useState(0);

    
    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === dataProyek.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? dataProyek.length - 1 : prevIndex - 1
        );
    };

    const currentProject = dataProyek[currentIndex];

    return (
        
        <div className="py-16 flex flex-col items-center">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">Showcase <span className="text-blue-600">Student Projects</span></h2>
                <p className="text-gray-500 mt-2">Karya-karya inovatif yang dihasilkan oleh mahasiswa.</p>
            </div>

            <div className="relative w-full max-w-5xl flex items-center gap-4 px-4">
                
                <button
                    onClick={prevSlide}
                    className="p-3 rounded-full bg-white shadow-lg hover:bg-gray-100 transition z-10 border border-gray-100"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                
                <div className="flex-1 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-50 flex flex-col md:flex-row p-8 gap-8 transition-all duration-500">
                    <div className="md:w-1/2">
                        <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase">
                            {currentProject.category}
                        </span>
                        <h3 className="text-3xl font-bold mt-4 text-gray-900">{currentProject.title}</h3>
                        <p className="text-gray-600 mt-4 leading-relaxed">{currentProject.desc}</p>

                        <div className="mt-8">
                            <p className="text-sm font-semibold text-gray-400 uppercase mb-3">Tim Pembuat :</p>
                            <div className="space-y-3">
                                {currentProject.team.map((name, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-800">{name}</p>
                                            <p className="text-xs text-gray-500">Frontend Developer</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Live Demo
                        </button>
                    </div>

                    <div className="md:w-1/2 h-64 md:h-auto rounded-3xl overflow-hidden shadow-inner">
                        <img
                            src={currentProject.image}
                            alt={currentProject.title}
                            className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                        />
                    </div>
                </div>

                
                <button
                    onClick={nextSlide}
                    className="p-3 rounded-full bg-white shadow-lg hover:bg-gray-100 transition z-10 border border-gray-100"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            <div className="flex gap-2 mt-8">
                {dataProyek.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Projects;
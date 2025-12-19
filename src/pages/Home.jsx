import React from 'react';
import logo from '../assets/Hero.png';

const Home = () => {
    // Data untuk bagian Empat Pilar (Modular)
    const pilarData = [
        {
            id: 1,
            title: "Ideation",
            desc: "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop ideation yang terarah.",
            color: "bg-yellow-100",
            icon: "💡"
        },
        {
            id: 2,
            title: "Creation",
            desc: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.",
            color: "bg-green-100",
            icon: "🛠️"
        },
        {
            id: 3,
            title: "Collaboration",
            desc: "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
            color: "bg-blue-100",
            icon: "👥"
        },
        {
            id: 4,
            title: "Guidance & Support",
            desc: "Mendapat bimbingan dari mentor berpengalaman dan akses ke berbagai resources pembelajaran.",
            color: "bg-pink-100",
            icon: "🎓"
        }
    ];

    return (
        <div className="flex flex-col">
            {/* HERO SECTION */}
            <section className="pt-24 md:pt-32 pb-16 md:pb-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50 z-0"></div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        {/* Left Content */}
                        <div className="lg:w-1/2">
                            <span className="inline-block bg-linear-to-r from-blue-100 to-purple-100 text-blue-700 font-semibold px-4 py-2 rounded-full mb-4">
                                RUANG EKSPRESI : Wadah
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Kreatif & Kompetitif
                                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                                    Mahasiswa
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                                Tempat berkembangnya ide-ide brilian, kolaborasi tanpa batas, dan dukungan penuh untuk mencapai potensi terbaikmu.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button className="bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg flex items-center">
                                    Get Started
                                </button>
                            </div>
                        </div>

                        {/* Right Content - Hero Image */}
                        <div className="lg:w-1/2">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img src={logo} alt="Hero" className="w-full h-64 md:h-96 object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION (Empat Pilar) */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Empat Pilar <span className="text-blue-600">Ruang Ekspresi</span>
                        </h2>
                        <p className="text-gray-600">
                            Komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pilarData.map((pilar) => (
                            <div 
                                key={pilar.id} 
                                className={`${pilar.color} p-8 rounded-3xl transition-transform duration-300 hover:-translate-y-2 shadow-sm`}
                            >
                                <div className="text-4xl mb-4">{pilar.icon}</div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">{pilar.title}</h3>
                                <p className="text-gray-700 text-sm leading-relaxed">
                                    {pilar.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
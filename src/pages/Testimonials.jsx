import React from 'react';
import projectImg from '../assets/Frame 138.png';

const Testimonials = () => {
    // Data testimonial sesuai desain Ruang Ekspresi
    const dataTesti = [
        {
            id: 1,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg // Ganti dengan path foto jika ada
        },
        {
            id: 2,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg
        },
        {
            id: 3,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg
        },
        {
            id: 4,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg
        },
        {
            id: 5,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg
        },
        {
            id: 6,
            nama: "Budi Santoso",
            prodi: "Mahasiswa Sistem Informasi",
            pesan: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
            avatar: projectImg
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Kata <span className="text-blue-600">Mereka</span>
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Dengarkan pengalaman dari mahasiswa yang telah bergabung dengan Ruang Ekspresi
                    </p>
                </div>

                {/* Grid Testimonial */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dataTesti.map((testi) => (
                        <div 
                            key={testi.id} 
                            className="p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                    <img src={testi.avatar} alt={testi.nama} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testi.nama}</h4>
                                    <p className="text-xs text-blue-600 font-medium">{testi.prodi}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed italic">
                                "{testi.pesan}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
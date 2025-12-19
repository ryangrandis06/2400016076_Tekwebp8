import React, { useState } from 'react';

const Contact = () => {
    const [pesan, setPesan] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Pesan terkirim: ${pesan}`);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Hubungi <span className="text-blue-600">Kami</span>
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                        <input 
                            type="text" 
                            placeholder="Masukkan nama Anda" 
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                        <textarea
                            rows="4"
                            value={pesan}
                            onChange={(e) => setPesan(e.target.value)}
                            placeholder="Tulis pesan di sini..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Kirim Pesan
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
import React, { useRef, useState } from 'react';
import { NavigationHeader } from '../components/NavigationHeader';
import { Camera, Image as ImageIcon } from 'lucide-react';

export const Photos: React.FC = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [photos, setPhotos] = useState<string[]>([
        "https://picsum.photos/400/400?random=10",
        "https://picsum.photos/400/400?random=11",
        "https://picsum.photos/400/400?random=12",
    ]);
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

    const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if(ev.target?.result) {
                    setPhotos([ev.target.result as string, ...photos]);
                }
            }
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <NavigationHeader title="写真" />

            <div className="p-6 grid grid-cols-2 gap-6">
                 {/* Big Camera Button */}
                 <div className="col-span-2">
                    <input 
                        type="file" 
                        accept="image/*" 
                        capture="environment"
                        className="hidden"
                        ref={inputRef}
                        onChange={handleCapture}
                    />
                    <button 
                        onClick={() => inputRef.current?.click()}
                        className="w-full bg-pink-100 border-4 border-pink-300 text-pink-900 rounded-3xl p-8 flex flex-col items-center shadow-sm active:bg-pink-200"
                    >
                        <Camera size={64} className="mb-4" />
                        <span className="text-3xl font-bold">写真を撮る</span>
                    </button>
                 </div>

                 {/* Photo Grid */}
                 {photos.map((src, idx) => (
                     <button key={idx} onClick={() => setSelectedPhoto(src)} className="aspect-square rounded-2xl overflow-hidden border-2 border-gray-200">
                         <img src={src} alt="photo" className="w-full h-full object-cover" />
                     </button>
                 ))}
            </div>

            {/* Modal */}
            {selectedPhoto && (
                <div className="fixed inset-0 bg-black z-50 flex items-center justify-center" onClick={() => setSelectedPhoto(null)}>
                    <img src={selectedPhoto} alt="Full" className="max-w-full max-h-full" />
                    <button className="absolute top-8 right-8 text-white bg-gray-800/50 p-4 rounded-full text-xl">
                        閉じる
                    </button>
                </div>
            )}
        </div>
    );
};

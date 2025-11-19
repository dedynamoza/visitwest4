import React, { useRef, useState, useEffect } from 'react';
import { Button } from './ui/Button';

interface CameraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCapture: (dataUrl: string, location?: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose, onCapture }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string>('');
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

    const startCamera = async () => {
        try {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            const newStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: facingMode } 
            });
            setStream(newStream);
            if (videoRef.current) {
                videoRef.current.srcObject = newStream;
            }
            setError('');
        } catch (err) {
            console.error(err);
            setError('Camera access denied or unavailable.');
        }
    };

    useEffect(() => {
        if (isOpen) startCamera();
        return () => {
            if (stream) stream.getTracks().forEach(track => track.stop());
        };
    }, [isOpen, facingMode]);

    const handleCapture = async () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            
            // Set canvas dimensions to match video
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(video, 0, 0);
                
                // Add timestamp overlay
                const timestamp = new Date().toLocaleString();
                ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                ctx.fillRect(0, canvas.height - 60, canvas.width, 60);
                
                ctx.fillStyle = 'white';
                ctx.font = '16px Arial';
                ctx.fillText(timestamp, 20, canvas.height - 25);

                // Try to get geo
                try {
                    navigator.geolocation.getCurrentPosition((pos) => {
                        const loc = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
                        ctx.fillText(loc, 20, canvas.height - 45);
                        onCapture(canvas.toDataURL('image/jpeg', 0.8), loc);
                        onClose();
                    }, () => {
                        // Fallback without geo
                         onCapture(canvas.toDataURL('image/jpeg', 0.8));
                         onClose();
                    }, { timeout: 3000 });
                } catch (e) {
                    onCapture(canvas.toDataURL('image/jpeg', 0.8));
                    onClose();
                }
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex flex-col items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
                {error ? (
                    <div className="p-10 text-center text-white">
                        <p className="mb-4 text-red-400">{error}</p>
                        <Button onClick={onClose} variant="secondary">Close</Button>
                    </div>
                ) : (
                    <>
                        <video 
                            ref={videoRef} 
                            autoPlay 
                            playsInline 
                            className="w-full h-[60vh] object-cover"
                        />
                        <canvas ref={canvasRef} className="hidden" />
                        
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent flex items-center justify-between">
                            <button 
                                onClick={onClose}
                                className="text-white p-2 rounded-full hover:bg-white/20 transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                            
                            <button 
                                onClick={handleCapture}
                                className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center bg-white/20 hover:bg-white/40 transition-all active:scale-95"
                            >
                                <div className="w-12 h-12 bg-white rounded-full"></div>
                            </button>

                            <button 
                                onClick={() => setFacingMode(prev => prev === 'user' ? 'environment' : 'user')}
                                className="text-white p-2 rounded-full hover:bg-white/20 transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
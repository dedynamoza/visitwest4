import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CameraModal } from '../CameraModal';
import { ReportData, CustomerExperience, Ratings } from '../../types';
import { generateSummary } from '../../utils/summaryGenerator';

interface Props {
    data: ReportData;
    updateData: (updates: Partial<ReportData>) => void;
}

export const StepThreeExperience: React.FC<Props> = ({ data, updateData }) => {
    const [cameraOpen, setCameraOpen] = useState(false);
    const [activeExpId, setActiveExpId] = useState<string | null>(null);

    const updateExperience = (id: string, updates: Partial<CustomerExperience>) => {
        const newExps = data.experiences.map(exp => {
            if (exp.id === id) {
                const updated = { ...exp, ...updates };
                // Re-calculate summary if ratings changed
                if (updates.ratings) {
                    updated.summary = generateSummary(updated.ratings);
                }
                return updated;
            }
            return exp;
        });
        updateData({ experiences: newExps });
    };

    const addExperience = () => {
        const newExp: CustomerExperience = {
            id: crypto.randomUUID(),
            billingAccount: '',
            name: '',
            ratings: { speed: 0, stability: 0, support: 0, price: 0, overall: 0 },
            summary: 'Please provide ratings...',
            images: []
        };
        updateData({ experiences: [...data.experiences, newExp] });
    };

    const removeExperience = (id: string) => {
        updateData({ experiences: data.experiences.filter(e => e.id !== id) });
    };

    const handleImageCapture = (src: string, location?: string) => {
        if (activeExpId) {
            const exp = data.experiences.find(e => e.id === activeExpId);
            if (exp) {
                const newImg = {
                    id: crypto.randomUUID(),
                    src,
                    timestamp: new Date().toLocaleTimeString(),
                    location
                };
                updateExperience(activeExpId, { images: [...exp.images, newImg] });
            }
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, expId: string) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                if (evt.target?.result) {
                    activeExpId !== expId && setActiveExpId(expId); // Ensure active ID is set specifically for this flow
                     const newImg = {
                        id: crypto.randomUUID(),
                        src: evt.target.result as string,
                        timestamp: new Date().toLocaleTimeString()
                    };
                    // Need to find exp freshly here as setState might not be instant if we used state
                    const currentExp = data.experiences.find(x => x.id === expId);
                    if(currentExp) {
                         const updatedImages = [...currentExp.images, newImg];
                         // Cannot reuse updateExperience easily inside callback due to closure staleness if not careful,
                         // but here we are mapping over 'data' prop which updates on render.
                         // Better to duplicate logic slightly for safety:
                         const newExps = data.experiences.map(x => x.id === expId ? { ...x, images: updatedImages } : x);
                         updateData({ experiences: newExps });
                    }
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {data.experiences.map((exp, index) => (
                <Card key={exp.id} className="border-t-4 border-t-brand-500 relative" 
                    title={`Customer #${index + 1}`}
                    action={
                        data.experiences.length > 1 && (
                            <Button variant="danger" onClick={() => removeExperience(exp.id)} className="text-sm py-1 px-2">
                                Remove
                            </Button>
                        )
                    }
                >
                    {/* Identity */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Billing Account</label>
                            <input 
                                type="text" 
                                value={exp.billingAccount}
                                onChange={(e) => updateExperience(exp.id, { billingAccount: e.target.value })}
                                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                                placeholder="ID Customer"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                            <input 
                                type="text" 
                                value={exp.name}
                                onChange={(e) => updateExperience(exp.id, { name: e.target.value })}
                                className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                                placeholder="Full Name"
                            />
                        </div>
                    </div>

                    {/* Ratings */}
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Service Quality Ratings</h4>
                        <div className="space-y-4">
                            {Object.entries(exp.ratings).map(([key, val]) => (
                                <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between">
                                    <span className="text-gray-700 font-medium capitalize mb-2 sm:mb-0 w-1/3">
                                        {key === 'overall' ? 'Overall Satisfaction' : key}
                                    </span>
                                    <div className="flex space-x-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => updateExperience(exp.id, { ratings: { ...exp.ratings, [key]: star } })}
                                                className={`w-8 h-8 sm:w-10 sm:h-10 transition-all duration-200 transform hover:scale-110 ${val >= star ? 'text-yellow-400 drop-shadow-sm' : 'text-gray-200 hover:text-yellow-200'}`}
                                            >
                                                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Generated Summary</label>
                        <div 
                            className="bg-blue-50 border border-blue-100 p-4 rounded-lg text-gray-700 text-sm leading-relaxed min-h-[80px]"
                            dangerouslySetInnerHTML={{ __html: exp.summary }}
                        />
                    </div>

                    {/* Images */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Visitation Evidence</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {exp.images.map((img) => (
                                <div key={img.id} className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-sm border border-gray-200">
                                    <img src={img.src} className="w-full h-full object-cover" alt="Evidence" />
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
                                        <button 
                                            onClick={() => {
                                                const newImages = exp.images.filter(i => i.id !== img.id);
                                                updateExperience(exp.id, { images: newImages });
                                            }}
                                            className="opacity-0 group-hover:opacity-100 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all transform scale-75 group-hover:scale-100"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                            
                            {/* Add Buttons */}
                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={() => {
                                        setActiveExpId(exp.id);
                                        setCameraOpen(true);
                                    }}
                                    className="flex-1 bg-gray-50 hover:bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-300 transition-all"
                                >
                                    <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    <span className="text-xs font-medium">Camera</span>
                                </button>
                                <label className="flex-1 cursor-pointer bg-gray-50 hover:bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-300 transition-all">
                                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, exp.id)} />
                                    <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                    <span className="text-xs font-medium">Upload</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </Card>
            ))}

            <div className="text-center pt-4">
                <Button onClick={addExperience} variant="secondary" className="w-full sm:w-auto" icon={<span className="text-lg">+</span>}>
                    Add Another Customer
                </Button>
            </div>

            <CameraModal 
                isOpen={cameraOpen} 
                onClose={() => setCameraOpen(false)} 
                onCapture={handleImageCapture} 
            />
        </div>
    );
};
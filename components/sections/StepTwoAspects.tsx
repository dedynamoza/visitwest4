import React from 'react';
import { Card } from '../ui/Card';
import { AspectStatus, ReportData } from '../../types';

interface Props {
    data: ReportData;
    updateData: (updates: Partial<ReportData>) => void;
}

export const StepTwoAspects: React.FC<Props> = ({ data, updateData }) => {
    const handleAspectChange = (id: string, field: string, value: any) => {
        const newAspects = data.aspects.map(a => {
            if (a.id === id) {
                return { ...a, [field]: value };
            }
            return a;
        });
        updateData({ aspects: newAspects });
    };

    return (
        <div className="space-y-6 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start">
                <span className="text-2xl mr-3">🏢</span>
                <div>
                    <h4 className="font-semibold text-blue-900">Branch Audit</h4>
                    <p className="text-sm text-blue-800">Please evaluate the branch condition carefully based on current standards.</p>
                </div>
            </div>

            {data.aspects.map((aspect) => {
                const isNeedImprovement = aspect.status === AspectStatus.NEED_IMPROVEMENT;
                const isNoNeed = aspect.status === AspectStatus.NO_NEED;

                return (
                    <Card key={aspect.id} className={`transition-all duration-200 ${isNeedImprovement ? 'border-l-4 border-l-red-500' : isNoNeed ? 'border-l-4 border-l-green-500' : ''}`}>
                        <div className="md:flex md:justify-between md:items-start gap-6">
                            <div className="mb-4 md:mb-0 md:w-1/3">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">{aspect.title}</h3>
                                <div className="flex flex-col space-y-2">
                                    <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${isNeedImprovement ? 'bg-red-50 border-red-200 text-red-700 font-medium' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                                        <input 
                                            type="radio" 
                                            name={`status-${aspect.id}`}
                                            checked={isNeedImprovement}
                                            onChange={() => handleAspectChange(aspect.id, 'status', AspectStatus.NEED_IMPROVEMENT)}
                                            className="w-4 h-4 text-red-600 focus:ring-red-500 border-gray-300"
                                        />
                                        <span className="ml-2">Need Improvement</span>
                                    </label>
                                    <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${isNoNeed ? 'bg-green-50 border-green-200 text-green-700 font-medium' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                                        <input 
                                            type="radio" 
                                            name={`status-${aspect.id}`}
                                            checked={isNoNeed}
                                            onChange={() => handleAspectChange(aspect.id, 'status', AspectStatus.NO_NEED)}
                                            className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300"
                                        />
                                        <span className="ml-2">No Need</span>
                                    </label>
                                </div>
                            </div>

                            <div className="md:w-2/3">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Observations</label>
                                <textarea
                                    value={aspect.description}
                                    onChange={(e) => handleAspectChange(aspect.id, 'description', e.target.value)}
                                    disabled={!isNeedImprovement}
                                    placeholder={isNeedImprovement ? aspect.placeholder : "Select 'Need Improvement' to add details."}
                                    className="w-full h-32 p-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed resize-none transition-colors"
                                />
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};
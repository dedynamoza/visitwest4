import React from 'react';
import { ReportData, AspectStatus } from '../types';

export const HiddenReportTemplate: React.FC<{ data: ReportData }> = ({ data }) => {
    return (
        <div style={{ position: 'absolute', top: '-10000px', left: '-10000px', width: '900px', zIndex: -1 }}>
            <div id="report-preview-container" className="bg-white text-black p-12 font-sans border border-gray-900">
                {/* Header */}
                <div className="border-b-4 border-black pb-6 mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-bold uppercase tracking-wider text-gray-900">Visitation Report</h1>
                        <p className="text-gray-600 mt-2 text-lg">West Territory 4</p>
                    </div>
                    <div className="text-right text-sm font-medium">
                         <p>Date: {data.date}</p>
                         <p>Visitor: {data.visitorName}</p>
                         <p>Branch: {data.branchName}</p>
                    </div>
                </div>

                {/* Internal Aspects */}
                {data.includeInternal && (
                    <div className="mb-10">
                        <h2 className="bg-gray-200 text-gray-900 p-3 font-bold uppercase mb-4 text-xl border border-black">Branch Internal Audit</h2>
                        <table className="w-full border-collapse border border-black text-sm">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-black p-3 text-left w-1/4">Aspect</th>
                                    <th className="border border-black p-3 text-center w-24">Improvement</th>
                                    <th className="border border-black p-3 text-center w-24">Good</th>
                                    <th className="border border-black p-3 text-left">Notes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.aspects.map(a => (
                                    <tr key={a.id}>
                                        <td className="border border-black p-3 font-bold">{a.title}</td>
                                        <td className="border border-black p-3 text-center text-lg text-red-600 font-bold">
                                            {a.status === AspectStatus.NEED_IMPROVEMENT ? '✓' : ''}
                                        </td>
                                        <td className="border border-black p-3 text-center text-lg text-green-600 font-bold">
                                            {a.status === AspectStatus.NO_NEED ? '✓' : ''}
                                        </td>
                                        <td className="border border-black p-3 text-gray-700 italic">
                                            {a.status === AspectStatus.NEED_IMPROVEMENT ? a.description : 'N/A'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Customer Experience */}
                <div>
                    <h2 className="bg-blue-100 text-blue-900 p-3 font-bold uppercase mb-4 text-xl border border-black">Customer Experience</h2>
                    {data.experiences.map((exp, i) => (
                        <div key={exp.id} className="mb-8 border border-black break-inside-avoid">
                            <div className="bg-gray-50 p-4 border-b border-black flex justify-between font-bold">
                                <span>#{i+1} {exp.name}</span>
                                <span>ID: {exp.billingAccount}</span>
                            </div>
                            
                            <div className="p-4 grid grid-cols-2 gap-4">
                                {/* Ratings Table */}
                                <div>
                                    <table className="w-full text-sm">
                                        <tbody>
                                            {[
                                                ['Speed', exp.ratings.speed],
                                                ['Stability', exp.ratings.stability],
                                                ['Support', exp.ratings.support],
                                                ['Price', exp.ratings.price],
                                                ['Overall', exp.ratings.overall]
                                            ].map(([label, score]: any) => (
                                                <tr key={label} className="border-b border-gray-200 last:border-0">
                                                    <td className="py-2 text-gray-600">{label}</td>
                                                    <td className="py-2 text-right text-yellow-600 font-bold">{'★'.repeat(score)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Summary */}
                                <div className="bg-yellow-50 p-3 rounded border border-yellow-100 text-xs leading-relaxed">
                                    <strong className="block mb-1">Summary Analysis:</strong>
                                    <div dangerouslySetInnerHTML={{__html: exp.summary}} />
                                </div>
                            </div>

                            {/* Images */}
                            {exp.images.length > 0 && (
                                <div className="p-4 bg-gray-100 border-t border-black grid grid-cols-3 gap-4">
                                    {exp.images.map((img, idx) => (
                                        <div key={idx} className="relative">
                                            <img src={img.src} className="w-full h-32 object-cover border border-gray-400 bg-white" />
                                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-[10px] p-1 truncate">
                                                {img.timestamp} {img.location && `| ${img.location}`}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-4 border-t border-gray-400 text-center text-gray-500 text-sm italic">
                    Generated automatically by VisitLog Pro - West Territory 4
                </div>
            </div>
        </div>
    );
};
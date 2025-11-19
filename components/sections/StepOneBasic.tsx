import React from 'react';
import { Card } from '../ui/Card';
import { SearchableSelect } from '../ui/SearchableSelect';
import { VISITOR_OPTIONS, BRANCH_OPTIONS } from '../../constants';
import { ReportData } from '../../types';

interface Props {
    data: ReportData;
    updateData: (updates: Partial<ReportData>) => void;
}

export const StepOneBasic: React.FC<Props> = ({ data, updateData }) => {
    return (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card title="Visitation Details" className="mb-6">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Visit Date</label>
                        <input 
                            type="date" 
                            value={data.date}
                            onChange={(e) => updateData({ date: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none transition-colors"
                        />
                    </div>

                    <SearchableSelect 
                        label="Visitor Name"
                        options={VISITOR_OPTIONS}
                        value={data.visitorName}
                        onChange={(val) => updateData({ visitorName: val })}
                        placeholder="Search visitor..."
                    />

                    <SearchableSelect 
                        label="Branch Name"
                        options={BRANCH_OPTIONS}
                        value={data.branchName}
                        onChange={(val) => updateData({ branchName: val })}
                        placeholder="Search branch..."
                    />
                </div>
            </Card>

            <Card className="cursor-pointer hover:border-brand-300 transition-colors" onClick={() => updateData({ includeInternal: !data.includeInternal })}>
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">Internal Audit</h3>
                        <p className="text-sm text-gray-500">Include branch condition & SOP checklist?</p>
                    </div>
                    <div className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${data.includeInternal ? 'bg-brand-600' : 'bg-gray-200'}`}>
                        <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${data.includeInternal ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </div>
                </div>
            </Card>
        </div>
    );
};
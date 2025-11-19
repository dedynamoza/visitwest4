import React, { useState, useEffect } from 'react';
import { TabID, ReportData, AspectStatus } from './types';
import { INITIAL_ASPECTS } from './constants';
import { StepOneBasic } from './components/sections/StepOneBasic';
import { StepTwoAspects } from './components/sections/StepTwoAspects';
import { StepThreeExperience } from './components/sections/StepThreeExperience';
import { Button } from './components/ui/Button';
import { HiddenReportTemplate } from './components/HiddenReportTemplate';
import { generateAndSendReport } from './services/pdfService';

const App: React.FC = () => {
    const [currentTab, setCurrentTab] = useState<TabID>('basic');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [data, setData] = useState<ReportData>({
        date: new Date().toISOString().split('T')[0],
        visitorName: '',
        branchName: '',
        includeInternal: false,
        aspects: INITIAL_ASPECTS,
        experiences: [{
            id: crypto.randomUUID(),
            billingAccount: '',
            name: '',
            ratings: { speed: 0, stability: 0, support: 0, price: 0, overall: 0 },
            summary: 'Please provide ratings...',
            images: []
        }]
    });

    const updateData = (updates: Partial<ReportData>) => {
        setData(prev => ({ ...prev, ...updates }));
    };

    const tabs = [
        { id: 'basic', label: 'Overview', icon: '📝' },
        { id: 'internal', label: 'Audit', icon: '🏢', hidden: !data.includeInternal },
        { id: 'customer', label: 'Customers', icon: '👥' },
    ];

    const filteredTabs = tabs.filter(t => !t.hidden);
    const currentTabIndex = filteredTabs.findIndex(t => t.id === currentTab);

    const canProceed = () => {
        if (currentTab === 'basic') return data.date && data.visitorName && data.branchName;
        if (currentTab === 'internal') return data.aspects.every(a => a.status !== AspectStatus.UNSELECTED);
        if (currentTab === 'customer') return data.experiences.every(e => e.name && e.billingAccount && e.images.length > 0);
        return true;
    };

    const handleNext = () => {
        if (currentTabIndex < filteredTabs.length - 1) {
            setCurrentTab(filteredTabs[currentTabIndex + 1].id as TabID);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = async () => {
        if(!confirm("Ready to generate report?")) return;
        setIsSubmitting(true);
        const success = await generateAndSendReport(data);
        setIsSubmitting(false);
        if (success) {
            // Optional: Reset form
        }
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg shadow flex items-center justify-center text-white font-bold">W4</div>
                        <h1 className="text-xl font-bold text-gray-900 tracking-tight">VisitLog<span className="text-brand-600">Pro</span></h1>
                    </div>
                    <div className="text-sm font-medium text-gray-500 hidden sm:block">
                        West Territory 4
                    </div>
                </div>
            </header>

            {/* Progress Steps (Mobile Optimized) */}
            <div className="max-w-5xl mx-auto px-4 pt-6 mb-8">
                <nav aria-label="Progress">
                    <ol role="list" className="flex items-center">
                        {filteredTabs.map((tab, index) => {
                            const isActive = tab.id === currentTab;
                            const isCompleted = filteredTabs.indexOf(tab) < currentTabIndex;

                            return (
                                <li key={tab.id} className={`relative ${index !== filteredTabs.length - 1 ? 'pr-8 sm:pr-20 w-full' : ''}`}>
                                    {index !== filteredTabs.length - 1 && (
                                        <div className="absolute top-4 left-0 -ml-px mt-0.5 h-0.5 w-full bg-gray-200" aria-hidden="true">
                                            <div className={`h-full bg-brand-600 transition-all duration-500 ${isCompleted ? 'w-full' : 'w-0'}`} />
                                        </div>
                                    )}
                                    <div className="group relative flex flex-col items-center cursor-pointer" onClick={() => isCompleted && setCurrentTab(tab.id as TabID)}>
                                        <span className={`h-9 w-9 flex items-center justify-center rounded-full text-lg transition-all z-10 ${isActive ? 'bg-brand-600 text-white ring-4 ring-brand-100' : isCompleted ? 'bg-brand-600 text-white' : 'bg-white border-2 border-gray-300 text-gray-500'}`}>
                                            {isCompleted ? '✓' : tab.icon}
                                        </span>
                                        <span className={`mt-2 text-xs font-medium uppercase tracking-wide ${isActive ? 'text-brand-600' : 'text-gray-500'}`}>{tab.label}</span>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </nav>
            </div>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {currentTab === 'basic' && <StepOneBasic data={data} updateData={updateData} />}
                {currentTab === 'internal' && <StepTwoAspects data={data} updateData={updateData} />}
                {currentTab === 'customer' && <StepThreeExperience data={data} updateData={updateData} />}
            </main>

            {/* Footer Actions */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="max-w-5xl mx-auto flex justify-between items-center">
                    <Button 
                        variant="secondary" 
                        onClick={() => {
                            const prevIndex = currentTabIndex - 1;
                            if (prevIndex >= 0) setCurrentTab(filteredTabs[prevIndex].id as TabID);
                        }}
                        disabled={currentTabIndex === 0}
                    >
                        Back
                    </Button>
                    
                    <div className="text-sm text-gray-500 hidden sm:block">
                        {canProceed() ? 'Ready to continue' : 'Please complete required fields'}
                    </div>

                    <Button 
                        variant="primary"
                        onClick={handleNext}
                        disabled={!canProceed()}
                        isLoading={isSubmitting}
                        className="w-32"
                    >
                        {currentTabIndex === filteredTabs.length - 1 ? 'Submit' : 'Next'}
                    </Button>
                </div>
            </div>

            {/* Hidden Template for PDF */}
            <HiddenReportTemplate data={data} />
        </div>
    );
};

export default App;
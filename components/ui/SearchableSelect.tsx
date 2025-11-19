import React, { useState, useRef, useEffect } from 'react';

interface SearchableSelectProps {
    options: string[];
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    label?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({ options, value, onChange, placeholder, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = useRef<HTMLDivElement>(null);

    const filtered = options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase()));

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (opt: string) => {
        onChange(opt);
        setSearchTerm('');
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <div 
                className="relative"
                onClick={() => setIsOpen(true)}
            >
                <input
                    type="text"
                    readOnly={!isOpen}
                    className={`w-full pl-4 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors ${!value && !isOpen ? 'text-gray-400' : 'text-gray-900'}`}
                    placeholder={placeholder}
                    value={isOpen ? searchTerm : value}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        if(!isOpen) setIsOpen(true);
                    }}
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
            </div>
            
            {isOpen && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-auto animate-in fade-in zoom-in-95 duration-100">
                    {filtered.length === 0 ? (
                        <div className="px-4 py-3 text-sm text-gray-500">No results found</div>
                    ) : (
                        <ul className="py-1">
                            {filtered.map((opt, idx) => (
                                <li 
                                    key={idx}
                                    onClick={(e) => { e.stopPropagation(); handleSelect(opt); }}
                                    className={`px-4 py-2 text-sm cursor-pointer transition-colors ${value === opt ? 'bg-brand-50 text-brand-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
                                >
                                    {opt}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};
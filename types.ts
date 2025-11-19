export enum AspectStatus {
    UNSELECTED = 0,
    NEED_IMPROVEMENT = 1,
    NO_NEED = 2,
}

export interface Aspect {
    id: string;
    title: string;
    status: AspectStatus;
    description: string;
    placeholder: string;
}

export interface Ratings {
    speed: number;
    stability: number;
    support: number;
    price: number;
    overall: number;
}

export interface CapturedImage {
    id: string;
    src: string;
    timestamp: string;
    location?: string;
}

export interface CustomerExperience {
    id: string;
    billingAccount: string;
    name: string;
    ratings: Ratings;
    summary: string;
    images: CapturedImage[];
}

export interface ReportData {
    date: string;
    visitorName: string;
    branchName: string;
    includeInternal: boolean;
    aspects: Aspect[];
    experiences: CustomerExperience[];
}

export type TabID = 'basic' | 'internal' | 'customer' | 'preview';
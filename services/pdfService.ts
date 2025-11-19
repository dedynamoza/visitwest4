import { ReportData, AspectStatus } from '../types';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const generateAndSendReport = async (data: ReportData): Promise<boolean> => {
    try {
        const element = document.getElementById('report-preview-container');
        if (!element) throw new Error("Report template not found");

        // 1. Capture Canvas
        const canvas = await html2canvas(element, { 
            scale: 2, 
            useCORS: true, 
            backgroundColor: '#ffffff',
            logging: false 
        });

        const imgData = canvas.toDataURL('image/png');
        
        // 2. Generate PDF
        // Calculate A4 ratio
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });

        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        
        // 3. Save
        const filename = `Visit_${data.branchName.replace(/\s+/g, '_')}_${data.date}.pdf`;
        pdf.save(filename);

        // 4. Trigger Mailto (Client-side)
        const subject = `Visitation Report: ${data.branchName} - ${data.date}`;
        const body = `Dear Team,\n\nAttached is the visitation report for ${data.branchName} conducted on ${data.date} by ${data.visitorName}.\n\nSummary:\n${data.experiences.length} Customer(s) visited.\n\nRegards.`;
        
        window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        // 5. Mock Server Submission (As per reference app requirement to send to script)
        // In a real app, we would await fetch(...)
        console.log("Submitting data to backend...", {
            date: data.date,
            visitor: data.visitorName,
            branch: data.branchName,
            experiences: data.experiences.map(e => ({...e, images: []})) // Send metadata only
        });

        return true;
    } catch (error) {
        console.error("PDF Generation Error:", error);
        alert("Failed to generate report. Please ensure all images are loaded.");
        return false;
    }
};
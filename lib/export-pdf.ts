import { jsPDF } from "jspdf";
import { ExportData } from "@/lib/types"
import { formatContent } from "@/lib/utils";

export async function exportPdf(data: ExportData) {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let yPosition = 20;
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    const lineHeight = 7;

    pdf.setFontSize(24);
    pdf.text("PlanForge Report", margin, yPosition);
    yPosition += 15;

    pdf.setFontSize(12);
    const goalText = `Goal: ${data.goal}`;
    const goalLines = pdf.splitTextToSize(goalText, maxWidth);
    goalLines.forEach((line: string) => {
        pdf.text(line, margin, yPosition);
        yPosition += lineHeight;
    });
    yPosition += 5;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.text(data.planningAgent.title, margin, yPosition);
    yPosition += 10;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");
    const planLines = pdf.splitTextToSize(await formatContent(data.planningAgent.content), maxWidth);
    planLines.forEach((line: string) => {
        if (yPosition > pageHeight - 20) {
            pdf.addPage();
            yPosition = 20;
        }
        pdf.text(line, margin, yPosition);
        yPosition += lineHeight;
    });
    yPosition += 5;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.text(data.insightAgent.title, margin, yPosition);
    yPosition += 10;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");
    const insightLines = pdf.splitTextToSize(await formatContent(data.insightAgent.content), maxWidth);
    insightLines.forEach((line: string) => {
        if (yPosition > pageHeight - 20) {
            pdf.addPage();
            yPosition = 20;
        }
        pdf.text(line, margin, yPosition);
        yPosition += lineHeight;
    });
    yPosition += 5;

    pdf.setFontSize(14);
    pdf.setFont("helvetica", "bold");
    pdf.text(data.executionAgent.title, margin, yPosition);
    yPosition += 10;

    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");
    const executionLines = pdf.splitTextToSize(await formatContent(data.executionAgent.content), maxWidth);
    executionLines.forEach((line: string) => {
        if (yPosition > pageHeight - 20) {
            pdf.addPage();
            yPosition = 20;
        }
        pdf.text(line, margin, yPosition);
        yPosition += lineHeight;
    });

    const pdfBuffer = Buffer.from(pdf.output("arraybuffer"));
    return new Response(pdfBuffer, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'attachment; filename="planforge-report.pdf"',
        },
    });
}
import { Document, Packer, Paragraph, HeadingLevel } from 'docx';
import { ExportData } from "@/lib/types"
import { formatContent } from './utils';

export async function exportDocx(data: ExportData) {
    const doc = new Document({
        sections: [
            {
                children: [
                    new Paragraph({
                        text: 'PlanForge Report',
                        heading: HeadingLevel.HEADING_1,
                    }),
                    new Paragraph({
                        text: `Goal: ${data.goal}`,
                        spacing: { after: 400 },
                    }),
                    new Paragraph({
                        text: data.planningAgent.title,
                        heading: HeadingLevel.HEADING_2,
                        spacing: { after: 200 },
                    }),
                    new Paragraph({
                        text: await formatContent(data.planningAgent.content),
                        spacing: { after: 400 },
                    }),
                    new Paragraph({
                        text: data.insightAgent.title,
                        heading: HeadingLevel.HEADING_2,
                        spacing: { after: 200 },
                    }),
                    new Paragraph({
                        text: await formatContent(data.insightAgent.content),
                        spacing: { after: 400 },
                    }),
                    new Paragraph({
                        text: data.executionAgent.title,
                        heading: HeadingLevel.HEADING_2,
                        spacing: { after: 200 },
                    }),
                    new Paragraph({
                        text: await formatContent(data.executionAgent.content),
                    }),
                ],
            },
        ],
    });

    const buffer = await Packer.toBuffer(doc);
    const bytes = new Uint8Array(buffer);
    return new Response(bytes, {
        headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'Content-Disposition': 'attachment; filename="planforge-report.docx"',
        },
    });
}
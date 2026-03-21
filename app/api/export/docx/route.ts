import { ExportData } from "@/lib/types"
import { exportDocx } from "@/lib/export-docx"

export async function POST(request: Request) {
    try {
        const data: ExportData = await request.json();

        if (data.format && data.format !== 'docx') {
            return Response.json(
                { error: 'Invalid format. Use "docx"' },
                { status: 400 }
            );
        }

        return exportDocx(data);
    }
    catch (error) {
        console.error('[v0] Export error:', error);
        return Response.json(
            { error: 'Failed to generate document' },
            { status: 500 }
        );
    }
}
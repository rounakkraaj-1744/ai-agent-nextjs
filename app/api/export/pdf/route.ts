import { ExportData } from "@/lib/types"
import { exportPdf } from "@/lib/export-pdf"

export async function POST(request: Request) {
    try {
        const data: ExportData = await request.json();

        if (data.format && data.format !== "pdf") {
            return Response.json({ error: 'Invalid format. Use "pdf"' }, { status: 400 });
        }

        return exportPdf(data);
    }
    catch (error) {
        console.error("[v0] Export error:", error);
        return Response.json({ error: "Failed to generate document" }, { status: 500 });
    }
}
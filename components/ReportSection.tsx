 "use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, FileDown, Pencil, X, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MOCK_SECTIONS, EDIT_SUGGESTIONS } from "@/lib/constants"
import { Section } from "@/lib/types";
import { Input } from "@/components/ui/input";

export default function ReportSection () {
  const searchParams = useSearchParams();
  const router = useRouter();
  const prompt = searchParams.get("prompt") || "Creator Marketplace Platform";
  const [sections, setSections] = useState<Section[]>(MOCK_SECTIONS);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [editInput, setEditInput] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<"pdf" | "docx" | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ai_agent_report");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSections(parsed);
          }
        } catch (e) {
          console.error("Failed to parse report:", e);
        }
      }
    }
  }, []);

  const handleApplyEdit = async () => {
    if (!editInput.trim() || !editingSection) return;
    setIsApplying(true);

    try {
      const sectionApiMap: Record<string, string> = {
        planning: "planningAgent",
        insights: "insightAgent",
        execution: "executionAgent",
      };

      const res = await fetch("/api/edit-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem: prompt,
          section: sectionApiMap[editingSection.id] || "planningAgent",
          currentContent: editingSection.content,
          instruction: editInput,
        }),
      });

      if (!res.ok) throw new Error("Edit request failed");
      const data = await res.json();

      setSections((s) =>
        s.map((sec) =>
          sec.id === editingSection.id
            ? { ...sec, content: data.content }
            : sec
        )
      );
    } catch (err) {
      console.error("Edit error:", err);
    } finally {
      setIsApplying(false);
      setEditingSection(null);
      setEditInput("");
    }
  };

  const handleExport = async (format: "pdf" | "docx") => {
    setIsExporting(format);
    try {
      const getSectionData = (id: string, defaultTitle: string) => {
        const match = sections.find((s) => s.id === id);
        return {
          title: match?.title || defaultTitle,
          content: match?.content || "",
        };
      };

      const exportData = {
        goal: prompt,
        planningAgent: getSectionData("planning", "Strategic Plan"),
        insightAgent: getSectionData("insights", "Key Insights"),
        executionAgent: getSectionData("execution", "Execution Roadmap"),
        format,
      };

      const res = await fetch(`/api/export/${format}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(exportData),
      });

      if (!res.ok) throw new Error(`${format.toUpperCase()} export failed`);

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = 'none';
      a.href = url;
      a.download = `${prompt.replaceAll(" ", "_")}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export error:", err);
    } finally {
      setIsExporting(null);
    }
  };

  const renderValue = (val: any) => {
    if (Array.isArray(val)) {
      return (
        <ul className="list-disc list-outside pl-4 space-y-1 mt-1">
          {val.map((item, idx) => (
            <li key={idx} className="text-pf-navy/80 text-[14px]">
              {typeof item === "object" && item !== null ? (
                <div className="space-y-0.5">
                  {Object.entries(item).map(([k, v]) => (
                    <div key={k} className="text-[13px]">
                      <span className="font-medium text-pf-navy">{k}</span>: {renderValue(v)}
                    </div>
                  ))}
                </div>
              ) : (
                String(item)
              )}
            </li>
          ))}
        </ul>
      );
    }
    if (typeof val === "object" && val !== null) {
      return (
        <div className="space-y-1 pl-3 border-l border-pf-parchment-dark mt-1">
          {Object.entries(val).map(([k, v]) => (
            <div key={k} className="text-[13px]">
              <span className="font-semibold text-pf-navy text-[13px]">{k}</span>: {renderValue(v)}
            </div>
          ))}
        </div>
      );
    }
    return String(val);
  };

  return (
    <div className="min-h-screen bg-pf-parchment">
      <header className="sticky top-0 z-30 bg-pf-navy text-white">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3">
          <div onClick={() => router.push("/")} className="cursor-pointer text-2xl font-bold">
            Logo
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => handleExport("pdf")} disabled={!!isExporting} variant="outline" size="sm" className="text-black hover:text-neutral-700 border-white/10 font-bold">
              {isExporting === "pdf" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Export PDF</span>
            </Button>
            <Button onClick={() => handleExport("docx")} disabled={!!isExporting} variant="outline" size="sm" className="text-black hover:text-neutral-700 border-white/10 font-bold">
              {isExporting === "docx" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Export DOCX</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="animate-fade-up">
          <p className="text-sm font-body text-pf-navy/40 uppercase tracking-widest mb-2">Execution Plan</p>
          <h1 className="text-3xl sm:text-4xl font-heading text-pf-navy leading-tight mb-2">
            { prompt }
          </h1>
          <p className="text-sm text-pf-navy/50 font-body mb-12">
            Generated by PlanForge AI · {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section, i) => (
            <div key={section.id} className={`relative bg-white rounded-2xl shadow-sm shadow-black/[0.03] border border-pf-parchment-dark p-6 sm:p-8 border-l-4 ${section.color} animate-fade-up transition-shadow duration-300 hover:shadow-md`}
              style={{ animationDelay: `${0.1 + i * 0.08}s` }} onMouseEnter={() => setHoveredSection(section.id)} onMouseLeave={() => setHoveredSection(null)} >
              {hoveredSection === section.id && (
                <Button onClick={() => { setEditingSection(section); setEditInput(""); }} variant="outline" size="sm" className="absolute top-4 right-4 flex items-center gap-1.5 text-xs text-zinc-800 dark:text-zinc-200 bg-white/95 dark:bg-zinc-950/95 border-zinc-200 dark:border-zinc-800 hover:text-pf-indigo transition-colors shadow-sm duration-200">
                  <Pencil className="w-3 h-3" />
                  <span>Edit this section</span>
                </Button>
              )}
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-xl">{section.icon}</span>
                <h2 className="text-xl font-heading text-pf-navy">{section.title}</h2>
              </div>
              <div className="text-pf-navy/70 font-body leading-relaxed text-[15px]" style={{ maxWidth: "65ch" }}>
                {typeof section.content === "string" ? (
                  section.content
                ) : (
                  <div className="space-y-4">
                    {Object.entries(section.content || {}).map(([key, val]) => (
                      <div key={key}>
                        <h4 className="font-semibold text-pf-navy text-[14px] mb-0.5">{key}</h4>
                        <div className="text-pf-navy/70 text-[14px] leading-relaxed">
                          {renderValue(val)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {editingSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-pf-navy/60 backdrop-blur-sm" onClick={() => !isApplying && setEditingSection(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 animate-fade-up">
            <button onClick={() => !isApplying && setEditingSection(null)} className="absolute top-4 right-4 text-pf-navy/30 hover:text-pf-navy transition-colors">
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl text-pf-navy mb-1">
              {editingSection.icon} {editingSection.title}
            </h3>
            <p className="text-xs text-pf-navy/40 mb-4">Edit with AI assistance</p>

            <div className="bg-pf-parchment rounded-xl p-4 mb-4 max-h-32 overflow-y-auto">
              <div className="text-xs text-pf-navy/50 leading-relaxed">
                {typeof editingSection.content === "string" ? (
                  editingSection.content
                ) : (
                  <div className="space-y-2">
                    {Object.entries(editingSection.content || {}).map(([key, val]) => (
                      <div key={key}>
                        <span className="font-semibold text-pf-navy/70">{key}:</span>{" "}
                        <span>{renderValue(val)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <Input value={editInput} onChange={(e) => setEditInput(e.target.value)} placeholder="How should I improve this section?" className="w-full border border-pf-parchment-dark rounded-xl px-4 py-3 text-sm text-pf-navy placeholder:text-pf-navy/30 focus:outline-none focus:ring-2 focus:ring-pf-indigo/30 mb-3"/>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {EDIT_SUGGESTIONS.map((s) => (
                <Button key={s} onClick={() => setEditInput(s)} className="px-3 py-1 rounded-full text-xs border border-pf-parchment-dark text-pf-navy/50 hover:text-pf-navy hover:border-pf-navy/20 transition-colors active:scale-[0.97]">
                  {s}
                </Button>
              ))}
            </div>

            <Button variant="default" size="lg" className="w-full" onClick={handleApplyEdit} disabled={!editInput.trim() || isApplying} >
              {isApplying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  AI is rewriting…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Apply AI Edit
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
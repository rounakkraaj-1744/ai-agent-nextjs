import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import GradientMesh from "@/components/GradientMesh";
import { useSearchParams, useRouter } from "next/navigation";
import { LOG_ENTRIES, getSteps } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function AgentProgess () {
  const router = useRouter ()
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "Your request";
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [logLines, setLogLines] = useState<string[]>([]);
  const steps = getSteps(activeIndex);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => { if (isMounted) { setActiveIndex(0); setProgress(15); } }, 500));
    timers.push(setTimeout(() => { if (isMounted) { setActiveIndex(1); setProgress(45); } }, 3500));
    timers.push(setTimeout(() => { if (isMounted) { setActiveIndex(2); setProgress(75); } }, 7000));
    timers.push(setTimeout(() => { if (isMounted) setProgress(90); }, 10000));

    LOG_ENTRIES.forEach((line, i) => {
      timers.push(setTimeout(() => {
        if (isMounted) setLogLines((prev) => [...prev.slice(-7), line]);
      }, 800 + i * 800));
    });

    const fetchReport = async () => {
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ problem: prompt }),
        });
        if (!res.ok) throw new Error("Failed to call agent pipeline");
        const data = await res.json();
        
        if (!isMounted) return;

        const mappedSections = [
          {
            id: "planning",
            icon: "🔍",
            title: data.planningAgent.title || "Strategic Plan",
            color: "border-l-pf-indigo",
            content: data.planningAgent.content,
          },
          {
            id: "insights",
            icon: "💡",
            title: data.insightAgent.title || "Key Insights",
            color: "border-l-pf-emerald",
            content: data.insightAgent.content,
          },
          {
            id: "execution",
            icon: "🗺️",
            title: data.executionAgent.title || "Execution Roadmap",
            color: "border-l-pf-rose",
            content: data.executionAgent.content,
          },
        ];
        localStorage.setItem("ai_agent_report", JSON.stringify(mappedSections));

        setProgress(100);
        setActiveIndex(3);

        setTimeout(() => {
          if (isMounted) {
            router.push(`/report?prompt=${encodeURIComponent(prompt)}`);
          }
        }, 1200);

      } catch (err: any) {
        if (isMounted) {
          console.error("Fetch error:", err);
          setError(err.message || "Failed to generate plan. Please try again.");
        }
      }
    };

    fetchReport();

    return () => {
      isMounted = false;
      timers.forEach(clearTimeout);
    };
  }, [router, prompt]);

  return (
    <div className="dark relative min-h-screen bg-background text-foreground flex flex-col overflow-hidden">
      <nav className="relative z-10 flex items-center px-6 py-5 md:px-12 font-bold text-2xl">
        Logo
      </nav>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-16">
        <p className="text-muted-foreground text-sm mb-10 max-w-md text-center animate-fade-up">
          Planning: <span className="text-foreground font-medium">{prompt}</span>
        </p>

        <div className="relative mb-12 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
            <circle cx="80" cy="80" r="68" fill="none" stroke="hsl(var(--pf-navy-light))" strokeWidth="5" />
            <circle
              cx="80" cy="80" r="68"
              fill="none"
              stroke="hsl(var(--pf-indigo))"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 68}`}
              strokeDashoffset={`${2 * Math.PI * 68 * (1 - progress / 100)}`}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-heading tabular-nums">{Math.round(progress)}%</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Complete</span>
          </div>
        </div>

        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          {steps.map((step, i) => {
            const isActive = step.status === "active";
            const isDone = step.status === "done";
            return (
              <div
                key={step.label}
                className={`relative rounded-2xl p-4 transition-all duration-500 border ${
                  isActive
                    ? "bg-[hsl(var(--pf-indigo))]/8 border-[hsl(var(--pf-indigo))]/30 shadow-[0_0_30px_hsl(var(--pf-indigo)/0.15)]"
                    : isDone
                    ? "bg-[hsl(var(--pf-emerald))]/5 border-[hsl(var(--pf-emerald))]/20"
                    : "bg-white/2 border-white/6"
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-500 ${
                      isActive
                        ? "bg-[hsl(var(--pf-indigo))]/20 text-[hsl(var(--pf-indigo))]"
                        : isDone
                        ? "bg-[hsl(var(--pf-emerald))]/20 text-pf-emerald"
                        : "bg-white/5 text-muted-foreground"
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : step.icon}
                  </div>
                  <span className={`text-sm font-medium ${isDone ? "text-pf-emerald" : isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed pl-[42px]">
                  {step.description}
                </p>
                {isActive && (
                  <div className="mt-3 pl-[42px] flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1 h-1 rounded-full bg-[hsl(var(--pf-indigo))] typing-dot" />
                      <span className="w-1 h-1 rounded-full bg-[hsl(var(--pf-indigo))] typing-dot" />
                      <span className="w-1 h-1 rounded-full bg-[hsl(var(--pf-indigo))] typing-dot" />
                    </div>
                    <span className="text-[11px] text-[hsl(var(--pf-indigo))]/70">{step.detail}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="w-full max-w-md animate-fade-up" style={{ animationDelay: "0.35s" }}>
          <div className="rounded-xl bg-white/3 border border-white/6 p-4 font-mono text-[11px] leading-5 h-[140px] overflow-hidden relative">
            <div className="absolute top-3 left-4 flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pf-emerald animate-pulse" />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-body">Agent Log</span>
            </div>
            <div className="pt-6 space-y-1">
              {logLines.map((line, i) => (
                <div
                  key={`${line}-${i}`}
                  className="text-muted-foreground/70 animate-slide-left"
                  style={{
                    opacity: i === logLines.length - 1 ? 1 : 0.4 + (i / logLines.length) * 0.4,
                  }}
                >
                  <span className="text-[hsl(var(--pf-indigo))]/50 mr-2">›</span>
                  {line}
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-linear-to-t from-background/80 to-transparent pointer-events-none" />
          </div>
        </div>
        {error && (
          <div className="absolute inset-0 bg-pf-navy/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-pf-parchment-dark/20 text-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center animate-fade-up">
              <h2 className="text-xl font-heading mb-2 text-pf-rose">Generation Failed</h2>
              <p className="text-sm text-muted-foreground mb-6">{error}</p>
              <Button onClick={() => router.push("/")} className="w-full bg-tf-indigo hover:bg-tf-indigo/90">Back to Home</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
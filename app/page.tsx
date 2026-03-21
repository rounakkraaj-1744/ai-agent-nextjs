"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import GradientMesh from "@/components/GradientMesh";
import { Textarea } from "@/components/ui/textarea";
import { EXAMPLES } from "@/lib/constants";

export default function Home () {
  const [input, setInput] = useState("");
  const router = useRouter();

  const handleGenerate = () => {
    if (!input.trim())
      return;
    router.push(`/progress?prompt=${encodeURIComponent(input.trim())}`);
  };

  return (
    <div className="dark relative min-h-screen bg-background text-foreground flex flex-col">
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="text-2xl font-bold">Logo</span>
        <div className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-pf-emerald inline-block" />
          AI Agents Online
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="max-w-2xl w-full text-center animate-fade-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading tracking-tight leading-[1.1] mb-4">
            Transform any problem into an{" "}
            <span className="text-[hsl(var(--pf-indigo))]">
              actionable plan
            </span>
          </h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto" style={{ textWrap: "balance" }}>
            Describe your goal and let our AI agents break it down into a structured execution plan.
          </p>
        </div>

        <div className="w-full max-w-xl animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="glass-card p-1.5">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. Build a creator marketplace platform" rows={4} className="w-full bg-transparent text-foreground placeholder:text-muted-foreground resize-none rounded-xl px-5 py-4 text-base focus:outline-none" />
            <div className="flex items-center justify-between px-3 pb-3 pt-1">
              <span className="text-xs text-muted-foreground hidden sm:block">
                {input.length}/500
              </span>
              <Button variant="secondary" size="lg" onClick={handleGenerate} disabled={!input.trim()} className="ml-auto">
                Generate Plan
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-5 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
            {EXAMPLES.map((ex) => (
              <Button key={ex} onClick={() => setInput(ex)} variant="outline" className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/10 bg-transparent text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors duration-200 active:scale-[0.97]">
                {ex}
              </Button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
import { createElement } from "react";
import { Brain, Lightbulb, Cog } from "lucide-react";
import type { AgentStep, Section } from "./types";

export const MOCK_SECTIONS: Section[] = [
    {
        id: "breakdown",
        icon: "🔍",
        title: "Problem Breakdown",
        color: "border-l-pf-indigo",
        content:
            "The core challenge involves creating a two-sided marketplace that connects creators (content producers, artists, educators) with consumers seeking unique digital products and services. Key sub-problems include: establishing trust between parties, building discovery and recommendation systems, handling payments and escrow, content moderation at scale, and differentiating from existing platforms like Gumroad, Patreon, and Etsy.",
    },
    {
        id: "stakeholders",
        icon: "👥",
        title: "Stakeholders & Audience",
        color: "border-l-pf-amber",
        content:
            "Primary stakeholders include independent creators (freelancers, artists, educators, developers), consumers seeking unique products, and platform operators. Secondary stakeholders include payment processors, content moderators, and potential investors. The initial target audience should be a niche creator segment — such as design template creators — before expanding horizontally.",
    },
    {
        id: "solution",
        icon: "💡",
        title: "Solution Approach",
        color: "border-l-pf-emerald",
        content:
            "A phased MVP approach is recommended. Phase 1 focuses on a minimal storefront: creator profiles, product listings with Stripe Connect payments, and basic search. Phase 2 adds social features — reviews, follows, and curated collections. Phase 3 introduces subscription tiers, analytics dashboards, and an API for integrations. Tech stack recommendation: React frontend, Node.js API, PostgreSQL database, and cloud storage for digital assets.",
    },
    {
        id: "action-plan",
        icon: "🗺️",
        title: "Action Plan",
        color: "border-l-pf-rose",
        content:
            "Week 1–2: Market research, competitor analysis, and user interviews with 10+ creators. Week 3–4: Design system, wireframes, and database schema. Week 5–8: Build MVP (auth, profiles, listings, checkout). Week 9–10: Beta launch with 50 invited creators, gather feedback. Week 11–12: Iterate on feedback, add search and discovery. Week 13+: Public launch with marketing campaign targeting design communities.",
    },
];

export const EDIT_SUGGESTIONS = [
    "Make more detailed",
    "More professional tone",
    "Shorten this",
    "Add metrics",
];

export const getSteps = (activeIndex: number): AgentStep[] => [
    {
        icon: createElement(Brain, { className: "w-5 h-5" }),
        label: "Planner Agent",
        description: "Breaking down your problem into sub-tasks",
        detail: "Decomposing objectives…",
        status: activeIndex > 0 ? "done" : activeIndex === 0 ? "active" : "pending",
    },
    {
        icon: createElement(Lightbulb, { className: "w-5 h-5" }),
        label: "Insight Agent",
        description: "Enriching with context & domain reasoning",
        detail: "Analyzing stakeholders…",
        status: activeIndex > 1 ? "done" : activeIndex === 1 ? "active" : "pending",
    },
    {
        icon: createElement(Cog, { className: "w-5 h-5" }),
        label: "Execution Agent",
        description: "Generating structured execution plan",
        detail: "Building action items…",
        status: activeIndex > 2 ? "done" : activeIndex === 2 ? "active" : "pending",
    },
];

export const LOG_ENTRIES = [
    "Initializing agent pipeline…",
    "Parsing input prompt for key objectives",
    "Identified 4 primary goals",
    "Mapping problem space dimensions",
    "Cross-referencing domain patterns",
    "Stakeholder graph constructed",
    "Evaluating 12 solution frameworks",
    "Selecting optimal approach vector",
    "Generating milestone timeline",
    "Structuring deliverables matrix",
    "Validating plan coherence",
    "Finalizing execution blueprint",
];

export const EXAMPLES = [
    "Build a creator marketplace platform",
    "Launch an online coding bootcamp",
    "Plan a product launch for a SaaS app",
];
/**
 * Problem/Solution narrative used by the `<ProblemSolution />` section.
 * Editing copy here is preferred over editing component JSX.
 */

import type { ProblemSolutionItem } from "@/types";

export const problemSolutions: ProblemSolutionItem[] = [
    {
        id: "01",
        problem: {
            title: "Production Takes Too Long",
            description:
                "Shoots take weeks to plan, capture, and edit — by the time they're ready, trends have passed.",
        },
        solution: {
            title: "Campaigns Delivered in Days",
            description:
                "We move as fast as culture — delivering launch-ready visuals within days, not months.",
        },
    },
    {
        id: "02",
        problem: {
            title: "High Costs, Limited Output",
            description: "Traditional production drains budgets and limits content.",
        },
        solution: {
            title: "Smarter Systems, Greater Scale",
            description:
                "AI workflows cut costs and multiply creative output — more visuals, same spend.",
        },
    },
    {
        id: "03",
        problem: {
            title: "Inconsistent Visuals",
            description: "Each shoot changes tone, breaking brand identity.",
        },
        solution: {
            title: "Consistency by Design",
            description:
                "We build repeatable visual systems that maintain tone, story, and quality across every campaign.",
        },
    },
    {
        id: "04",
        problem: {
            title: "Creative Bottlenecks",
            description: "Traditional schedules delay launches and momentum.",
        },
        solution: {
            title: "Creative Freedom, Delivered Fast",
            description:
                "We give your brand creative independence — ready-to-launch visuals whenever you need them.",
        },
    },
];

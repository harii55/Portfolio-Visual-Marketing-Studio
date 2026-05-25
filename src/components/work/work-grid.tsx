"use client";

import { useMemo, useState } from "react";
import { WorkCard } from "@/components/ui/work-card";
import {
    workProjects,
    serviceCategoryLabels,
    industries,
} from "@/data/work";
import type { ServiceCategory } from "@/types";
import { cn } from "@/lib/utils";

type FilterType = "all" | ServiceCategory | `industry:${string}`;

function parseInitialFilter(service?: string): FilterType {
    if (!service) return "all";
    if (service in serviceCategoryLabels) return service as ServiceCategory;
    return "all";
}

export function WorkGrid({ initialService }: { initialService?: string }) {
    const [active, setActive] = useState<FilterType>(() =>
        parseInitialFilter(initialService),
    );

    const filtered = useMemo(() => {
        if (active === "all") return workProjects;
        if (active.startsWith("industry:")) {
            const industry = active.replace("industry:", "");
            return workProjects.filter((p) => p.industry === industry);
        }
        return workProjects.filter((p) => p.services.includes(active as ServiceCategory));
    }, [active]);

    const serviceFilters = Object.entries(serviceCategoryLabels) as [
        ServiceCategory,
        string,
    ][];

    return (
        <div>
            <div className="flex flex-wrap gap-2 mb-12 pb-8 border-b border-white/10">
                <FilterChip
                    label="All"
                    active={active === "all"}
                    onClick={() => setActive("all")}
                />
                {serviceFilters.map(([key, label]) => (
                    <FilterChip
                        key={key}
                        label={label}
                        active={active === key}
                        onClick={() => setActive(key)}
                    />
                ))}
                <span className="w-full h-2 md:hidden" />
                {industries.map((ind) => (
                    <FilterChip
                        key={ind}
                        label={ind}
                        active={active === `industry:${ind}`}
                        onClick={() => setActive(`industry:${ind}`)}
                        subtle
                    />
                ))}
            </div>

            {filtered.length === 0 ? (
                <p className="text-muted text-center py-20">No projects match this filter.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {filtered.map((project) => (
                        <WorkCard
                            key={project.id}
                            project={project}
                            variant="case-study-preview"
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function FilterChip({
    label,
    active,
    onClick,
    subtle,
}: {
    label: string;
    active: boolean;
    onClick: () => void;
    subtle?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-colors border",
                active
                    ? "bg-accent text-black border-accent"
                    : subtle
                      ? "border-white/10 text-white/40 hover:text-white hover:border-white/20"
                      : "border-white/15 text-white/60 hover:text-white hover:border-white/30",
            )}
        >
            {label}
        </button>
    );
}

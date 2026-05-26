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
            <div className="mb-12 flex flex-nowrap gap-2 overflow-x-auto border-b border-border-subtle pb-8 pr-2 sm:flex-wrap sm:overflow-visible sm:pr-0">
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
                <p className="py-20 text-center text-muted">No projects match this filter.</p>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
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
                "chip flex-shrink-0 cursor-pointer px-4 py-2",
                active
                    ? "chip--active"
                    : subtle
                      ? "chip--subtle"
                      : "border-border-muted text-muted hover:border-border-hover hover:text-foreground",
            )}
        >
            {label}
        </button>
    );
}

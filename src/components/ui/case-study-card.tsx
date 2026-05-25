import { WorkCard } from "@/components/ui/work-card";
import type { WorkProject } from "@/types";

type CaseStudyCardProps = {
    caseStudy: WorkProject;
};

/** @deprecated Use WorkCard with `project` prop */
export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
    return <WorkCard project={caseStudy} />;
}

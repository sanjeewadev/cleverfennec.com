import { ProjectPage } from "@/components/pages/project-page";
import { getProject } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";

const project = getProject("forma-dental-studio");
export const metadata = pageMetadata(project.name, project.description);

export default function Page() {
  return <ProjectPage project={project} />;
}

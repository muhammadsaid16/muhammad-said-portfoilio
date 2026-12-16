import { caseStudies } from "../../../lib/case-studies";
import { ProjectStory, storyMetadata } from "../../../components/project-story";
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  return storyMetadata((await params).slug, "en");
}
export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectStory slug={(await params).slug} locale="en" />;
}

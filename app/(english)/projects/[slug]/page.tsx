import { projects } from "../../../lib/content";
import { ProjectStory, storyMetadata } from "../../../components/project-story";
export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  return storyMetadata((await params).slug, "en");
}
export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectStory slug={(await params).slug} locale="en" />;
}

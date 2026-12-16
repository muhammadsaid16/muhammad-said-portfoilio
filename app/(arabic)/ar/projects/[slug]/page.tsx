import { projects } from "../../../../lib/content";
import {
  ProjectStory,
  storyMetadata,
} from "../../../../components/project-story";
export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}
export async function generateMetadata({
  params,
}: PageProps<"/ar/projects/[slug]">) {
  return storyMetadata((await params).slug, "ar");
}
export default async function Page({
  params,
}: PageProps<"/ar/projects/[slug]">) {
  return <ProjectStory slug={(await params).slug} locale="ar" />;
}

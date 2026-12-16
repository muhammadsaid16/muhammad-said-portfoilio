import { caseStudies } from "../../../../lib/case-studies";
import {
  ProjectStory,
  storyMetadata,
} from "../../../../components/project-story";
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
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

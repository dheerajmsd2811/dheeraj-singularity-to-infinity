import { getAllPostMeta } from "@/lib/blog";
import { UniverseExperience } from "@/components/UniverseExperience";

export default function HomePage() {
  const postCount = getAllPostMeta().length;
  return <UniverseExperience postCount={postCount} />;
}

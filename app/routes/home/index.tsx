import Hero from "~/components/Hero";
import type { Route } from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import type { Project, StrapiPost, StrapiProject, StrapiResponse } from "~/types";
import AboutPreview from "~/components/AboutPreview";
import type { Post} from "~/types";
import LatestPosts from "~/components/LatestPosts";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Warmly Dev " },
    { name: "description", content: "Custom website development" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);

  const [projectRes, postRes] = await Promise.all([
    fetch(
      `${import.meta.env.VITE_API_URL}/projects?filters[featured][$eq]=true&populate=*`
    ),
   fetch(
      `${import.meta.env.VITE_API_URL}/posts?sort[0]=date:desc&populate=*`
    ),
  ]);

  if (!projectRes.ok || !postRes.ok) {
    throw new Error("Failed to fetch Projects or Posts");
  }

  const projectJson: StrapiResponse<StrapiProject> = await projectRes.json();

  const postJson:StrapiResponse<StrapiPost> = await postRes.json();

  const projects = projectJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    description: item.description,
    url: item.url,
    date: item.date,
    category: item.category,
    featured: item.featured,
    image: item.image?.url
      ? `${item.image.url}`
      : "/images/no-image.png",
  }));


  const posts = postJson.data.map((item) => ({
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    date: item.date,
    excerpt: item.excerpt,
    body: item.body,
    image: item.image?.url
      ? `${item.image.url}`
      : "/images/no-image.png",
  }));

  return { projects, posts};
}

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  const { projects, posts } = loaderData;
  return (
    <>
      <div>
        <FeaturedProjects projects={projects} count={2} />
        <AboutPreview />
        <LatestPosts posts={posts} />
      </div>
    </>
  );
};

export default HomePage;

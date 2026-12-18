import { cms } from "@/lib/cms";
import BlogHome from "@/components/Blog/BlogHome";
import portfolioData from "@/data/portfolio.json";
import "./blog.css";

export const metadata = {
  title: "@databykomal — Finding stories hidden in data",
  description: "Data case studies, business insights, visualizations, and learning notes by Komal Harshita.",
};

export default async function BlogPage() {
  const entries = await cms.getEntries("blog");
  const articles = entries.map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    ...entry.data,
  }));

  return (
    <BlogHome
      articles={articles}
      author={portfolioData.personal}
    />
  );
}

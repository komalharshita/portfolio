import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { Content, formatDate } from "v0-cms/react";
import { cms } from "@/lib/cms";
import portfolioData from "@/data/portfolio.json";
import ArticleVisualizations from "@/components/Blog/ArticleVisualizations";
import "../blog.css";

export async function generateStaticParams() {
  const entries = await cms.getEntries("blog");
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = await cms.getEntry("blog", slug);
  if (!entry) return { title: "Article not found | @databykomal" };
  return {
    title: `${entry.title} | @databykomal`,
    description: entry.data.description,
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const entry = await cms.getEntry("blog", slug);
  if (!entry) notFound();

  const articles = await cms.getEntries("blog");
  const related = articles.filter((article) => article.slug !== slug).slice(0, 3);
  const { category, description, readingTime, date, sections = [], status = "draft" } = entry.data;

  return (
    <div className="blog-shell blog-article-shell">
      <div className="blog-topline">
        <Link href="/blog" className="blog-brand"><span>@</span>databykomal</Link>
        <Link href="/blog" className="blog-back-link"><ArrowLeft size={16} /> All articles</Link>
        <Link href="/" className="blog-portfolio-link">Back to portfolio <ArrowUpRight size={15} /></Link>
      </div>

      <article className="blog-article">
        <header className="article-header">
          <span className="article-category">{category}</span>
          {status !== "published" && <span className="sample-badge">Sample draft · illustrative content</span>}
          <h1>{entry.title}</h1>
          <p className="article-dek">{description}</p>
          <div className="article-meta">
            {date ? <time dateTime={date}>{formatDate(date)}</time> : <span>Sample article · no publication date</span>}
            <span className="meta-dot" aria-hidden="true" />
            <span className="meta-reading"><Clock3 size={15} /> {readingTime}</span>
            <span className="meta-dot" aria-hidden="true" />
            <span>By Komal Harshita</span>
          </div>
        </header>

        <div className="article-cover">
          {entry.data.image ? (
            <Image src={entry.data.image} alt={`${entry.title}, illustrative sample artwork`} fill priority sizes="(max-width: 760px) 100vw, 70vw" />
          ) : (
            <ArticleVisualizations artwork={entry.data.artwork} mode="cover" />
          )}
          {entry.data.image && <span className="cover-caption">Illustrative sample artwork</span>}
        </div>
        <p className="illustrative-note">This is a sample draft. Any example datasets, charts, and observations are illustrative and are not real-world findings.</p>

        <div className="article-layout">
          <aside className="article-toc" aria-label="Table of contents">
            <span className="toc-label">In this article</span>
            <nav>
              {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
            </nav>
          </aside>
          <div className="article-body-wrap">
            <Content markdown={entry.body} className="blog-prose" />
            <ArticleVisualizations artwork={entry.data.artwork} codeExamples={entry.data.codeExamples} mode="details" />
          </div>
        </div>
      </article>

      <section className="author-strip" aria-labelledby="author-name">
        <div className="author-mark">K</div>
        <div>
          <span className="blog-kicker">A note from the author</span>
          <h2 id="author-name">Komal Harshita</h2>
          <p>Computer Science Engineering student and aspiring Data Analyst. I explore datasets, find patterns, and communicate insights through data storytelling.</p>
        </div>
        <div className="author-links">
          <a href={portfolioData.personal.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <a href={portfolioData.personal.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </div>
      </section>

      <section className="related-section">
        <div className="section-heading-row"><div><span className="eyebrow">Keep exploring</span><h2>More from the journal</h2></div><Link href="/blog">All articles <ArrowUpRight size={15} /></Link></div>
        <div className="related-grid">
          {related.map((article) => (
            <Link href={`/blog/${article.slug}`} className="related-card" key={article.slug}>
              <span>{article.data.category}</span><h3>{article.title}</h3><p>{article.data.excerpt}</p><small>Sample draft</small>
            </Link>
          ))}
        </div>
      </section>

      <footer className="blog-footer"><Link href="/blog">@databykomal</Link><span>Made with curiosity and a little love for data.</span><Link href="/">Portfolio home</Link></footer>
    </div>
  );
}

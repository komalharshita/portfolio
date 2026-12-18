"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";

const categories = ["All articles", "Data Case Studies", "Business Analytics", "Data Visualization", "SQL & Python", "Learning & Career"];

const artworkByKind = {
  city: {
    title: "Urban indicators",
    rows: [["Green space", 78], ["Transit", 61], ["Air quality", 46]],
  },
  segments: {
    title: "Customer profiles",
    rows: [["Repeat", 74], ["Occasional", 51], ["New", 34]],
  },
  story: {
    title: "A chart is a choice",
    steps: ["Question", "Pattern", "Meaning"],
  },
  toolkit: {
    title: "A small query",
    code: ["SELECT order_month,", "       SUM(revenue)", "FROM sample_orders", "GROUP BY 1;"],
  },
  retail: {
    title: "Retail pulse",
    rows: [["Product mix", 69], ["Monthly trend", 56], ["Region", 42]],
  },
  journey: {
    title: "Learning in practice",
    steps: ["Explore", "Build", "Reflect"],
  },
};

function ArticleArtwork({ kind }) {
  const artwork = artworkByKind[kind] || artworkByKind.city;

  return (
    <div className={`note-art note-art-${kind}`} role="img" aria-label={`${artwork.title}, illustrative sample artwork`}>
      <div className="note-art-heading">{artwork.title}</div>
      {artwork.code ? (
        <pre className="note-art-code">{artwork.code.map((line) => <span key={line}>{line}</span>)}</pre>
      ) : artwork.steps ? (
        <div className="note-art-sequence">{artwork.steps.map((step) => <span key={step}>{step}</span>)}</div>
      ) : (
        <div className="note-art-rows">
          {artwork.rows.map(([label, width]) => (
            <div className="note-art-row" key={label}>
              <span>{label}</span>
              <span className="note-art-track"><i style={{ width: `${width}%` }} /></span>
            </div>
          ))}
        </div>
      )}
      <span className="note-art-caption">Illustrative sample</span>
    </div>
  );
}

function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <Link href={`/blog/${article.slug}`} className="article-card-link">
        <div className="card-art">
          {article.image ? (
            <Image src={article.image} alt={`${article.title} sample artwork`} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 36vw" />
          ) : (
            <ArticleArtwork kind={article.artwork} />
          )}
        </div>
        <div className="card-copy">
          <div className="card-meta-line"><span>{article.category}</span><span>Sample draft</span></div>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <div className="card-footer">
            <span>{article.date || article.readingTime}</span>
            <span className="card-read">Read article <ArrowUpRight size={15} /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function BlogHome({ articles, author }) {
  const [activeCategory, setActiveCategory] = useState("All articles");
  const [query, setQuery] = useState("");
  const featured = articles.find((article) => article.featured) || articles[0];
  const visibleArticles = useMemo(() => articles.filter((article) => {
    const matchesCategory = activeCategory === "All articles" || article.category === activeCategory;
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || [article.title, article.excerpt, article.description, article.category, ...(article.tags || [])].join(" ").toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  }), [articles, activeCategory, query]);
  const cardArticles = visibleArticles.filter((article) => article.slug !== featured?.slug || activeCategory !== "All articles" || query.trim());

  return (
    <div className="blog-shell">
      <header className="blog-masthead">
        <Link href="/blog" className="blog-brand"><span>@</span>databykomal</Link>
        <nav className="blog-masthead-right" aria-label="Blog navigation">
          <Link href="/blog" aria-current="page">Home</Link>
          <a href="#articles">Articles</a>
          <a href="#about-author">About</a>
          <Link href="/" className="blog-portfolio-link">Portfolio <ArrowUpRight size={14} /></Link>
        </nav>
      </header>

      <section className="blog-hero" aria-labelledby="blog-title">
        <div className="blog-hero-heading">
          <p className="blog-kicker">A data journal by Komal Harshita</p>
          <h1 id="blog-title">@databykomal</h1>
          <p className="blog-tagline">Finding stories hidden in data.</p>
        </div>
        <div className="blog-hero-note">
          <p>Welcome to my corner of the internet: a place to explore datasets, notice patterns, and make sense of what the numbers are saying.</p>
          <a href="#articles" className="text-link">Browse the journal <ArrowRight size={15} /></a>
        </div>
      </section>

      {featured && (
        <section className="featured-block" aria-labelledby="featured-title">
          <div className="section-heading-row featured-heading">
            <h2>On the desk</h2>
            <span>Featured sample</span>
          </div>
          <article className="featured-card">
            <div className="featured-copy">
              <div className="feature-meta"><span>{featured.category}</span><span>Sample draft</span></div>
              <h3 id="featured-title">{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <div className="featured-footer">
                <span>{featured.date || "Unpublished sample"}</span>
                <span>{featured.readingTime}</span>
                <Link href={`/blog/${featured.slug}`} className="featured-link">Read the case study <ArrowRight size={15} /></Link>
              </div>
            </div>
            <Link href={`/blog/${featured.slug}`} className="featured-art" aria-label={`Read ${featured.title}`}>
              <Image
                src={featured.image || "/project-sustainability.png"}
                alt={`${featured.title}, illustrative sample dashboard`}
                fill
                priority
                sizes="(max-width: 760px) 100vw, 48vw"
              />
              <span className="cover-caption">Illustrative dashboard · fictional sample</span>
            </Link>
          </article>
        </section>
      )}

      <section className="blog-section" id="articles" aria-labelledby="articles-title">
        <div className="section-heading-row articles-heading">
          <div>
            <h2 id="articles-title">The notebook</h2>
            <p>Case studies, visual notes, and things I&apos;m learning.</p>
          </div>
          <label className="search-box">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" />
          </label>
        </div>
        <div className="category-rail" aria-label="Filter articles by category">
          {categories.map((category) => (
            <button key={category} className="category-chip" type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </div>
        {cardArticles.length ? (
          <div className="article-grid">{cardArticles.map((article) => <ArticleCard article={article} key={article.slug} />)}</div>
        ) : (
          <p className="empty-results" role="status">No articles match that search. Try another topic or category.</p>
        )}
      </section>

      <section className="author-panel" id="about-author" aria-labelledby="author-panel-title">
        <div className="author-copy">
          <p className="blog-kicker">About the author</p>
          <h2 id="author-panel-title">Komal Harshita</h2>
          <p>Computer Science Engineering student and aspiring Data Analyst. I enjoy exploring datasets, finding patterns, building dashboards, and communicating insights through data storytelling. This is where I document my experiments, projects, and what I learn along the way.</p>
        </div>
        <div className="author-links">
          <a href={author.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          <a href={author.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </div>
      </section>

      <section className="newsletter-panel" aria-labelledby="newsletter-title">
        <div><p className="blog-kicker">Occasional notes</p><h2 id="newsletter-title">A little more signal in your inbox.</h2><p>Newsletter sign-ups aren&apos;t open yet.</p></div>
        <span className="newsletter-coming">Coming soon</span>
      </section>

      <footer className="blog-footer">
        <Link href="/blog">@databykomal</Link>
        <span>Made with curiosity and a little love for data.</span>
        <div><a href={author.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={author.links.github} target="_blank" rel="noreferrer">GitHub</a><Link href="/">Portfolio</Link></div>
      </footer>
    </div>
  );
}

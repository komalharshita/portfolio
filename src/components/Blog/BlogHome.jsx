"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Search } from "lucide-react";
import { motion } from "framer-motion";

const categories = ["All Articles", "Data Case Studies", "Business Analytics", "Data Visualization", "SQL & Python", "Learning & Career"];
const bars = [34, 52, 42, 76, 60, 88, 48, 70, 96, 59, 80];

function Artwork({ kind = "city" }) {
  const labels = {
    city: ["GREEN", "TRANSIT", "AIR", "ACCESS"],
    segments: ["STEADY", "OCCASIONAL", "NEW", "RETURN"],
    story: ["COMPARE", "FOLLOW", "DISTRIBUTE", "EXPLAIN"],
    toolkit: ["QUERY", "CLEAN", "CHECK", "SHARE"],
    retail: ["MONTHLY", "PRODUCT", "REGION", "MARGIN"],
    journey: ["ASK", "EXPLORE", "BUILD", "REFLECT"],
  };
  return (
    <div className="artwork-chart" aria-label={`Illustrative data artwork for ${kind}`}>
      <div className="artwork-head"><span>FIELD NOTES / {kind.toUpperCase()}</span><span>ILLUSTRATIVE</span></div>
      <div className="artwork-bars" aria-hidden="true">
        {bars.map((height, index) => <i key={`${kind}-${index}`} style={{ "--bar-height": `${Math.min(100, height + ((index + kind.length) % 4) * 4)}%` }} />)}
      </div>
      <div className="artwork-footer"><span>{labels[kind]?.[0]}</span><span>{labels[kind]?.[1]}</span><span>{labels[kind]?.[2]}</span><span>{labels[kind]?.[3]}</span></div>
    </div>
  );
}

function ArticleCard({ article }) {
  return (
    <Link href={`/blog/${article.slug}`} className="article-card">
      <div className="card-art"><Artwork kind={article.artwork} /></div>
      <div className="card-copy">
        <div className="card-badges"><span className="article-category">{article.category}</span><span className="sample-badge">Sample draft</span></div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <div className="card-footer"><span>{article.date || "No publication date"} · {article.readingTime}</span><span className="card-read">Read more <ArrowUpRight size={14} /></span></div>
      </div>
    </Link>
  );
}

export default function BlogHome({ articles, author }) {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [query, setQuery] = useState("");
  const featured = articles.find((article) => article.featured) || articles[0];
  const visibleArticles = useMemo(() => articles.filter((article) => {
    const matchesCategory = activeCategory === "All Articles" || article.category === activeCategory;
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || [article.title, article.excerpt, article.description, article.category, ...(article.tags || [])].join(" ").toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  }), [articles, activeCategory, query]);
  const cardArticles = visibleArticles.filter((article) => article.slug !== featured?.slug || activeCategory !== "All Articles" || query.trim());

  return (
    <div className="blog-shell">
      <header className="blog-masthead">
        <Link href="/blog" className="blog-brand"><span>@</span>databykomal</Link>
        <nav className="blog-masthead-right" aria-label="Blog navigation">
          <Link href="/blog">Home</Link>
          <a href="#articles">Articles</a>
          <a href="#about-author">About</a>
          <Link href="/" className="blog-portfolio-link">Portfolio <ArrowUpRight size={14} /></Link>
        </nav>
      </header>

      <section className="blog-hero" aria-labelledby="blog-title">
        <div className="blog-hero-copy">
          <span className="blog-kicker">An independent data journal</span>
          <h1 id="blog-title">@databykomal</h1>
          <p className="blog-tagline">Finding stories hidden in data.</p>
          <p className="blog-intro">Welcome to my little corner of the internet, where I explore datasets, uncover patterns, experiment with visualizations, and turn numbers into meaningful stories.</p>
          <div className="blog-hero-actions"><a className="blog-cta" href="#articles">Explore the journal <ArrowDown size={15} /></a><Link href="/" className="quiet-link">Meet me on my portfolio <ArrowRight size={14} /></Link></div>
        </div>
        <div className="hero-art" aria-label="Decorative illustrative bar chart">
          <div className="hero-grid-card">
            <div className="hero-grid-head"><span>EXPLORATION_001</span><strong>signal / noise</strong></div>
            <div className="hero-chart" aria-hidden="true">{bars.slice(0, 8).map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            <div className="hero-chart-labels"><span>OBSERVE</span><span>QUESTION</span><span>DISCOVER</span></div>
          </div>
        </div>
      </section>

      {featured && <section className="featured-block" aria-labelledby="featured-title">
        <div className="section-kicker"><span className="eyebrow">The opening story · Sample draft</span></div>
        <article className="featured-card">
          <div className="featured-copy">
            <span className="article-category">{featured.category}</span>
            <h2 id="featured-title">{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <div className="featured-meta"><span>{featured.date || "Sample article · no publication date"}</span><span className="meta-dot" /><span className="meta-reading"><Clock3 size={14} /> {featured.readingTime}</span></div>
            <Link href={`/blog/${featured.slug}`} className="featured-link">Read the story <ArrowRight size={15} /></Link>
          </div>
          <div className="featured-art"><Artwork kind={featured.artwork} /></div>
        </article>
      </section>}

      <section className="blog-section" id="articles" aria-labelledby="articles-title">
        <div className="section-heading-row">
          <div><div className="browse-kicker"><span className="eyebrow">Browse the notebook</span><motion.span className="draft-count" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>{String(articles.length).padStart(2, "0")} sample drafts</motion.span></div><h2 id="articles-title">Stories, studies & experiments</h2></div>
          <label className="search-box"><Search size={16} aria-hidden="true" /><span className="sr-only">Search articles</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the journal" /></label>
        </div>
        <div className="category-rail" aria-label="Filter articles by category">
          {categories.map((category) => <button key={category} className="category-chip" type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </div>
        {cardArticles.length ? <div className="article-grid">{cardArticles.map((article) => <motion.div key={article.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}><ArticleCard article={article} /></motion.div>)}</div> : <p className="empty-results" role="status">No articles match that search. Try another topic or category.</p>}
      </section>

      <section className="author-panel" id="about-author" aria-labelledby="author-panel-title">
        <div className="author-mark" aria-hidden="true">K</div>
        <div><span className="eyebrow">Behind the notebook</span><h2 id="author-panel-title">Komal Harshita</h2><p>Computer Science Engineering student and aspiring Data Analyst. I enjoy exploring datasets, finding patterns, building dashboards, and communicating insights through data storytelling. This blog is where I document my experiments, projects, and everything I learn along the way.</p></div>
        <div className="author-links"><a href={author.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={author.links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div>
      </section>

      <section className="newsletter-panel" aria-labelledby="newsletter-title">
        <div><span className="eyebrow">Letters from the data desk</span><h2 id="newsletter-title">A little more signal in your inbox.</h2><p>Newsletter sign-ups are not open yet. Check back when the journal is ready to send.</p></div>
        <span className="newsletter-coming">Coming soon</span>
      </section>

      <footer className="blog-footer"><Link href="/blog">@databykomal</Link><span>Made with curiosity and a little love for data.</span><a href={author.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={author.links.github} target="_blank" rel="noreferrer">GitHub</a><Link href="/">Portfolio home</Link></footer>
    </div>
  );
}

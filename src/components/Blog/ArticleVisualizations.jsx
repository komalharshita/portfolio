"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import hljs from "highlight.js/lib/core";
import sql from "highlight.js/lib/languages/sql";
import python from "highlight.js/lib/languages/python";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

hljs.registerLanguage("sql", sql);
hljs.registerLanguage("python", python);

const cityData = [
  { city: "Aster", green: 72, transit: 61, access: 68 },
  { city: "Lumen", green: 54, transit: 83, access: 74 },
  { city: "Morrow", green: 66, transit: 57, access: 81 },
  { city: "Vale", green: 81, transit: 71, access: 59 },
];
const segmentData = [
  { segment: "Steady", frequency: 7, orderValue: 48 },
  { segment: "Occasional", frequency: 3, orderValue: 76 },
  { segment: "New", frequency: 2, orderValue: 42 },
];
const retailMonthly = [
  { month: "Jan", revenue: 38 }, { month: "Feb", revenue: 44 }, { month: "Mar", revenue: 41 },
  { month: "Apr", revenue: 57 }, { month: "May", revenue: 52 }, { month: "Jun", revenue: 68 },
];
const retailRegions = [
  { region: "North", sales: 64 }, { region: "Central", sales: 52 }, { region: "Coastal", sales: 73 }, { region: "South", sales: 45 },
];
const palette = { pink: "#e7a9d0", lilac: "#c6a6ed", mauve: "#9f75bc" };

function ChartFrame({ title, note, children }) {
  return <section className="article-viz-wrap"><h3 className="article-viz-title">{title}</h3><p className="article-viz-subtitle">{note}</p><div className="article-viz-panel">{children}</div></section>;
}

function SampleTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return <div style={{ border: "1px solid rgba(229,190,239,.24)", borderRadius: 8, background: "#20152a", color: "#f6e8f7", padding: "8px 10px", fontSize: 12 }}><strong>{label}</strong>{payload.map((item) => <div key={item.dataKey} style={{ color: item.color }}>{item.name}: {item.value} (sample)</div>)}</div>;
}

function CityCharts() {
  return <>
    <ChartFrame title="Sustainability score comparison" note="Fictional city labels and invented scores · hover for sample values">
      <ResponsiveContainer width="100%" height="100%"><BarChart data={cityData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="rgba(220,190,235,.1)" vertical={false} /><XAxis dataKey="city" tickLine={false} axisLine={false} /><YAxis domain={[0, 100]} tickLine={false} axisLine={false} /><Tooltip content={<SampleTooltip />} /><Legend /><Bar dataKey="green" name="Green cover" fill={palette.pink} radius={[4, 4, 0, 0]} /><Bar dataKey="transit" name="Transit access" fill={palette.lilac} radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
    </ChartFrame>
    <ChartFrame title="Indicator relationship matrix" note="Illustrative correlation coefficients only; no real dataset is represented">
      <div className="heatmap-grid" role="img" aria-label="Illustrative heatmap showing correlations between green cover, transit, air, and access. Values are fictional.">
        {["", "Green", "Transit", "Access", "Green", "1.00", "0.62", "0.38", "Transit", "0.62", "1.00", "0.54", "Access", "0.38", "0.54", "1.00"].map((item, index) => {
          const value = Number(item);
          const isLabel = index < 4 || index % 4 === 0;
          return <div key={`${item}-${index}`} className={isLabel ? "heat-label" : "heat-cell"} style={isLabel ? undefined : { background: `rgba(214, 145, 211, ${0.12 + value * 0.46})` }}>{item}</div>;
        })}
      </div>
    </ChartFrame>
    <ChartFrame title="City-level performance comparison" note="Separate dimensions keep the trade-offs visible">
      <ResponsiveContainer width="100%" height="100%"><BarChart data={cityData} layout="vertical" margin={{ top: 0, right: 12, left: 10, bottom: 0 }}><CartesianGrid stroke="rgba(220,190,235,.1)" horizontal={false} /><XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} /><YAxis dataKey="city" type="category" tickLine={false} axisLine={false} width={55} /><Tooltip content={<SampleTooltip />} /><Bar dataKey="access" name="Service access" fill={palette.mauve} radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer>
    </ChartFrame>
  </>;
}

function SegmentCharts() {
  return <ChartFrame title="Purchase behavior by sample segment" note="Fictional segment averages · no real customer information">
    <ResponsiveContainer width="100%" height="100%"><BarChart data={segmentData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="rgba(220,190,235,.1)" vertical={false} /><XAxis dataKey="segment" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip content={<SampleTooltip />} /><Legend /><Bar dataKey="frequency" name="Orders / sample period" fill={palette.pink} radius={[4, 4, 0, 0]} /><Bar dataKey="orderValue" name="Average order index" fill={palette.lilac} radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
  </ChartFrame>;
}

function RetailCharts() {
  return <>
    <ChartFrame title="Monthly revenue trend" note="Invented sample revenue index · not currency or actual retail results">
      <ResponsiveContainer width="100%" height="100%"><LineChart data={retailMonthly} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="rgba(220,190,235,.1)" vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip content={<SampleTooltip />} /><Line dataKey="revenue" name="Revenue index" stroke={palette.pink} strokeWidth={3} dot={{ r: 4, fill: palette.pink }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer>
    </ChartFrame>
    <ChartFrame title="Regional sample comparison" note="Invented regional sales index; denominators are not represented">
      <ResponsiveContainer width="100%" height="100%"><BarChart data={retailRegions} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="rgba(220,190,235,.1)" vertical={false} /><XAxis dataKey="region" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip content={<SampleTooltip />} /><Bar dataKey="sales" name="Sales index" fill={palette.lilac} radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer>
    </ChartFrame>
  </>;
}

function CopyableSnippet({ example }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const highlightedCode = hljs.highlight(example.code, { language: example.language }).value;

  return (
    <section className="code-example">
      <div className="code-example-head"><div><span>{example.language}</span><strong>{example.title}</strong></div><button type="button" onClick={copyCode} aria-label={copied ? "Code copied" : `Copy ${example.language} code`}><>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}</></button></div>
      <pre><code className={`hljs language-${example.language}`} dangerouslySetInnerHTML={{ __html: highlightedCode }} /></pre>
    </section>
  );
}

function ToolkitWorkflow() {
  const steps = ["Ask", "Query", "Clean", "Validate", "Explain"];
  return <section className="article-viz-wrap"><h3 className="article-viz-title">A repeatable analysis loop</h3><p className="article-viz-subtitle">A compact sample workflow—not a required linear process.</p><div className="workflow-ribbon">{steps.map((step, index) => <div className="workflow-step" key={step}><span>{step}</span>{index < steps.length - 1 && <span className="workflow-arrow" aria-hidden="true">→</span>}</div>)}</div></section>;
}

export default function ArticleVisualizations({ artwork, codeExamples = [], mode = "details" }) {
  if (mode === "cover") {
    return <div className="artwork-chart"><div className="artwork-head"><span>FIELD NOTES / {artwork?.toUpperCase()}</span><span>ILLUSTRATIVE</span></div><div className="artwork-bars" aria-hidden="true">{[35, 61, 48, 83, 70, 94, 55, 76, 88].map((height, index) => <i key={index} style={{ "--bar-height": `${height}%` }} />)}</div><div className="artwork-footer"><span>OBSERVE</span><span>COMPARE</span><span>QUESTION</span><span>INTERPRET</span></div></div>;
  }
  if (artwork === "city") return <CityCharts />;
  if (artwork === "segments") return <SegmentCharts />;
  if (artwork === "retail") return <RetailCharts />;
  if (artwork === "toolkit") return <><ToolkitWorkflow />{codeExamples.map((example) => <CopyableSnippet key={example.title} example={example} />)}</>;
  return null;
}

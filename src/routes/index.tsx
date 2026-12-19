import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Clock3,
  Eye,
  Lightbulb,
  Play,
  Plus,
  Sparkles,
  UsersRound,
  Youtube,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Creator Studio — YouTube overview" },
      {
        name: "description",
        content: "A calm, AI-powered workspace for YouTube analytics, Shorts, and your next ideas.",
      },
      { property: "og:title", content: "Creator Studio — YouTube overview" },
      {
        property: "og:description",
        content: "A calm, AI-powered workspace for YouTube analytics, Shorts, and your next ideas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const retentionData = [
  { second: 0, viewers: 100 },
  { second: 5, viewers: 91 },
  { second: 10, viewers: 84 },
  { second: 15, viewers: 77 },
  { second: 20, viewers: 72 },
  { second: 25, viewers: 68 },
  { second: 30, viewers: 64 },
  { second: 35, viewers: 61 },
  { second: 40, viewers: 58 },
  { second: 45, viewers: 55 },
  { second: 50, viewers: 52 },
  { second: 55, viewers: 50 },
  { second: 60, viewers: 48 },
];

const shorts = [
  {
    rank: "01",
    title: "The 3-second camera trick",
    views: "428.6K",
    viewed: "78% watched",
    tone: "peach",
    cover: "POV: one tiny change",
  },
  {
    rank: "02",
    title: "A desk setup under $30",
    views: "236.1K",
    viewed: "72% watched",
    tone: "lilac",
    cover: "little upgrades, big focus",
  },
  {
    rank: "03",
    title: "Stop doing this in the morning",
    views: "129.4K",
    viewed: "69% watched",
    tone: "blue",
    cover: "your 10-minute reset",
  },
  {
    rank: "04",
    title: "My easiest editing shortcut",
    views: "84.2K",
    viewed: "64% watched",
    tone: "yellow",
    cover: "edit faster today",
  },
];

type Idea = { id: number; text: string; done: boolean };

const startingIdeas: Idea[] = [
  { id: 1, text: "Show the before-and-after in the first second", done: false },
  { id: 2, text: "Try a 20-second desk reset with voiceover", done: false },
  { id: 3, text: "Turn the camera trick into a 3-part series", done: true },
];

function Index() {
  const [ideas, setIdeas] = useState(startingIdeas);
  const [draft, setDraft] = useState("");

  function addIdea(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const nextId = ideas.reduce((max, idea) => Math.max(max, idea.id), 0) + 1;
    setIdeas((current) => [{ id: nextId, text, done: false }, ...current]);
    setDraft("");
  }

  function toggleIdea(id: number) {
    setIdeas((current) =>
      current.map((idea) => (idea.id === id ? { ...idea, done: !idea.done } : idea)),
    );
  }

  return (
    <div className="dashboard-app" id="overview">
      <aside className="sidebar">
        <a className="brand-lockup" href="#overview" aria-label="Creator Studio home">
          <span className="brand-icon"><Play size={16} fill="currentColor" strokeWidth={0} /></span>
          <span className="brand-copy">
            <strong>Creator Studio</strong>
            <small>your YouTube co-pilot</small>
          </span>
        </a>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item nav-item-active" href="#overview" aria-current="page">
            <span className="nav-icon"><Eye size={18} /></span> Overview
          </a>
          <a className="nav-item" href="#shorts">
            <span className="nav-icon"><Play size={18} /></span> Top Shorts
            <span className="nav-count">4</span>
          </a>
          <a className="nav-item" href="#ideas">
            <span className="nav-icon"><Lightbulb size={18} /></span> Idea notebook
          </a>
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-sample-note">
          <span className="sample-note-icon"><Sparkles size={16} /></span>
          <strong>Your creative sidekick</strong>
          <p>Spot what’s working and keep your next idea close.</p>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">SK</div>
          <div className="profile-text"><strong>Shubham Kumar</strong><small>Sample channel</small></div>
          <CircleHelp size={17} className="profile-help" aria-hidden="true" />
        </div>
      </aside>

      <div className="mobile-topbar">
        <a className="brand-lockup" href="#overview" aria-label="Creator Studio home">
          <span className="brand-icon"><Play size={15} fill="currentColor" strokeWidth={0} /></span>
          <span className="brand-copy"><strong>Creator Studio</strong></span>
        </a>
        <div className="profile-avatar profile-avatar-small" aria-label="Shubham Kumar">SK</div>
      </div>

      <main className="main-content">
        <div className="mobile-greeting">Good to see you, Shubham <span>✦</span></div>
        <header className="page-header">
          <div>
            <div className="eyebrow">YOUR CHANNEL AT A GLANCE</div>
            <h1>Overview</h1>
            <p className="header-subtitle">Here’s what’s happening with your videos.</p>
          </div>
          <div className="header-actions">
            <span className="date-pill"><span className="date-dot" /> Last 28 days <span className="date-chevron">⌄</span></span>
            <div className="header-avatar">SK</div>
          </div>
        </header>

        <div className="sample-banner" role="note">
          <Sparkles size={15} aria-hidden="true" />
          <span>Sample analytics</span>
          <span className="banner-separator">·</span>
          <span>Connect YouTube to see your channel’s real numbers</span>
        </div>

        <section className="metrics-grid" aria-label="Last 28 days channel metrics">
          <article className="metric-card metric-views">
            <div className="metric-topline"><span className="metric-icon"><Eye size={17} /></span><span className="metric-label">Views</span><span className="metric-period">28 days</span></div>
            <div className="metric-value">1.28M</div>
            <div className="metric-foot"><span className="metric-change"><ArrowUpRight size={14} /> 18.4%</span><span>vs. previous 28 days</span></div>
            <div className="metric-sparkline sparkline-views" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
          <article className="metric-card metric-watch">
            <div className="metric-topline"><span className="metric-icon"><Clock3 size={17} /></span><span className="metric-label">Watch time</span><span className="metric-period">28 days</span></div>
            <div className="metric-value">8.6K <small>hrs</small></div>
            <div className="metric-foot"><span className="metric-change"><ArrowUpRight size={14} /> 12.8%</span><span>vs. previous 28 days</span></div>
            <div className="metric-sparkline sparkline-watch" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
          <article className="metric-card metric-subs">
            <div className="metric-topline"><span className="metric-icon"><UsersRound size={17} /></span><span className="metric-label">Subscribers</span><span className="metric-period">Net change</span></div>
            <div className="metric-value">+2,418</div>
            <div className="metric-foot"><span className="metric-change"><ArrowUpRight size={14} /> 9.2%</span><span>vs. previous 28 days</span></div>
            <div className="metric-sparkline sparkline-subs" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
        </section>

        <section className="insight-card" aria-label="Sample AI insight">
          <div className="insight-mark"><Sparkles size={18} /></div>
          <div className="insight-content">
            <div className="insight-title">A little insight for your next Short <span className="ai-tag">AI NOTE</span></div>
            <p>Your viewers stick around longest when the payoff comes early. Try opening with the result, then show how you got there.</p>
          </div>
          <span className="insight-evidence">Based on your top Shorts</span>
        </section>

        <section className="content-grid">
          <article className="panel retention-panel" aria-labelledby="retention-title">
            <div className="panel-heading">
              <div>
                <div className="section-kicker">KEEP THEM WATCHING</div>
                <h2 id="retention-title">Audience retention</h2>
                <p className="panel-description">The average viewer is still watching</p>
              </div>
              <span className="average-retention"><strong>64%</strong><span>avg. viewed</span></span>
            </div>
            <div className="retention-chart" role="img" aria-label="Audience retention decreases gradually from 100 percent at the start to 48 percent at 60 seconds">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={retentionData} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="retentionFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.17} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="3 5" />
                  <XAxis dataKey="second" type="number" domain={[0, 60]} ticks={[0, 15, 30, 45, 60]} tickFormatter={(value: number) => `${value}s`} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} dy={9} />
                  <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(value: number) => `${value}%`} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} width={47} />
                  <Tooltip formatter={(value) => [`${value}%`, "Still watching"]} labelFormatter={(value) => `${value}s into the Short`} contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", boxShadow: "var(--shadow-soft)", fontSize: 12 }} />
                  <Area type="monotone" dataKey="viewers" stroke="none" fill="url(#retentionFill)" isAnimationActive={false} />
                  <Line type="monotone" dataKey="viewers" stroke="var(--chart-1)" strokeWidth={3} dot={false} activeDot={{ r: 5, fill: "var(--chart-1)", stroke: "var(--card)", strokeWidth: 3 }} isAnimationActive={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-caption"><span><i className="legend-dot" /> Average retention across your top Shorts</span><span>Sample data</span></div>
          </article>

          <article className="panel shorts-panel" id="shorts" aria-labelledby="shorts-title">
            <div className="panel-heading shorts-heading">
              <div>
                <div className="section-kicker">WHAT’S RESONATING</div>
                <h2 id="shorts-title">Top Shorts</h2>
              </div>
              <span className="shorts-period">Last 28 days</span>
            </div>
            <div className="shorts-list">
              {shorts.map((short) => (
                <div className="short-row" key={short.rank}>
                  <div className={`short-cover cover-${short.tone}`} aria-label={`Short thumbnail: ${short.cover}`}>
                    <span className="cover-rank">{short.rank}</span>
                    <span className="cover-copy">{short.cover}</span>
                    <span className="cover-play"><Play size={11} fill="currentColor" strokeWidth={0} /></span>
                  </div>
                  <div className="short-info">
                    <strong>{short.title}</strong>
                    <span>{short.viewed}</span>
                  </div>
                  <div className="short-views"><strong>{short.views}</strong><small>views</small></div>
                </div>
              ))}
            </div>
            <div className="shorts-footer"><Youtube size={15} /><span>Shorts performance · sample data</span></div>
          </article>
        </section>

        <section className="panel ideas-panel" id="ideas" aria-labelledby="ideas-title">
          <div className="ideas-header">
            <div className="ideas-title-wrap">
              <span className="ideas-icon"><Lightbulb size={19} /></span>
              <div>
                <div className="section-kicker">SAVE IT BEFORE IT’S GONE</div>
                <h2 id="ideas-title">Next Shorts ideas</h2>
              </div>
            </div>
            <span className="ideas-count">{ideas.filter((idea) => !idea.done).length} to try</span>
          </div>
          <p className="ideas-helper">Jot down a hook, a format, or that idea you thought of in the shower.</p>
          <form className="idea-form" onSubmit={addIdea}>
            <input aria-label="Write a Shorts idea" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write your next idea…" />
            <button type="submit" className="add-idea-button" disabled={!draft.trim()}><Plus size={16} /><span>Add idea</span></button>
          </form>
          <ul className="idea-list">
            {ideas.map((idea) => (
              <li className={idea.done ? "idea-item idea-done" : "idea-item"} key={idea.id}>
                <button className="idea-check" type="button" aria-label={idea.done ? `Mark ${idea.text} as not done` : `Mark ${idea.text} as done`} onClick={() => toggleIdea(idea.id)}>{idea.done && <Check size={13} />}</button>
                <span>{idea.text}</span>
                {idea.id > 3 && <span className="new-idea-tag">NEW</span>}
              </li>
            ))}
          </ul>
          <div className="ideas-footnote"><Sparkles size={13} /> Ideas are saved in this session for now.</div>
        </section>

        <footer className="page-footer"><span>Made for your next good idea.</span><span>Creator Studio <span className="footer-spark">✦</span></span></footer>
      </main>

      <nav className="mobile-nav" aria-label="Main navigation">
        <a className="mobile-nav-item mobile-nav-active" href="#overview" aria-current="page"><Eye size={18} /><span>Overview</span></a>
        <a className="mobile-nav-item" href="#shorts"><Play size={18} /><span>Top Shorts</span></a>
        <a className="mobile-nav-item" href="#ideas"><Lightbulb size={18} /><span>Ideas</span></a>
      </nav>
    </div>
  );
}
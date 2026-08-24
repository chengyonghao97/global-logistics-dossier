import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { englishCompanySummaries } from "../../../../data/company-english-summaries";
import { quickProfiles } from "../../../../data/quick-profiles";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const profile = englishCompanySummaries[slug];
  const quickProfile = quickProfiles[slug];
  if (!profile && !quickProfile) return {};
  const name = profile?.name ?? quickProfile.englishName;
  const thesis = profile?.thesis ?? quickProfile.english.thesis;
  const title = `${name} Research Summary | Logistics Dossier`;
  return { title, description: thesis, openGraph: { title, description: thesis, images: [] }, twitter: { title, description: thesis, images: [] } };
}

function QuickEnglishProfile({ slug }: { slug: string }) {
  const source = quickProfiles[slug];
  if (!source) notFound();
  const profile = source.english;
  return (
    <main className={`profile-page en-profile ${source.accent}`}>
      <header className="profile-nav"><Link className="brand" href="/" aria-label="Return to the company archive"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>COMPANY RESEARCH ARCHIVE</small></span></Link><div className="profile-nav-actions"><Link href={`/companies/${slug}`}>中文 · 研究档案</Link><Link className="back-link" href="/">← Company archive</Link></div></header>
      <section className="profile-hero"><div className="profile-breadcrumb">ARCHIVE / {source.code} / ENGLISH RESEARCH SUMMARY</div><div className="profile-title-row"><div><p>{source.market}</p><h1>{source.englishName}</h1><span>{source.name} · {source.model}</span></div><div className="profile-seal">Public-source<br /><b>Research</b></div></div><p className="profile-thesis">{profile.thesis}</p><nav className="profile-jumps" aria-label="Summary navigation"><a href="#view">Research view</a><a href="#case">Case</a><a href="#watch">Watchlist</a><a href="#boundary">Boundary</a></nav></section>
      <section className="profile-section reading-section" id="view"><div className="profile-section-title"><span>01 / RESEARCH VIEW</span><h2>Research view</h2></div><div className="reading-lede"><p><b>Current stage</b>{profile.stage}.</p><p><b>Core view</b>{profile.thesis}</p></div><div className="key-figure-strip">{profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div></section>
      <section className="profile-section reading-section" id="case"><div className="profile-section-title"><span>02 / THE CASE</span><h2>Strengths and risks</h2></div><div className="verdict-grid"><div><h3>Core strengths</h3>{profile.strengths.map(([title, detail]) => <article key={title}><strong>{title}</strong><p>{detail}</p></article>)}</div><div><h3>Principal risks</h3>{profile.risks.map(([title, detail]) => <article key={title}><strong>{title}</strong><p>{detail}</p></article>)}</div></div></section>
      <section className="profile-section reading-section profile-watch" id="watch"><div className="profile-section-title"><span>03 / NEXT 12—36 MONTHS</span><h2>What to watch</h2></div><ol className="watch-list">{profile.watchlist.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</li>)}</ol></section>
      <section className="profile-boundary" id="boundary"><span>EDITORIAL STATUS</span><h2>Public-source research edition</h2><p>{profile.boundary}</p><div className="appendix-facts"><div><span>Dossier code</span><strong>{source.code}</strong></div><div><span>Version date</span><strong>2026-08-23</strong></div><div><span>Language status</span><strong>English summary</strong></div><div><span>Research status</span><strong>Not deep-audit closed</strong></div></div><footer><i />Official disclosures first; years, definitions and information gaps remain explicit.</footer></section>
      <footer className="profile-footer"><Link href="/">Browse other companies</Link><Link href={`/companies/${slug}`}>Read the Chinese dossier →</Link></footer>
    </main>
  );
}

export default async function EnglishCompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = englishCompanySummaries[slug];
  if (!profile && quickProfiles[slug]) return <QuickEnglishProfile slug={slug} />;
  if (!profile) notFound();

  return (
    <main className={`profile-page en-profile ${profile.accent}`}>
      <header className="profile-nav"><Link className="brand" href="/" aria-label="Return to the company archive"><span className="brand-mark">LD</span><span><strong>LOGISTICS DOSSIER</strong><small>VERIFIED COMPANY RESEARCH</small></span></Link><div className="profile-nav-actions"><Link href={`/companies/${slug}`}>中文 · 完整档案</Link><Link className="back-link" href="/">← Company archive</Link></div></header>
      <section className="profile-hero"><div className="profile-breadcrumb">ARCHIVE / {profile.code} / ENGLISH RESEARCH SUMMARY</div><div className="profile-title-row"><div><p>{profile.market}</p><h1>{profile.name}</h1><span>{profile.localName} · {profile.model}</span></div><div className="profile-seal">Research<br /><b>Verified</b></div></div><p className="profile-thesis">{profile.thesis}</p><nav className="profile-jumps" aria-label="Summary navigation"><a href="#view">Research view</a><a href="#case">Case</a><a href="#questions">Questions</a><a href="#watch">Watchlist</a><a href="#boundary">Boundary</a></nav></section>
      <section className="profile-section reading-section" id="view"><div className="profile-section-title"><span>01 / RESEARCH VIEW</span><h2>Research view</h2></div><div className="reading-lede"><p><b>Current stage</b>{profile.stage}.</p><p><b>Why it matters</b>{profile.why}</p></div><div className="key-figure-strip">{profile.metrics.map(([label, value, note]) => <div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div></section>
      <section className="profile-section reading-section" id="case"><div className="profile-section-title"><span>02 / THE CASE</span><h2>Strengths and risks</h2></div><div className="verdict-grid"><div><h3>Core strengths</h3>{profile.strengths.map(([title, detail]) => <article key={title}><strong>{title}</strong><p>{detail}</p></article>)}</div><div><h3>Principal risks</h3>{profile.risks.map(([title, detail]) => <article key={title}><strong>{title}</strong><p>{detail}</p></article>)}</div></div></section>
      <section className="profile-section reading-section" id="questions"><div className="profile-section-title"><span>03 / KEY QUESTIONS</span><h2>Questions that frame the dossier</h2></div><div className="research-questions">{profile.questions.map(([question, answer], index) => <article key={question}><span>Q{String(index + 1).padStart(2, "0")}</span><div><h4>{question}</h4><p>{answer}</p></div></article>)}</div></section>
      <section className="profile-section reading-section profile-watch" id="watch"><div className="profile-section-title"><span>04 / NEXT 12—36 MONTHS</span><h2>What to watch</h2></div><ol className="watch-list">{profile.watchlist.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</li>)}</ol></section>
      <section className="profile-boundary" id="boundary"><span>EDITORIAL STATUS</span><h2>Summary, not mechanical translation</h2><p>{profile.boundary}</p><div className="appendix-facts"><div><span>Dossier code</span><strong>{profile.code}</strong></div><div><span>Version date</span><strong>2026-08-21</strong></div><div><span>Language status</span><strong>English summary</strong></div><div><span>Chinese edition</span><strong>Full verified dossier</strong></div></div><footer><i />Facts, company statements, research calculations and information gaps remain separately labeled in the full dossier.</footer></section>
      <footer className="profile-footer"><Link href="/">Browse other companies</Link><Link href={`/companies/${slug}`}>Read the full Chinese dossier →</Link></footer>
    </main>
  );
}

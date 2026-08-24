"use client";

import { useMemo, useState } from "react";
import { catalogNetworkModes, catalogRegions, companyCatalog } from "../../data/company-catalog";

export function CompanyDirectory() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("全部地区");
  const [networkMode, setNetworkMode] = useState("全部模式");

  const companies = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase();
    return companyCatalog.filter((company) => {
      const matchesQuery = !keyword || [company.name, company.englishName, company.code, company.country, company.model, ...company.tags]
        .join(" ").toLocaleLowerCase().includes(keyword);
      return matchesQuery
        && (region === "全部地区" || company.region === region)
        && (networkMode === "全部模式" || company.networkMode === networkMode);
    });
  }, [networkMode, query, region]);

  return (
    <div className="directory-shell">
      <div className="directory-tools">
        <label className="directory-search"><span>搜索档案</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="公司、中英文名、代码或标签" type="search" /></label>
        <label><span>地区</span><select value={region} onChange={(event) => setRegion(event.target.value)}>{catalogRegions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span>网络模式</span><select value={networkMode} onChange={(event) => setNetworkMode(event.target.value)}>{catalogNetworkModes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <p><strong>{String(companies.length).padStart(2, "0")}</strong> / {String(companyCatalog.length).padStart(2, "0")} 家档案</p>
      </div>

      <div className="directory-head" aria-hidden="true"><span>公司 / 模式</span><span>理解要点</span><span>关键指标</span><span>档案语言</span></div>
      <div className="directory-list" aria-live="polite">
        {companies.map((company) => (
          <article className={`directory-row ${company.accent}`} key={company.id}>
            <div className="directory-identity"><span className="directory-index">{company.index}</span><div><small>{company.code} · {company.market}</small><h3>{company.name}</h3><p>{company.englishName} · {company.networkMode}</p><div className="card-tags">{company.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div>
            <div className="directory-thesis"><p>{company.thesis}</p><small>核心问题</small><strong>{company.question}</strong><em>更新 {company.updated} · {company.evidence}</em></div>
            <dl className="directory-metrics">{company.metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <div className="directory-languages">
              <a className="language-primary" href={`/companies/${company.id}`}><span>中文</span><small>完整档案</small><b>→</b></a>
              <a href={`/en/companies/${company.id}`}><span>English</span><small>{company.languages.en === "full" ? "Full dossier" : "Research summary"}</small><b>→</b></a>
            </div>
          </article>
        ))}
        {companies.length === 0 && <div className="directory-empty"><strong>没有匹配的公司档案</strong><p>可以尝试公司英文名、股票代码，或清除筛选条件。</p></div>}
      </div>
    </div>
  );
}

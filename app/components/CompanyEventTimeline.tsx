import { companyEvents } from "../../data/company-events";

export function CompanyEventTimeline({ slug, companyName }: { slug: string; companyName: string }) {
  const events = companyEvents[slug];
  if (!events) return null;

  return (
    <section className="company-events" aria-labelledby={`${slug}-events-title`}>
      <header className="company-events-heading">
        <div><span>KEY EVENTS / COMPANY EVOLUTION</span><h3 id={`${slug}-events-title`}>{companyName}的关键事件与公司演变</h3></div>
        <p>只保留改变控制权、业务边界、网络能力或经营模式的节点；事件后的第二段说明变化如何传导到公司。</p>
      </header>
      <div className="company-events-list">
        {events.map((item, index) => (
          <article key={`${item.year}-${item.title}`}>
            <div className="company-event-marker"><time>{item.year}</time><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="company-event-copy"><h4>{item.title}</h4><p>{item.event}</p><p className="company-event-impact">{item.impact}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

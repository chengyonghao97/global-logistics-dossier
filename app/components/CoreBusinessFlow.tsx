import { flowVisuals } from "../../data/flow-visuals";

export function CoreBusinessFlow({ slug, companyName }: { slug: string; companyName: string }) {
  const visual = flowVisuals[slug];
  if (!visual) return null;

  return (
    <section className="core-flow" aria-labelledby={`${slug}-flow-title`}>
      <header className="core-flow-header">
        <div><span>CORE BUSINESS FLOW / {visual.eyebrow}</span><h3 id={`${slug}-flow-title`}>{visual.title}</h3></div>
        <p>{visual.description}</p>
      </header>
      <div className="core-flow-board" role="img" aria-label={`${companyName}核心业务流程图：${visual.title}`}>
        {visual.lanes.map((lane, laneIndex) => (
          <div className="core-flow-lane" key={`${lane.label}-${laneIndex}`}>
            <strong className="core-flow-lane-label">{lane.label}</strong>
            <ol>
              {lane.nodes.map((node, nodeIndex) => <li key={`${node.title}-${nodeIndex}`}><span>{String(nodeIndex + 1).padStart(2, "0")}</span><div><h4>{node.title}</h4><p>{node.detail}</p></div></li>)}
            </ol>
          </div>
        ))}
      </div>
      <p className="core-flow-takeaway"><b>读图重点</b>{visual.takeaway}</p>
    </section>
  );
}

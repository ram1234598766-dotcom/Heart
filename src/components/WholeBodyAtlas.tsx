import { useMemo, useState } from "react";
import { BODY_MODEL_ASSETS, BODY_SYSTEMS, type BodyModelProfile, type BodySystemId } from "../data/wholeBodyCatalog";
import BodyModelCanvas from "./BodyModelCanvas";

export default function WholeBodyAtlas(): JSX.Element {
  const [profile, setProfile] = useState<BodyModelProfile>("female");
  const [systemId, setSystemId] = useState<BodySystemId>("skeletal");
  const system = useMemo(() => BODY_SYSTEMS.find(item => item.id === systemId)!, [systemId]);
  const asset = BODY_MODEL_ASSETS.find(item => item.profile === profile);
  return (
    <section className="whole-body-panel" aria-labelledby="whole-body-heading">
      <div className="whole-body-heading">
        <div><span className="eyebrow">WHOLE-BODY ANATOMY</span><h2 id="whole-body-heading">Explore the human body</h2>
          <p>Explore available anatomy models and study topics. Coverage differs by source; this is not yet a complete male-and-female whole-body atlas.</p></div>
        <span className="whole-body-status">OPEN-LICENSE MODEL PREVIEW</span>
      </div>
      <div className="body-profile-tabs" role="group" aria-label="Anatomical profile">
        <button className={profile === "female" ? "active" : ""} aria-pressed={profile === "female"} onClick={() => setProfile("female")}>Female anatomy</button>
        <button className={profile === "male" ? "active" : ""} aria-pressed={profile === "male"} onClick={() => setProfile("male")}>Male anatomy</button>
      </div>
      <div className="body-system-grid">
        <div className="body-model-column">
          {asset?.modelUrl ? <BodyModelCanvas url={asset.modelUrl} /> : <div className="body-model-placeholder">Model asset not configured.</div>}
          <div className="body-model-credit"><strong>{profile === "female" ? "Female reference atlas" : "Male skeletal atlas"}</strong><span>{asset?.scope}</span><small>{asset?.license} · {asset?.sourceVersion}</small><small>{asset?.attribution}</small>{asset?.sourceUrl && <a className="body-model-source" href={asset.sourceUrl} target="_blank" rel="noreferrer">View source and license ↗</a>}</div>
        </div>
        <nav className="body-system-list" aria-label="Body systems">
          {BODY_SYSTEMS.map(item => <button key={item.id} className={systemId === item.id ? "active" : ""} aria-pressed={systemId === item.id} onClick={() => setSystemId(item.id)}>{item.name}<span>›</span></button>)}
        </nav>
        <article className="body-system-detail" aria-live="polite">
          <span className="eyebrow">SYSTEM OVERVIEW</span><h3>{system.name}</h3><p>{system.summary}</p>
          <h4>Learning goals</h4><ul>{system.learningGoals.map(goal => <li key={goal}>{goal}</li>)}</ul>
          <div className="body-model-notice"><strong>Coverage note</strong><span>{profile === "male" && systemId !== "skeletal" ? "The currently loaded male asset is skeletal only; the selected system is not represented in this model yet." : profile === "female" ? "This female reference model is a trunk-focused set of structures, not a complete female body atlas." : "The male preview currently covers the skeletal system only. Other system assets are not loaded yet."}</span></div>
        </article>
      </div>
    </section>
  );
}

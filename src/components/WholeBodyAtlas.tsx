import { useMemo, useState } from "react";
import { BODY_MODEL_ASSETS, BODY_SYSTEMS, type BodyModelProfile, type BodySystemId } from "../data/wholeBodyCatalog";

export default function WholeBodyAtlas(): JSX.Element {
  const [profile, setProfile] = useState<BodyModelProfile>("female");
  const [systemId, setSystemId] = useState<BodySystemId>("skeletal");
  const system = useMemo(() => BODY_SYSTEMS.find(item => item.id === systemId)!, [systemId]);
  const asset = BODY_MODEL_ASSETS.find(item => item.profile === profile && item.source === "BodyParts3D");
  return (
    <section className="whole-body-panel" aria-labelledby="whole-body-heading">
      <div className="whole-body-heading">
        <div><span className="eyebrow">WHOLE-BODY ANATOMY</span><h2 id="whole-body-heading">Explore the human body</h2>
          <p>Browse learning topics across major body systems. The interactive whole-body model is being prepared separately from the heart model.</p></div>
        <span className="whole-body-status">MODEL ASSETS NOT YET INTEGRATED</span>
      </div>
      <div className="body-profile-tabs" role="group" aria-label="Anatomical profile">
        <button className={profile === "female" ? "active" : ""} aria-pressed={profile === "female"} onClick={() => setProfile("female")}>Female anatomy</button>
        <button className={profile === "male" ? "active" : ""} aria-pressed={profile === "male"} onClick={() => setProfile("male")}>Male anatomy</button>
      </div>
      <div className="body-system-grid">
        <nav className="body-system-list" aria-label="Body systems">
          {BODY_SYSTEMS.map(item => <button key={item.id} className={systemId === item.id ? "active" : ""} aria-pressed={systemId === item.id} onClick={() => setSystemId(item.id)}>{item.name}<span>›</span></button>)}
        </nav>
        <article className="body-system-detail" aria-live="polite">
          <span className="eyebrow">SYSTEM OVERVIEW</span><h3>{system.name}</h3><p>{system.summary}</p>
          <h4>Learning goals</h4><ul>{system.learningGoals.map(goal => <li key={goal}>{goal}</li>)}</ul>
          <div className="body-model-notice"><strong>{profile === "female" ? "Female" : "Male"} model: not available yet</strong><span>{asset?.status === "integrated" ? "Model is ready." : "A source-verified, web-optimized licensed model must be added before 3D exploration can be enabled."}</span></div>
        </article>
      </div>
    </section>
  );
}

import { useMemo, useState } from "react";
import { BODY_SYSTEMS, getBodyModel, MODEL_ATTRIBUTION, MODEL_SOURCE, type BodyModelProfile, type BodySystemId } from "../data/wholeBodyCatalog";
import BodyModelCanvas from "./BodyModelCanvas";

export default function WholeBodyAtlas(): JSX.Element {
 const [profile,setProfile]=useState<BodyModelProfile>("female");
 const [systemId,setSystemId]=useState<BodySystemId>("skeletal");
 const system=useMemo(()=>BODY_SYSTEMS.find(item=>item.id===systemId)!,[systemId]);
 const asset=getBodyModel(profile,systemId);
 return <section className="whole-body-panel" aria-labelledby="whole-body-heading">
  <div className="whole-body-heading"><div><span className="eyebrow">WHOLE-BODY ANATOMY</span><h2 id="whole-body-heading">Explore the human body</h2><p>Switch between licensed anatomical profiles and available system models. Each model covers one system, not a complete body.</p></div><span className="whole-body-status">OPEN-LICENSE 3D ATLAS</span></div>
  <div className="body-profile-tabs" role="group" aria-label="Anatomical profile">
   <button className={profile==="female"?"active":""} aria-pressed={profile==="female"} onClick={()=>setProfile("female")}>Female anatomy</button>
   <button className={profile==="male"?"active":""} aria-pressed={profile==="male"} onClick={()=>setProfile("male")}>Male anatomy</button>
  </div>
  <div className="body-system-grid"><div className="body-model-column">
   {asset?<BodyModelCanvas key={asset.url} url={asset.url}/>:<div className="body-model-placeholder">A verified model for this profile and system is not available in this source.</div>}
   <div className="body-model-credit"><strong>{asset?.label??`${system.name} model unavailable`}</strong><span>{asset?.scope??"Choose another system to view an available model."}</span><small>{MODEL_ATTRIBUTION}</small><a className="body-model-source" href={MODEL_SOURCE} target="_blank" rel="noreferrer">View model source and license ↗</a></div>
  </div>
  <nav className="body-system-list" aria-label="Body systems">{BODY_SYSTEMS.map(item=><button key={item.id} className={systemId===item.id?"active":""} aria-pressed={systemId===item.id} onClick={()=>setSystemId(item.id)}>{item.name}<span>›</span></button>)}</nav>
  <article className="body-system-detail" aria-live="polite"><span className="eyebrow">SYSTEM OVERVIEW</span><h3>{system.name}</h3><p>{system.summary}</p><h4>Learning goals</h4><ul>{system.learningGoals.map(goal=><li key={goal}>{goal}</li>)}</ul><div className="body-model-notice"><strong>Model coverage</strong><span>{asset?"This view loads the selected system's GLB only. It is not a complete whole-body model.":`No ${profile} ${system.name.toLowerCase()} model is available in the currently referenced licensed source.`}</span></div></article></div>
 </section>;
}

"use client";

type ActiveObject = { id?: string; title?: string; [key: string]: any };
type Props = {
  activeObject: ActiveObject;
  cardTitle: string; setCardTitle: (value: string) => void;
  serialNumber: string; setSerialNumber: (value: string) => void;
  variation: string; setVariation: (value: string) => void;
  grade: string; setGrade: (value: string) => void;
  certNumber: string; setCertNumber: (value: string) => void;
};
function valueFromActiveObject(activeObject: ActiveObject, keys: string[]) {
  for (const key of keys) if (activeObject[key]) return String(activeObject[key]);
  return "";
}
function isPlaceholderContext(activeObject: ActiveObject) {
  const id = String(activeObject?.id || activeObject?.Card_id || activeObject?.card_id || "").trim().toLowerCase();
  const title = String(activeObject?.Card_Title || activeObject?.Card_Title_Display || activeObject?.title || "").replace(/\s+/g, " ").trim().toLowerCase();
  return ["rpa-tracker-main-page", "rpa-tracker-home", "rpa-new-card", "new-rpa-card", "rpa-tracker-new-card", "missing-rpa-card", "rpa-missing-card"].includes(id) || ["rpa tracker main page", "rpa tracker home", "rpa new card", "new rpa card", "rpa tracker new card", "new card"].includes(title) || /^(?:missing rpa card|rpa missing card)(?:\s|$)/i.test(title);
}
export default function RPAProjectForm({activeObject, cardTitle, setCardTitle, serialNumber, setSerialNumber, variation, setVariation, grade, setGrade, certNumber, setCertNumber}: Props) {
  const activeTitle = valueFromActiveObject(activeObject, ["Card_Title_Display", "Card_Title", "title"]);
  const activeSerial = valueFromActiveObject(activeObject, ["Serial_Number", "serialNumber", "serial"]);
  const activeCardId = valueFromActiveObject(activeObject, ["Card_id", "card_id", "id"]);
  const activeVariation = valueFromActiveObject(activeObject, ["Variation_Input", "Variation", "variation"]);
  const authenticationEntry = activeObject.Authentication_Number_Entry === true;
  const isContextAware = authenticationEntry || (!isPlaceholderContext(activeObject) && Boolean(activeTitle || activeSerial || activeCardId || activeVariation));
  const inputClass = "rounded-lg border border-neutral-700 bg-black px-3 py-2 text-white";
  const lockedClass = "mt-1 rounded-lg border border-neutral-700 bg-black px-3 py-2 text-white";
  const labelClass = "text-xs uppercase tracking-wide text-neutral-400";
  if (isContextAware) return (
    <div className="rounded-xl border border-blue-500/40 bg-blue-950/20 p-4">
      <div className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-300">Contribution Context</div>
      <div className="grid gap-3 text-sm">
        {cardTitle && <div><div className={labelClass}>Card</div><div className={lockedClass}>{cardTitle}</div></div>}
        <div className="grid gap-3 sm:grid-cols-2">
          {authenticationEntry ? <label className="grid gap-1"><span className={labelClass}>Authentication Number *</span><input type="text" inputMode="numeric" required pattern="[0-9]+" value={serialNumber} onChange={event => setSerialNumber(event.target.value)} className="rounded-lg border border-[#d4af37] bg-black px-3 py-2 text-white" placeholder="Example: 103677" /></label> : activeSerial && <div><div className={labelClass}>Serial Number</div><div className={lockedClass}>{activeSerial}</div></div>}
          {activeVariation && <div><div className={labelClass}>Variation</div><div className={lockedClass}>{activeVariation}</div></div>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1"><span className={labelClass}>{authenticationEntry ? "Grade" : "Updated Grade"}</span><input value={grade} onChange={event => setGrade(event.target.value)} className="rounded-lg border border-blue-500/50 bg-black px-3 py-2 text-white" placeholder="Example: PSA 10" /></label>
          <label className="grid gap-1"><span className={labelClass}>{authenticationEntry ? "Cert #" : "Updated Cert #"}</span><input value={certNumber} onChange={event => setCertNumber(event.target.value)} className="rounded-lg border border-blue-500/50 bg-black px-3 py-2 text-white" placeholder="Example: 123456789" /></label>
        </div>
        {activeCardId && !authenticationEntry && <div><div className={labelClass}>Card ID</div><div className={lockedClass}>{activeCardId}</div></div>}
      </div>
      <p className="mt-3 text-xs text-neutral-400">{authenticationEntry ? "Enter the authentication number printed on the card. The unknown print-run suffix is added automatically." : "This card was detected from the page you are viewing. Update the grade, cert number, notes, or images as needed."}</p>
    </div>
  );
  return <>
    <label className="grid gap-1 text-sm">Card Title / Player / Set<input value={cardTitle} onChange={event => setCardTitle(event.target.value)} className={inputClass} placeholder="Example: Michael Jordan, Tom Brady, or Mickey Mantle" /></label>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1 text-sm">Serial Number<input value={serialNumber} onChange={event => setSerialNumber(event.target.value)} className={inputClass} placeholder="Example: 4/5" /></label>
      <label className="grid gap-1 text-sm">Variation<input value={variation} onChange={event => setVariation(event.target.value)} className={inputClass} placeholder="Example: Gold" /></label>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1 text-sm">Grade<input value={grade} onChange={event => setGrade(event.target.value)} className={inputClass} placeholder="Example: PSA 10" /></label>
      <label className="grid gap-1 text-sm">Cert #<input value={certNumber} onChange={event => setCertNumber(event.target.value)} className={inputClass} placeholder="Example: 123456789" /></label>
    </div>
  </>;
}

import { Plus, ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextInput, TextArea, ImageField, StringList, Field } from "./EditorFields";
import { moveCollectionItem, replaceCollectionItem } from "@/muftlo/section-collections";

const labelFor = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
function blankItem(template) {
  if (Array.isArray(template)) return [];
  if (template && typeof template === "object") return Object.fromEntries(Object.entries(template).filter(([key]) => key !== "id").map(([key, value]) => [key, key === "visible" ? true : blankItem(value)]));
  if (typeof template === "boolean") return true;
  if (typeof template === "number") return 0;
  return "";
}

export function ContentField({ fieldKey, value, onChange, template = value }) {
  const label = labelFor(fieldKey);
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === "string") && !(template?.[0] && typeof template[0] === "object")) return <StringList label={label} items={value} onChange={onChange} />;
    return <CollectionField label={label} items={value} onChange={onChange} template={template?.[0] ?? value[0] ?? { title: "", description: "", image: "", visible: true }} />;
  }
  if (typeof value === "boolean") return <Field label={label}><input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="size-5 accent-brand-orange" /></Field>;
  if (typeof value === "number") return <TextInput type="number" label={label} value={value} onChange={(next) => onChange(Number(next))} />;
  if (value && typeof value === "object") return <div className="space-y-4 border-l border-brand-navy/15 pl-4">{Object.entries(value).map(([key, item]) => <ContentField key={key} fieldKey={key} value={item} template={template?.[key]} onChange={(next) => onChange({ ...value, [key]: next })} />)}</div>;
  if (/^(image|logo|cover|avatar)$|Logo$|Image$/i.test(fieldKey)) return <ImageField label={label} value={value} onChange={onChange} />;
  if (/description|paragraph|address|tagline|quote/i.test(fieldKey) || String(value ?? "").length > 100) return <TextArea label={label} value={value} onChange={onChange} />;
  return <TextInput label={label} value={value} onChange={onChange} />;
}

export default function CollectionField({ label, items, onChange, template }) {
  return <div className="space-y-5"><h4 className="text-xs font-semibold uppercase text-brand-navy/60">{label} · {items.length}</h4>{items.map((item, index) => <div key={index} className="border-t border-brand-navy/15 pt-5"><div className="mb-4 flex items-center justify-between gap-3"><p className="min-w-0 truncate font-display text-lg">{item.name || item.title || `${label} ${index + 1}`}</p><div className="flex shrink-0 gap-1"><Button variant="ghost" size="icon" title="Move up" aria-label={`Move ${label} ${index + 1} up`} disabled={index === 0} onClick={() => onChange(moveCollectionItem(items, index, -1))}><ArrowUp /></Button><Button variant="ghost" size="icon" title="Move down" aria-label={`Move ${label} ${index + 1} down`} disabled={index === items.length - 1} onClick={() => onChange(moveCollectionItem(items, index, 1))}><ArrowDown /></Button><Button variant="ghost" size="icon" title="Delete item" aria-label={`Delete ${label} ${index + 1}`} onClick={() => onChange(items.filter((_, i) => i !== index))}><Trash2 /></Button></div></div><div className="grid gap-4 md:grid-cols-2">{Object.entries(item).filter(([key]) => key !== "id").map(([key, value]) => <div key={key} className={Array.isArray(value) || /description|quote|image/i.test(key) ? "md:col-span-2" : ""}><ContentField fieldKey={key} value={value} template={template?.[key]} onChange={(next) => onChange(replaceCollectionItem(items, index, { ...item, [key]: next }))} /></div>)}</div></div>)}<Button variant="outline" onClick={() => onChange([...items, blankItem(template)])}><Plus />Add {label.toLowerCase().replace(/s$/, "")}</Button></div>;
}
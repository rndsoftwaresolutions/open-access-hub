import { usePageSection } from "@/muftlo/SiteContent";

export default function CallNow() {
  const { content } = usePageSection("global", "contact");
  const href = content.whatsapp || "https://walink.me/34lcgt";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="fixed bottom-20 right-4 z-[1000] grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-lg ring-4 ring-whatsapp/20 transition hover:scale-110">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M13.601 2.326A7.905 7.905 0 0 0 8 0C3.589 0 0 3.589 0 8c0 1.387.362 2.699 1.05 3.867L0 16l4.259-1.115A7.946 7.946 0 0 0 8 16c4.411 0 8-3.589 8-8 0-2.123-.822-4.116-2.399-5.674zM8 14.5c-1.354 0-2.648-.392-3.767-1.127l-.267-.175-2.525.661.674-2.46-.175-.274A6.494 6.494 0 0 1 1.5 8c0-3.584 2.916-6.5 6.5-6.5S14.5 4.416 14.5 8 11.584 14.5 8 14.5z" />
        <path d="M11.235 9.44c-.179-.089-1.054-.519-1.218-.577-.163-.058-.282-.089-.4.089s-.46.577-.563.697c-.104.119-.207.134-.386.045-.179-.089-.755-.278-1.437-.886-.53-.473-.888-1.058-.992-1.237-.104-.179-.011-.276.078-.366.08-.08.179-.207.268-.31.089-.104.119-.179.179-.298.06-.119.03-.223-.015-.312-.045-.089-.4-.968-.548-1.325-.145-.348-.294-.3-.4-.306l-.339-.006a.63.63 0 0 0-.457.214c-.16.179-.61.596-.61 1.455s.625 1.687.711 1.802c.089.119 1.23 1.872 2.984 2.624.417.18.742.287.996.367.418.133.798.114 1.098.069.335-.05 1.054-.43 1.203-.843.149-.414.149-.769.104-.843-.045-.074-.163-.119-.341-.208z" />
      </svg>
    </a>
  );
}

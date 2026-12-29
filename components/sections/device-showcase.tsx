export function DeviceShowcase({
  desktop,
  mobile,
  alt,
  priority = false,
}: {
  desktop?: string;
  mobile?: string;
  alt: string;
  priority?: boolean;
}) {
  const loading = priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const };

  // Telefon stoi obok monitora, żeby niczego nie zasłaniał.
  return (
    <div className="device-showcase flex items-end gap-3">
      <div className="device-desktop min-w-0 flex-1 overflow-hidden rounded-xl border border-black/15 bg-white shadow-[0_18px_36px_-26px_rgba(10,10,10,0.6)]">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-black/10 bg-[#eef1ef] px-3 py-2">
          <span className="size-1.5 rounded-full bg-black/25" />
          <span className="size-1.5 rounded-full bg-black/25" />
          <span className="size-1.5 rounded-full bg-black/25" />
        </div>
        {desktop ? (
          <div className="overflow-hidden">
            <img src={desktop} alt={alt} width={1440} height={900} className="device-shot aspect-[16/10] w-full object-cover object-top" {...loading} />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-obsidian" />
        )}
      </div>
      {mobile ? (
        <div className="device-phone w-[22%] shrink-0 overflow-hidden rounded-[0.9rem] border-[3px] border-[#1c1c1c] bg-[#1c1c1c] shadow-[0_18px_32px_-20px_rgba(10,10,10,0.7)]">
          <img src={mobile} alt="" width={540} height={1169} className="w-full rounded-[0.65rem]" {...loading} />
        </div>
      ) : null}
    </div>
  );
}

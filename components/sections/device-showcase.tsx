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

  // Telefon stoi obok monitora. Widać górę zrzutu, bez poziomego ucięcia zdjęć.
  return (
    <div className="device-showcase flex items-end gap-3">
      <div className="device-desktop min-w-0 flex-1 overflow-hidden rounded-xl border border-black/15 bg-white shadow-[0_18px_36px_-26px_rgba(10,10,10,0.6)]">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-black/10 bg-[#eef1ef] px-3 py-2">
          <span className="size-1.5 rounded-full bg-black/25" />
          <span className="size-1.5 rounded-full bg-black/25" />
          <span className="size-1.5 rounded-full bg-black/25" />
        </div>
        {desktop ? (
          <div className="device-screen overflow-hidden">
            <img
              src={desktop}
              alt={alt}
              width={1440}
              height={900}
              className="device-shot block h-auto w-full"
              {...loading}
            />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-obsidian" />
        )}
      </div>
      {mobile ? (
        <div className="device-phone w-[23%] max-w-[7.5rem] shrink-0 overflow-hidden rounded-[0.95rem] border-[3px] border-[#1c1c1c] bg-[#1c1c1c] shadow-[0_18px_32px_-20px_rgba(10,10,10,0.7)] sm:max-w-none">
          <div className="device-phone-screen aspect-[9/17] overflow-hidden rounded-[0.7rem] bg-white">
            <img
              src={mobile}
              alt=""
              width={540}
              height={1169}
              className="device-phone-shot block h-auto w-full"
              {...loading}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

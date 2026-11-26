const announcements = [
  "Cash on delivery across Bangladesh",
  "Free shipping over ৳1,999",
  "Easy 7-day size exchange",
];

export default function AnnouncementBar() {
  return (
    <div
      className="relative z-50 overflow-hidden bg-[#3B1118] text-[#f3e2c4]"
      role="region"
      aria-label="Announcements"
    >
      {/* Desktop */}
      <div className="hidden w-full justify-center md:flex">
        <ul className="flex items-center justify-center whitespace-nowrap py-2.5">
          {announcements.map((text, index) => (
            <li key={index} className="flex items-center">
              <span className="px-5 text-[12px] font-bold tracking-wide">
                {text}
              </span>

              {index !== announcements.length - 1 && (
                <span className="text-[9px] text-[#C69A42]">◆</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile marquee */}
      <div className="flex overflow-hidden py-2.5 md:hidden">
        <div className="flex w-max animate-announcement whitespace-nowrap">
          {[...announcements, ...announcements].map((text, index) => (
            <div key={index} className="flex items-center">
              <span className="px-5 text-[11px] font-bold tracking-wide">
                {text}
              </span>
              <span className="text-[9px] text-[#C69A42]">◆</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
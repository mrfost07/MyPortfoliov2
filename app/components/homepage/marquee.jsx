// Template section: the `.marquee` strip between About and Services.
// The original drives this with jquery.marquee; here it's the CSS animation
// defined in globals.scss.
export default function Marquee({ text = "Experience" }) {
  const items = Array.from({ length: 8 });

  return (
    <div className="marquee tw-pt-17 bg-black">
      <div className="marquee_left overflow-hidden">
        <div className="theme-marquee-track">
          {items.map((_, i) => (
            <div key={i} className="tw-px-8">
              <h2
                className={`marquee-two-title marquee-three-title text-uppercase mb-0 ${i % 2 === 0 ? "text-white" : "text-stroke"}`}
              >
                {text} <span className="text-white">-</span>
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

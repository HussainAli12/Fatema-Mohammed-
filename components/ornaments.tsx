const GOLD = "#b19254";

export function Ornaments() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute inset-[2.6cqw] border" style={{ borderColor: `${GOLD}aa` }} />
      <div className="absolute inset-[3.6cqw] border" style={{ borderColor: `${GOLD}55` }} />

      <div
        className="sway absolute top-0 left-0 aspect-[470/560] w-[34cqw] origin-top-left"
        style={{
          maskImage: "radial-gradient(120% 115% at 0 0, #000 52%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(120% 115% at 0 0, #000 52%, transparent 80%)",
        }}
      >
        <img src="/chameli-corner.webp" alt="" className="h-full w-full object-cover" />
        <div
          className="absolute top-[58%] left-[25%] h-[24%] w-[30%] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,226,160,.75), rgba(255,210,122,.18) 65%, transparent)",
          }}
        />
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-[48cqw] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, #000 34%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 34%)",
        }}
      >
        <img
          src="/chameli-ledge.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "50% 100%" }}
        />
      </div>
    </div>
  );
}

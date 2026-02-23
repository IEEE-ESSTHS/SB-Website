import { chairsData } from "../data/chairs";

const titleColors = {
  "Computer Society": { from: "#ECCDB4", to: "#E8CDCC" },
  "Robotics & Automation": { from: "#740f0f", to: "#E8CDCC" },
  "Aerospace and Electronic Systems Society": { from: "#4a12aa", to: "#004080" },
  "IAS IES PES Joint Chapter": { from: "#B3DFC6", to: "#0e5b30" },
  "Special Interest Group on Humanitarian Technology": { from: "#CD163E", to: "#c65503" },
  "Women In Engineering": { from: "#4c1064", to: "#DBCCE1" },
};

export default function Chairs() {
  return (
    <div className="container mx-auto flex flex-1 flex-col p-4 py-8 2xl:px-24">
      <div className="mb-8 text-4xl font-bold text-center">Meet our Chairs</div>
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-6">
        {chairsData
          ?.filter((s) => !!s?.active)
          ?.map((speaker) => {
            const colors = titleColors[speaker.title] || { from: "#ffffff", to: "#f0f0f0" };

            return (
      <div
  key={speaker.name}
  className="group relative rounded-3xl p-4 overflow-hidden border shadow-2xl transition-all duration-500 hover:scale-[1.03]"
  style={{
    borderColor: colors.from,
    boxShadow: `0 10px 25px ${colors.to}50`,
  }}
>
  {/* Gloss effect */}
  <div className="absolute inset-0 pointer-events-none rounded-3xl">
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-500 rounded-3xl"
      style={{
        background: `linear-gradient(
          135deg,
          ${colors.from}40 0%,
          ${colors.to}20 50%,
          ${colors.from}40 100%
        )`,
      }}
    />
  </div>

  {/* Chair Image */}
  <div className="relative z-10">
    <img
      src={speaker.imageSmall.url}
      alt={speaker.name}
      className="w-full aspect-[12/16] rounded-xl object-cover transition-all duration-500"
    />
    <div className="-mt-10 text-center sm:-mt-8 md:-mt-12">
      <div className="font-bold text-gray-900 dark:text-white">{speaker.name}</div>
      <div className="text-sm text-gray-600 dark:text-gray-300">{speaker.title}</div>
    </div>
  </div>
</div>
            );
          })}
      </div>
    </div>
  );
}

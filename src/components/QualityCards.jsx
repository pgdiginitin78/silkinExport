import { EcoFriendlyIcon, GlobalShippingIcon, PremiumQualityIcon, QualityAssuredIcon } from "../assets/CoomonAssets";


const cards = [
  {
    icon: PremiumQualityIcon,
    title: "Premium Quality",
    description: "100% combed cotton with GSM standards exceeding industry benchmarks.",
  },
  {
    icon: EcoFriendlyIcon,
    title: "Eco-Friendly",
    description: "Sustainable manufacturing with OEKO-TEX certified organic cotton options.",
  },
  {
    icon: GlobalShippingIcon,
    title: "Global Shipping",
    description: "Reliable worldwide delivery with end-to-end logistics management.",
  },
  {
    icon: QualityAssuredIcon,
    title: "Quality Assured",
    description: "Rigorous multi-stage quality control at every step of production.",
  },
];

export default function FeatureCards() {
  return (
    <div className=" flex items-center justify-center px-6 py-28" style={{ backgroundColor: "#f5f0e8" }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
        {cards.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl p-6 flex flex-col gap-5 transition-shadow duration-300 hover:shadow-md"
            style={{ backgroundColor: "#faf7f2", border: "1px solid #ede8df" }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#f0e6d8" }}
            >
              <Icon style={{ fontSize: 20, color: "#b87a52" }} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-medium" style={{ color: "#3d2c1e", fontFamily: "'Georgia', serif" }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#8a7060" }}>
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
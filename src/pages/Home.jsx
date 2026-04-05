import CraftingLuxury from '../components/CraftingLuxury';
import FAQ from '../components/FAQ';
import GrowCollection from '../components/GrowCollection';
import Hero from '../components/Hero';
import Products from '../components/Products';
import QualityCards from '../components/QualityCards';
import StatsMap from '../components/StatsMap';

const Home = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-white">
      <Hero />
      <div className="space-y-0">
        <Products />
        <CraftingLuxury />
        <StatsMap />
        <QualityCards />
        <GrowCollection />
        <FAQ />
      </div>
    </div>
  );
};

export default Home;

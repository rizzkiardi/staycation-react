import Navbar from "../layout/Navbar";
import Hero from "../layout/Hero";
import MostPicked from "../layout/MostPicked";
import SectionHouses from "../layout/SectionHouses";
import HappyFamily from "../layout/HappyFamily";
import Footer from "../layout/Footer";

const Home = () => {
  return (
    <>
      <header className="container mx-auto font-inter">
        <Navbar />
      </header>
      <hr className="border-b border-slate-200" />

      <main className="container mx-auto font-inter">
        <Hero />
        <section className="most-picked">
          <MostPicked />
        </section>
        <section className="houses-with-backyard">
          <SectionHouses titleSectionProps="Houses with backyard" />
        </section>
        <section className="hotel-with-livingroom">
          <SectionHouses titleSectionProps="Hotels with living room" />
        </section>
        <section className="apartmen-with-kitchen">
          <SectionHouses titleSectionProps="Apartment with kitchen" />
        </section>
        <section>
          <HappyFamily />
        </section>
      </main>

      <hr className="border-t border-slate-200 shadow-sm" />
      <Footer />
    </>
  );
};

export default Home;

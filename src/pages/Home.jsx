
import Hero from "../components/Hero";
import FeaturedCollections from "../components/FeaturedCollections";
import FeaturedProducts from "../components/FeaturedProducts";
import "./Home.css";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <FeaturedCollections />
      <FeaturedProducts />
    </main>
  );
}

export default Home;

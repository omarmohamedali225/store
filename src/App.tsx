import Hero from "@/components/Hero";
import Items from "@/components/Items";
import Navbar from "@/components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen ">
      <Navbar />
      <Hero />
      <Items cat="احدث العروض" />
      <Items cat="احدث المنتجات" />
      <Items cat="منتجات معموله عشانك" />
    </div>
  );
}

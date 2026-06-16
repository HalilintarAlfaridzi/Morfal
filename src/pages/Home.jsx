import { usePageMeta } from "../hooks/usePageMeta";
import HeroSection from "../components/home/HeroSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CategorySection from "../components/home/CategorySection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import BestSellerSection from "../components/home/BestSellerSection";
import BrandValueSection from "../components/home/BrandValueSection";
import TrustSection from "../components/home/TrustSection";
import WhatsAppCTA from "../components/home/WhatsAppCTA";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { brandValues } from "../data/brandValues";

export default function HomePage() {
  const featuredProduct = products.find((product) => product.isBestSeller) ?? products[0];
  const featuredProducts = products.filter((product) => product.isFeatured);
  const bestSellerProducts = products.filter((product) => product.isBestSeller);

  usePageMeta({
    title: "MORFAL | Luxury Formal Shoes for Students and Professionals",
    description:
      "MORFAL is a luxury formal shoes catalog for students, office workers, interview candidates, and young professionals."
  });

  return (
    <>
      <HeroSection featuredProduct={featuredProduct} />
      <FeaturedProducts products={featuredProducts} />
      <CategorySection categories={categories} />
      <WhyChooseSection />
      <BestSellerSection products={bestSellerProducts} />
      <BrandValueSection featuredProduct={featuredProduct} values={brandValues} />
      <TrustSection />
      <WhatsAppCTA />
    </>
  );
}

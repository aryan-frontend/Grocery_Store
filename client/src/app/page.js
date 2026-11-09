import { Banner } from "@/components/Banner";
import { CategorySlider } from "@/components/CategorySlider";
import { HomeSlider } from "@/components/HomeSlider";
import { PopularProducts } from "@/components/PopularProducts";
import { ProductRow } from "@/components/ProductRow";

export default function Home() {
  return (
    <>
      <div className="sliderWrapper bg-[#f1f1f1] pt-5">
        
        <HomeSlider />
        <CategorySlider />
        <PopularProducts />
        <Banner />

        <ProductRow title={"Latest Products"}/>
        <ProductRow title={"Featured Products"}/>
        <ProductRow title={"Breaksfast & Dairy"}/>

      </div>
    </>
  );
}

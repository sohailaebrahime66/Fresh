import ExclusiefOffer from "./_components/ExclusiefOffer/ExclusiefOffer";
import GetUpdates from "./_components/GetUpdates/GetUpdates";
import HomeFeature from "./_components/HomeFeature/HomeFeature";
import HomeProudectHeading from "./_components/HomeProudectHeading/HomeProudectHeading";
import HomeProudects from "./_components/HomeProudects/HomeProudects";
import HomeSlider from "./_components/HomeSlider/HomeSlider";
import ShopCategory from "./_components/ShopByCategory/ShopCategory";

export default function Home() {
  return (
    <>
      <HomeSlider />
      <HomeFeature />
      <ShopCategory />
      <ExclusiefOffer />
      <section className=" py-10">
        <div className="container mx-auto">
          <HomeProudectHeading />
          <HomeProudects />
        </div>
      </section>

      <GetUpdates />
    </>
  );
}

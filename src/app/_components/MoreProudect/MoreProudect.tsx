import { getLimitedProudects } from "@/api/services/routemisr.service";
import React from "react";
import MoreProudectWrapper from "../MoreProductWrapper/MoreProductWrapper";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";

export default async function MoreProudect() {
  const LimitedData = await getLimitedProudects();
  console.log("LimitedData", LimitedData);

  return (
    <>
      <section id="similar-products" className="py-10">
        <div className="container mx-auto px-4">


          <MoreProudectWrapper LimitedDataProudect={LimitedData} />
        </div>
      </section>
    </>
  );
}

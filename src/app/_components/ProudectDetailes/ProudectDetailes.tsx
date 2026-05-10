import React from "react";
import ProudectGallary from "../ProudectGallary/ProudectGallary";
import { Product } from "@/api/types/routemisr.type";
import ProudectInformation from "../ProudectInformation/ProudectInformation";
import ProudectTabs from "../ProudectTabs/ProudectTabs";
import MoreProudect from "../MoreProudect/MoreProudect";

export default function ProudectDetailes({
  proudectdataDetail,
}: {
  proudectdataDetail: Product;
}) {
  return (
    <>
      <section id="product-detail" className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <ProudectGallary proudectdataDetail={proudectdataDetail} />
            <ProudectInformation proudectdataDetail={proudectdataDetail} />
          </div>
        </div>
      </section>
      <ProudectTabs proudectdataDetail={proudectdataDetail} />
      <MoreProudect />
    </>
  );
}

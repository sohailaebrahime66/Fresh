import React from "react";
import { Product } from '../../../api/types/routemisr.type';
import ProudectNav from "@/app/_components/ProudectNav/ProudectNav";
import ProudectDetailes from "@/app/_components/ProudectDetailes/ProudectDetailes";

export default async function page({ params }:{ params:any }) {
  // get id from url
  const data = await params;
  const proudectId = data.id;
  console.log(data);
  console.log(proudectId);

  async function getData():Promise<Product> {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${proudectId}`);
      const data = await res.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching Brands:", error);
            throw new Error(
         `Error fetching Brands ${error}`,
      );
    }
  }

  const proudectDetail = await getData();
  console.log("proudectDetail",proudectDetail);
  return <>

  <ProudectNav proudectdataDetail={proudectDetail}/>
  <ProudectDetailes  proudectdataDetail={proudectDetail}/>
  </>;
}

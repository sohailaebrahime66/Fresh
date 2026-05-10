"use client";

import { Product } from "@/api/types/routemisr.type";
import dynamic from "next/dynamic";
import  "react-image-gallery/styles/image-gallery.css";

const ImageGallery = dynamic(() => import("react-image-gallery"), {
  ssr: false,
});

export default function ProudectGallary({ proudectdataDetail }: { proudectdataDetail: Product | null }){

  const proudectImage =proudectdataDetail?.images || [] 

  const images = proudectImage.map((img: string) => ({
    original: img,
    thumbnail: img,
  }));
  return (
    <div className="lg:w-1/4 bg-white rounded-xl shadow-sm p-4 sticky top-4">
      <ImageGallery
        items={images}
        showPlayButton={false}
        showFullscreenButton={false}
        showNav={false} 
      />
    </div>
  );
}
import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaTiktok } from "react-icons/fa";


function Storage() {
  return (
    <div className="flex gap-2">
      <FaFacebook  className="text-9xl "/>
      <FaWhatsapp />
      <RiTwitterXFill />
      <FaTiktok />
    </div>
  );
}

export default Storage;

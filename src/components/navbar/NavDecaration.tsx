"use client";

import decaration from "@/assets/element/utsav-toran.webp";
import Image from "next/image";
import { motion } from "framer-motion";

const NavDecaration = () => {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-center overflow-hidden -mt-2 relative z-50 -ml-8"
    >
      {[1, 2, 3].map((item) => (
        <Image
          key={item}
          src={decaration}
          alt="Festive decoration"
          width={600}
          height={600}
          className="max-w-none w-[600px] shrink-0"
        />
      ))}
    </motion.div>
  );
};

export default NavDecaration;
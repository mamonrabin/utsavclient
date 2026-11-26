
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import SectionHeading from "@/utils/SectionHeading";

import video from "@/assets/products/insta01.webp";
import video2 from "@/assets/products/insta02.webp";
import video3 from "@/assets/products/insta03.webp";
import video4 from "@/assets/products/insta04.webp";
import video5 from "@/assets/products/insta05.webp";

const instagramPosts = [
  {
    image: video,
    title: "First Diwali in matching silk",
    link: "/shop",
  },
  {
    image: video2,
    title: "Rakhi, in Phoolbagh teal",
    link: "/shop",
  },
  {
    image: video3,
    title: "Garba night, round three",
    link: "/shop",
  },
  {
    image: video4,
    title: "Zardozi, one sequin at a time",
    link: "/shop",
  },
  {
    image: video5,
    title: "Celebrating every little moment",
    link: "/shop",
  },
];

const InstagramPhotes = () => {
  return (
    <section className="overflow-hidden bg-[#FAF4E9] site_container">
      <SectionHeading
        subTitle="DressedForUtsav"
        title="Seen on Instagram"
        description=""
        className="mt-8 mb-12"
      />

      <Swiper
        modules={[Autoplay]}
        spaceBetween={8}
        slidesPerView={1.15}
        loop
        speed={900}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: {
            slidesPerView: 1.7,
            spaceBetween: 16,
          },
          640: {
            slidesPerView: 2.2,
            spaceBetween: 18,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3.5,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }}
        className="!overflow-visible"
      >
        {instagramPosts.map((post, index) => (
          <SwiperSlide key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="group"
            >
              {/* Image */}
              <div className="relative md:w-[310px] h-[360px] bg-red-700  overflow-hidden rounded-xl cursor-pointer">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={500}
                  height={500}
                  className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute  inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                {/* Play Button */}
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/75 text-[#3B1118] shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                  <Play size={16} fill="currentColor" />
                </div>
              </div>

              {/* Image Details */}
              <div className="mt-3 flex items-start justify-between gap-2">
                <h3 className="text-[12px] font-medium leading-[1.6] text-[#3B1118] sm:text-[13px]">
                  {post.title}
                </h3>

                <Link
                  href={post.link}
                  className="shrink-0 pt-0.5 text-[9px] font-medium uppercase tracking-[0.15em] text-[#806B59] transition-colors duration-300 hover:text-[#3B1118] sm:text-[10px]"
                >
                  Shop the look ↗
                </Link>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default InstagramPhotes;

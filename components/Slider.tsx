import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import SliderBtn from "./SliderBtn";

const Slider = () => {
  return (
    <Swiper className="bg-white shadow-custom w-full max-w-[630px] h-[200px]">
      {/* Slide 1 */}
      <SwiperSlide>
        <div className="px-12 md:pl-[60px] flex items-center gap-9 h-full">
          {/* avatar img */}
          <div className="relative xl:flex w-[90px] h-[90px] hidden">
            <Image
              src="/assets/img/testimonials/avatar.jpg"
              fill
              className="object-contain"
              quality={100}
              alt=""
            />
          </div>
          {/* text */}
          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Exceded expectations. On time, whitin budger and top quality work.
              High recomended!
            </p>
            <p className="font-primary font-semibold text-primary">Jane Doe</p>
          </div>
        </div>
      </SwiperSlide>
      {/* Slide 2 */}
      <SwiperSlide>
        <div className="px-12 md:pl-[60px] flex items-center gap-9 h-full">
          {/* avatar img */}
          <div className="relative xl:flex w-[90px] h-[90px] hidden">
            <Image
              src="/assets/img/testimonials/avatar.jpg"
              fill
              className="object-contain"
              quality={100}
              alt=""
            />
          </div>
          {/* text */}
          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Exceded expectations. On time, whitin budger and top quality work.
              High recomended!
            </p>
            <p className="font-primary font-semibold text-primary">Jane Doe</p>
          </div>
        </div>
      </SwiperSlide>
      {/* Slide 3 */}
      <SwiperSlide>
        <div className="px-12 md:pl-[60px] flex items-center gap-9 h-full">
          {/* avatar img */}
          <div className="relative xl:flex w-[90px] h-[90px] hidden">
            <Image
              src="/assets/img/testimonials/avatar.jpg"
              fill
              className="object-contain"
              quality={100}
              alt=""
            />
          </div>
          {/* text */}
          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Exceded expectations. On time, whitin budger and top quality work.
              High recomended!
            </p>
            <p className="font-primary font-semibold text-primary">Jane Doe</p>
          </div>
        </div>
      </SwiperSlide>

      {/* slider btns */}
      <SliderBtn />
    </Swiper>
  );
};

export default Slider;

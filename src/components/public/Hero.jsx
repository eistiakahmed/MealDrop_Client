'use client';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

import SlideOne from '../heroSlide/slide_1';
import SlideTwo from '../heroSlide/slide_2';
import SlideThree from '../heroSlide/slide_3';

import { Autoplay, Navigation } from 'swiper/modules';

export default function Hero() {
  return (
    <section className="w-11/12 mx-auto ">
      <>
        <Swiper
          navigation={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Autoplay]}
          className="mySwiper rounded-2xl"
        >
          <SwiperSlide>
            <SlideOne />
          </SwiperSlide>
          <SwiperSlide>
            <SlideTwo />
          </SwiperSlide>
          <SwiperSlide>
            <SlideThree />
          </SwiperSlide>
        </Swiper>
      </>
    </section>
  );
}

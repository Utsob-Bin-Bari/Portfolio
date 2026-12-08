import React from "react";
import "./Education.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import Buet from "../../img/education/Buet.svg";
import Ahc from "../../img/education/Ahc.webp";
import Biam from "../../img/education/Biam.webp";

const Education = () => {
  const clients = [
    {
      img: Buet,
      review1:
        "Bachelor of Science (2018 – 2023)",
      review2:
       "Materials & Metallurgical Engineering (MME)",
      review3:
        "Bangladesh University of Engineering and Technology (BUET)",
    },
    {
      img: Ahc,
      review1:
        "Higher Secondary Certificate (2015 – 2017)",
      review2:
        "Board Scholarship",
      review3:
        "Govt. Azizul Haque College",
    },
    {
      img: Biam,
      review1:
        "Secondary School Certificate (SSC)",
      review2:
      "Golden A+ (GPA 5)",
      review3:
      "Biam Model School and College",
    },
  ];

  return (
    <div className="e-wrapper" id="education">
      <div className="e-heading">
        <span>Educational Background </span>
      <div className="blur e-blur-pink" style={{ background: "var(--purple)" }}></div>
      <div className="blur e-blur-blue" style={{ background: "skyblue" }}></div>

      </div>
      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        pagination={{ clickable: true }}
      >
        {clients.map((client, index) => {
          return (
            <SwiperSlide key={index}>
              <div className="education">
                <img src={client.img} alt="" decoding="async" />
                <span>{client.review1}</span>
                <span>{client.review2}</span>
                <span>{client.review3}</span>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Education;

import React from "react";
import "./OtherSkills.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Pagination } from "swiper/modules";
import "swiper/css/pagination";

import ai from "../../img/interests/ai.webp";
import github from "../../img/tools/gitHubBig.webp";
import problem from "../../img/interests/problem.webp";
import language from "../../img/interests/language.webp";
import management from "../../img/interests/management.webp";
import volleyBall from "../../img/interests/volleyball.webp";

const OtherSkills = () => {
  const clients = [
    {
      img: ai,
      review1:
        "AI-Assisted Development",
      review2:
        "Ship production code in an AI-first environment with Claude Code & Cursor",
      review3:
        "Agent configuration, repository-level context, and review of AI-generated changes",
    },
    {
      img: github,
      review1:
        "Disciplined Git Workflow",
      review2:
        "Feature branches, Conventional Commits, pull-request review",
      review3:
        "405 commits shipping one application from first screen to store submission",
    },
    {
      img: problem,
      review1:
        "Problem Solving",
      review2:
        "3 years of competitive programming",
      review3:
        "Has deep knowledge of Data Structures & Algorithms",
    },
    {
      img: language,
      review1:
        "Language",
      review2:
        "Can write and speak Bangla & English fluently",
    },
    {
      img: management,
      review1:
        "People Management",
      review2:
        "Served as mess manager of Titumir Hall, serving 450 students",
      review3:
        "Familiar with corporate environment",
    },
    {
      img: volleyBall,
      review1:
        "Leadership & Communication",
      review2:
        "Played as captain of the Titumir Hall Volleyball Team (2023)",
      review3:
        "Led the BUET Titumir Hall Athletics Team (2023)",
    },
  ];

  return (
    <div className="os-wrapper" id="otherSkills">
      <div className="os-heading">
        <span>Other Skills</span>
      <div className="blur os-blur-pink" style={{ background: "var(--purple)" }}></div>
      <div className="blur os-blur-blue" style={{ background: "skyblue" }}></div>
      </div>

      <Swiper
        modules={[Pagination]}
        slidesPerView={1}
        pagination={{ clickable: true }}
      >
        {clients.map((client, index) => {
          return (
            <SwiperSlide key={index}>
              <div className="others">
                <img src={client.img} alt="" decoding="async" />
                <span className="o-review1">{client.review1}</span>
                <span>{client.review2}</span>
                {client.review3 && <span>{client.review3}</span>}
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default OtherSkills;

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import CopyIcon from "@iconscout/react-unicons/icons/uil-copy";
import CheckIcon from "@iconscout/react-unicons/icons/uil-check";

const Shot = ({ src, index, name, darkMode }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`pj-shot pj-shot-placeholder${
          darkMode ? " pj-shot-dark" : ""
        }`}
      >
        <span>{name}</span>
        <span>screenshot {index}</span>
      </div>
    );
  }

  return (
    <img
      className={`pj-shot${darkMode ? " pj-shot-dark" : ""}`}
      src={src}
      alt={`${name} screenshot ${index}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

const CopyLink = ({ slug, name }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    const { origin, pathname } = window.location;
    const url = `${origin}${pathname}#${slug}`;
    const fallback = () => window.prompt("Copy this link", url);
    if (!navigator.clipboard) return fallback();
    navigator.clipboard.writeText(url).then(() => setCopied(true), fallback);
  };

  return (
    <button
      type="button"
      className="pj-copy"
      onClick={copy}
      aria-label={copied ? "Link copied" : `Copy link to ${name}`}
      title={copied ? "Copied" : "Copy link"}
    >
      {copied ? <CheckIcon size="16" /> : <CopyIcon size="16" />}
    </button>
  );
};

const ProjectCard = ({ project, darkMode }) => {
  const { name, slug, tagline, company, status, shots, stack, points, links } =
    project;

  return (
    <div className="pj-card" id={slug}>
      <div className="pj-shots">
        {shots.length > 1 ? (
          <Swiper
            modules={[Pagination]}
            slidesPerView={1}
            pagination={{ clickable: true }}
            grabCursor={true}
          >
            {shots.map((shot, index) => (
              <SwiperSlide key={shot}>
                <Shot
                  src={shot}
                  index={index + 1}
                  name={name}
                  darkMode={darkMode}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Shot
            src={shots[0]}
            index={1}
            name={name}
            darkMode={darkMode}
          />
        )}
      </div>

      <div className="pj-body">
        <div className="pj-head">
          <span className="pj-name">
            {name}
            <CopyLink slug={slug} name={name} />
          </span>
          <span className="pj-status">{status}</span>
        </div>
        <span className="pj-tagline" style={{ color: darkMode ? "white" : "" }}>
          {tagline}
        </span>
        <span className="pj-company">{company}</span>

        <ul className="pj-points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="pj-stack">
          {stack.map((item) => (
            <span className="pj-chip" key={item}>
              {item}
            </span>
          ))}
        </div>

        {links.length > 0 && (
          <div className="pj-links">
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="button pj-button">{link.label}</button>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

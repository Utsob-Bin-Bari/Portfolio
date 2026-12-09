import React, { useContext } from "react";
import "./Portfolio.css";
import ProjectCard from "./ProjectCard";
import { themeContext } from "../../Context";

import sonalipay1 from "../../img/projects/sonalipay-1.webp";
import sonalipay2 from "../../img/projects/sonalipay-2.webp";
import sonalipay3 from "../../img/projects/sonalipay-3.webp";
import conected1 from "../../img/projects/conected-1.webp";
import conected2 from "../../img/projects/conected-2.webp";
import conected3 from "../../img/projects/conected-3.webp";
import corriganSports1 from "../../img/projects/corrigan-sports-1.webp";
import corriganSports2 from "../../img/projects/corrigan-sports-2.webp";
import corriganSports3 from "../../img/projects/corrigan-sports-3.webp";
import taraa1 from "../../img/projects/taraa-1.webp";
import taraa2 from "../../img/projects/taraa-2.webp";
import taraa3 from "../../img/projects/taraa-3.webp";
import evocart1 from "../../img/projects/evocart-1.webp";
import evocart2 from "../../img/projects/evocart-2.webp";
import evocart3 from "../../img/projects/evocart-3.webp";

const projects = [
  {
    name: "SonaliPay",
    slug: "sonalipay",
    tagline: "Cross-Border Remittance",
    company: "Tulip-Tech",
    status: "In Progress",
    shots: [sonalipay1, sonalipay2, sonalipay3],
    stack: ["React Native", "Expo", "TypeScript", "Reanimated"],
    points: [
      "Ground-up rebuild, not yet launched, of a UK remittance app whose current version serves about 20,000 users; launching across the UK and six EEA countries.",
      "5–10 builds a week to separate QA and UAT groups, each with its own environment, through automated EAS Workflows.",
      "Moved the mobile test suite from Jest to Vitest — 400+ test files with React Native Testing Library; consent-gated Firebase Analytics and PII-free Crashlytics crash reports.",
      "Upgraded to Expo SDK 58 and React Native 0.88 on the New Architecture — diagnosed release-only crashes: R8 stripping native modules on Android, and a precompiled-module ABI mismatch on iOS.",
      "Hardened session security — device attestation (App Attest / Play Integrity), rooted and jailbroken-device gating, biometric unlock and remote device revocation.",
      "Shared API client with single-flight 401 refresh-and-replay, correlation IDs, maintenance-mode routing and session-expiry cache invalidation.",
      "Automated e-KYC with document capture and liveness detection, and 8-language internationalisation with per-script font resolution.",
    ],
    links: [
      {
        label: "Release-crash write-up",
        url: "https://github.com/Utsob-Bin-Bari/expo-release-crash-notes",
      },
      {
        label: "401 refresh client (open source)",
        url: "https://github.com/Utsob-Bin-Bari/single-flight-auth-fetch",
      },
    ],
  },
  {
    name: "Conected",
    slug: "conected",
    tagline: "Therapist Booking Marketplace",
    company: "Tulip-Tech",
    status: "Live on iOS & Android",
    shots: [conected1, conected2, conected3],
    stack: ["React Native", "TypeScript", "Supabase Realtime", "Stripe"],
    points: [
      "Built a complete real-time messaging system over Supabase Realtime broadcast channels — one global hook covering every conversation the user participates in.",
      "Optimistic UI updates reconciled against server-confirmed messages by clientId, patching the query cache instead of refetching.",
      "Sole mobile engineer — 405 commits from first screen through store submission on both platforms.",
    ],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/conected/id6761367700",
      },
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.conectedltd.app",
      },
    ],
  },
  {
    name: "Corrigan Sports",
    slug: "corrigan-sports",
    tagline: "Live Sports Streaming",
    company: "Tulip-Tech",
    status: "Live on iOS",
    shots: [corriganSports1, corriganSports2, corriganSports3],
    stack: ["React Native", "JW Player", "InPlayer", "Sanity CMS"],
    points: [
      "Paid live-streaming application for the US market covering high school and college lacrosse and American football.",
      "JW Player for live and on-demand playback across varying network conditions; InPlayer for subscription entitlement and paywall gating.",
      "Delivered through App Store review, signing and provisioning to production release.",
    ],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/us/app/corrigan-sports/id6758297737",
      },
    ],
  },
  {
    name: "Taraa",
    slug: "taraa",
    tagline: "AI-First EduTech",
    company: "Scaledex (Fiber@Home)",
    status: "Live on Android",
    shots: [taraa1, taraa2, taraa3],
    stack: ["React Native", "Expo", "100ms SDK", "Socket.io"],
    points: [
      "Token-by-token streaming of AI responses, with client-side buffering, ordering and paced incremental rendering.",
      "100ms SDK for real-time video sessions with custom interactive whiteboard functionality.",
      "Socket.io for real-time messaging and data synchronisation, plus AI-driven personalised study plans.",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.taraaaitechnology.taraa",
      },
    ],
  },
  {
    name: "Evocart",
    slug: "evocart",
    tagline: "Multi-Retailer E-Commerce",
    company: "Vista Systech",
    status: "Delivered",
    shots: [evocart1, evocart2, evocart3],
    stack: ["React Native", "Bare Workflow", "OpenAI API", "Meta Graph API"],
    points: [
      "OpenAI API for intelligent content generation from image analysis, and PixelAI for automated background removal in product images.",
      "Meta Graph API for unified management of Facebook, Instagram and WhatsApp business integrations.",
      "Authentication with OAuth across Facebook, Instagram, LinkedIn and Google.",
    ],
    links: [],
  },
];

const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;

  return (
    <div className="portfolio" id="portfolio">
      <div className="pj-heading">
        <span style={{ color: darkMode ? "white" : "" }}>Applications I have</span>
        <span>Built</span>
      </div>

      <div className="pj-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            darkMode={darkMode}
          />
        ))}
      </div>

      <div className="blur pj-blur1" style={{ background: "var(--purple)" }}></div>
      <div className="blur pj-blur2" style={{ background: "#ABF1FF94" }}></div>
      <div className="blur pj-blur3" style={{ background: "var(--purple)" }}></div>
      <div className="blur pj-blur4" style={{ background: "#ABF1FF94" }}></div>
      <div className="blur pj-blur5" style={{ background: "var(--purple)" }}></div>
    </div>
  );
};

export default Portfolio;

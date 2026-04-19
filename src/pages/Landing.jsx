import React, { useEffect, useRef, useState } from "react";
import WordCycler from "../components/WordCycler";

// Wrapper component to handle the scroll-in animations
const FadeUp = ({
  children,
  delay = 0,
  className = "",
  as: Component = "div",
  ...props
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      className={`transition-all duration-[750ms] ease-[cubic-bezier(.16,1,.3,1)] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}s` }}
      {...props}
    >
      {children}
    </Component>
  );
};

// Reusable Section Label component
const SectionLabel = ({ text }) => (
  <FadeUp className="font-['DM_Mono',_monospace] text-[11px] tracking-[0.12em] text-[#999] uppercase mb-12 flex items-center gap-3 after:content-[''] after:flex-1 after:h-[1px] after:bg-[rgba(0,0,0,0.09)]">
    {text}
  </FadeUp>
);

export default function Landing() {
  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="font-['Syne',_sans-serif] pt-14 bg-[#fafaf8] text-[#0f0f0f] overflow-x-hidden min-h-screen">
      {/* Injecting fonts for 1:1 match without needing index.html edits */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');
      `,
        }}
      />

      {/* HERO SECTION */}
      <section id="hero" className="pt-20 pb-24">
        <div className="max-w-[780px] mx-auto px-6">
          <FadeUp className="font-['DM_Mono',_monospace] text-[12px] text-[#999] tracking-[0.1em] mb-7 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] inline-block"></span>
            Available for opportunities
          </FadeUp>

          <FadeUp
            delay={0.05}
            as="h1"
            className="text-[clamp(48px,8vw,76px)] font-extrabold -translate-x-2 leading-none tracking-[-0.03em] mb-5"
          >
            Atharv
            <br />
            <span className="text-[#999]">
              <WordCycler />
            </span>
          </FadeUp>

          <FadeUp
            delay={0.13}
            as="p"
            className="text-[clamp(16px,2.5vw,20px)] text-[#555] font-normal max-w-[560px] leading-[1.6] mb-10 tracking-[-0.01em]"
          >
            I build things for the web — clean systems, thoughtful interfaces,
            and the occasional competitive-programming obsession.
          </FadeUp>

          <FadeUp delay={0.21} className="flex gap-8 flex-wrap">
            <div className="font-['DM_Mono',_monospace] text-[12px] text-[#999]">
              <strong className="text-[#0f0f0f] not-italic font-['Syne',_sans-serif] text-[13px] font-semibold block mb-0.5">
                B.Tech - IT
              </strong>
              NIT, Jalandhar
            </div>
            <div className="font-['DM_Mono',_monospace] text-[12px] text-[#999]">
              <strong className="text-[#0f0f0f] not-italic font-['Syne',_sans-serif] text-[13px] font-semibold block mb-0.5">
                Based in
              </strong>
              Delhi, India
            </div>
            <div className="font-['DM_Mono',_monospace] text-[12px] text-[#999]">
              <strong className="text-[#0f0f0f] not-italic font-['Syne',_sans-serif] text-[13px] font-semibold block mb-0.5">
                Focus
              </strong>
              Full-Stack & DSA
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 border-t border-[rgba(0,0,0,0.09)]">
        <div className="max-w-[780px] mx-auto px-6">
          <SectionLabel text="About" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-16 mt-12">
            <FadeUp delay={0.05} className="sm:col-span-2">
              <p className="text-[20px] leading-[1.65] text-[#0f0f0f] font-medium tracking-[-0.01em]">
                I'm a final-year CS student who genuinely enjoys building things
                end-to-end — from database schema all the way to pixel-level UI.
                I write code that's easy to delete, not just easy to write.
              </p>
            </FadeUp>

            <FadeUp delay={0.13}>
              <h3 className="mb-2.5 text-[15px] text-[#999] font-medium font-['DM_Mono',_monospace] tracking-[0.05em]">
                Background
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#555]">
                Started coding at 14 with HTML hobby sites, moved on to
                competitive programming, then fell in love with systems and
                product engineering. Currently exploring distributed systems and
                ML infra.
              </p>
            </FadeUp>

            <FadeUp delay={0.21}>
              <h3 className="mb-2.5 text-[15px] text-[#999] font-medium font-['DM_Mono',_monospace] tracking-[0.05em]">
                Outside Code
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#555]">
                Chess (1900+ Lichess), long-distance cycling, and reading dense
                non-fiction at the expense of my sleep schedule. Also run a
                small CP mentoring community with 300+ members.
              </p>
            </FadeUp>

            <FadeUp delay={0.29}>
              <h3 className="mb-2.5 text-[15px] text-[#999] font-medium font-['DM_Mono',_monospace] tracking-[0.05em]">
                Currently
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#555]">
                Final semester at NIT Jalandhar. Working on an open-source
                real-time collaboration editor as my thesis project. Actively
                looking for SWE roles starting mid-2025.
              </p>
            </FadeUp>

            <FadeUp delay={0.37}>
              <h3 className="mb-2.5 text-[15px] text-[#999] font-medium font-['DM_Mono',_monospace] tracking-[0.05em]">
                Values
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#555]">
                Simplicity over cleverness. Measurable impact. Strong opinions
                held loosely. I care deeply about code review culture and
                believe the best teams are built on psychological safety.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 border-t border-[rgba(0,0,0,0.09)]">
        <div className="max-w-[780px] mx-auto px-6">
          <SectionLabel text="Skills" />

          <div>
            {[
              {
                cat: "Languages",
                tags: ["C++", "Python", "TypeScript", "Go", "SQL", "Bash"],
              },
              {
                cat: "Frontend",
                tags: [
                  "React",
                  "Next.js",
                  "Tailwind",
                  "Framer Motion",
                  "Figma",
                ],
              },
              {
                cat: "Backend",
                tags: [
                  "Node.js",
                  "FastAPI",
                  "Express",
                  "gRPC",
                  "REST",
                  "WebSockets",
                ],
              },
              {
                cat: "Data & Cloud",
                tags: [
                  "PostgreSQL",
                  "Redis",
                  "MongoDB",
                  "AWS EC2/S3",
                  "Docker",
                ],
              },
              {
                cat: "CS Fundamentals",
                tags: ["Algorithms", "OS", "DBMS", "Networks", "System Design"],
              },
              {
                cat: "Tooling",
                tags: ["Git", "Linux", "Nginx", "CI/CD", "Vim"],
              },
            ].map((skill, index) => (
              <FadeUp
                key={index}
                delay={0.05 + index * 0.08}
                className="grid grid-cols-[140px_1fr] gap-8 items-start py-[22px] border-b border-[rgba(0,0,0,0.08)] first:border-t first:border-[rgba(0,0,0,0.08)]"
              >
                <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.1em] uppercase text-[#bbb] pt-[3px]">
                  {skill.cat}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['DM_Mono',_monospace] text-[12px] text-[#0f0f0f] border border-[rgba(0,0,0,0.1)] px-[11px] py-1 rounded-[2px] transition-all duration-150 hover:bg-[#0f0f0f] hover:text-[#fafaf8] hover:border-[#0f0f0f] cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* PROFILES SECTION */}
      <section
        id="profiles"
        className="py-24 border-t border-[rgba(0,0,0,0.09)]"
      >
        <div className="max-w-[780px] mx-auto px-6">
          <SectionLabel text="Coding Profiles" />

          <div className="flex flex-col gap-3">
            {/* LeetCode */}
            <FadeUp
              delay={0.05}
              className="border border-[rgba(0,0,0,0.08)] bg-[#fafaf8] relative overflow-hidden cursor-pointer transition-all duration-200 hover:border-[#0f0f0f] hover:translate-x-0.5 group"
              onClick={() => openLink("https://leetcode.com/u/AtharvDubey2K4")}
            >
              <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-[#f89f1b]" />
              <div className="grid grid-cols-[1fr_auto] gap-8 items-center px-10 py-8">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.12em] uppercase text-[#bbb] mb-1.5">
                      LeetCode
                    </p>
                    <p className="text-[22px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.03em]">
                      AtharvDubey2K4
                    </p>
                  </div>
                  <div className="flex gap-12">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Rating
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        1885
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#f89f1b] rounded-full w-[63%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        PROBLEMS
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        950
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#f89f1b] rounded-full w-[59%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Contest
                      </span>
                      <span className="text-[20px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.03em] leading-none">
                        Top 4.8%
                      </span>
                      <span className="font-['DM_Mono',_monospace] text-[11px] text-[#999] mt-1">
                        global rank
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch py-1 gap-6">
                  <span className="font-['DM_Mono',_monospace] text-[11px] px-3 py-1.5 rounded-[2px] bg-[#fef3c7] text-[#92400e]">
                    Knight
                  </span>
                  <span className="font-['DM_Mono',_monospace] text-[13px] text-[#ccc] group-hover:text-[#0f0f0f] transition-colors">
                    ↗
                  </span>
                </div>
              </div>
            </FadeUp>

            {/* Codeforces */}
            <FadeUp
              delay={0.13}
              className="border border-[rgba(0,0,0,0.08)] bg-[#fafaf8] relative overflow-hidden cursor-pointer transition-all duration-200 hover:border-[#0f0f0f] hover:translate-x-0.5 group"
              onClick={() =>
                openLink("https://codeforces.com/profile/theorem_of_dubey")
              }
            >
              <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-[#1f8dd6]" />
              <div className="grid grid-cols-[1fr_auto] gap-8 items-center px-10 py-8">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.12em] uppercase text-[#bbb] mb-1.5">
                      Codeforces
                    </p>
                    <p className="text-[22px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.03em]">
                      theorem_of_dubey
                    </p>
                  </div>
                  <div className="flex gap-12">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Rating
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        1602
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#1f8dd6] rounded-full w-[50%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Problems
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        312
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#1f8dd6] rounded-full w-[42%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Division
                      </span>
                      <span className="text-[20px] font-extrabold font-['DM_Mono',_monospace] tracking-[-0.03em] leading-none">
                        Div. 2
                      </span>
                      <span className="font-['DM_Mono',_monospace] text-[11px] text-[#999] mt-1">
                        active
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch py-1 gap-6">
                  <span className="font-['DM_Mono',_monospace] text-[11px] px-3 py-1.5 rounded-[2px] bg-[#dbeafe] text-[#1e40af]">
                    Expert
                  </span>
                  <span className="font-['DM_Mono',_monospace] text-[13px] text-[#ccc] group-hover:text-[#0f0f0f] transition-colors">
                    ↗
                  </span>
                </div>
              </div>
            </FadeUp>

            {/* CodeChef */}
            <FadeUp
              delay={0.21}
              className="border border-[rgba(0,0,0,0.08)] bg-[#fafaf8] relative overflow-hidden cursor-pointer transition-all duration-200 hover:border-[#0f0f0f] hover:translate-x-0.5 group"
              onClick={() =>
                openLink("https://codechef.com/users/theorem_of_dubey")
              }
            >
              <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-[#f26522]" />
              <div className="grid grid-cols-[1fr_auto] gap-8 items-center px-10 py-8">
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.12em] uppercase text-[#bbb] mb-1.5">
                      CodeChef
                    </p>
                    <p className="text-[22px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.03em]">
                      theorem_of_dubey
                    </p>
                  </div>
                  <div className="flex gap-12">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Rating
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        2014
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#f26522] rounded-full w-[55%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Global
                      </span>
                      <span className="text-[20px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.03em] leading-none">
                        Top 15%
                      </span>
                      <div className="h-[2px] w-20 bg-[rgba(0,0,0,0.06)] rounded-full mt-1">
                        <div className="h-[2px] bg-[#f26522] rounded-full w-[38%]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-['DM_Mono',_monospace] text-[10px] tracking-[0.08em] uppercase text-[#bbb]">
                        Stars
                      </span>
                      <span className="text-[26px] font-['DM_Mono',_monospace] font-extrabold tracking-[-0.04em] leading-none">
                        3 ★
                      </span>
                      <span className="font-['DM_Mono',_monospace] text-[11px] text-[#999] mt-1">
                        rated
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch py-1 gap-6">
                  <span className="font-['DM_Mono',_monospace] text-[11px] px-3 py-1.5 rounded-[2px] bg-[#ffedd5] text-[#9a3412]">
                    3 Star
                  </span>
                  <span className="font-['DM_Mono',_monospace] text-[13px] text-[#ccc] group-hover:text-[#0f0f0f] transition-colors">
                    ↗
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="py-24 border-t border-[rgba(0,0,0,0.09)]"
      >
        <div className="max-w-[780px] mx-auto px-6">
          <SectionLabel text="Projects" />

          <div className="flex flex-col">
            {[
              {
                num: "01",
                title: "Algorhythm",
                desc: "An AI Powered Competitive Programming Platform.  scratch using CRDTs (Conflict-free Replicated Data Types) for conflict resolution. Supports 50+ concurrent users with sub-100ms sync latency. Thesis project.",
                tech: ["Node.js", "Supabase", "React", "Judge0", "Express", "Gemini API"],
              },
              {
                num: "02",
                title: "Velvet and Velvex",
                desc: "Velvet is a lightweight, less verbose alternate to LaTeX. Velvex is the recursive descent based transpiler built from ground up in C++. and bus-factor scores across orgs. Used by 3 college clubs to track sprint health.",
                tech: ["C++", "Web Assembly", "React"],
              },
              {
                num: "03",
                title: "Glide",
                desc: "A Redis-like in-memory key-value store written in Go. Implements LRU eviction, TTL expiry, replication via Raft consensus, and a custom RESP2-compatible protocol. Handles ~120k ops/sec on a 2-core machine.",
                tech: ["MongoDB", "Express", "React", "Node.js", "Dropbox API", "MetaDefender API", "Gemini API"],
              },
              {
                num: "04",
                title: "CP Companion (Chrome Ext)",
                desc: "Browser extension with 900+ active users. Auto-fetches editorial hints, tracks difficulty-adjusted solve streaks, and integrates with a spaced-repetition review system for revisiting weak topics.",
                tech: ["JavaScript", "Chrome API", "FastAPI", "SQLite"],
              },
            ].map((project, index) => (
              <FadeUp
                key={index}
                delay={0.05 + index * 0.08}
                className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-start gap-6 py-8 border-b border-[rgba(0,0,0,0.09)] cursor-pointer transition-opacity duration-200 hover:opacity-75 group"
              >
                <div>
                  <div className="font-['DM_Mono',_monospace] text-[11px] text-[#999] mb-2.5">
                    {project.num}
                  </div>
                  <div className="text-[20px] font-bold mb-2 tracking-[-0.02em]">
                    {project.title}
                  </div>
                  <p className="text-[14px] text-[#555] leading-[1.6] max-w-[480px]">
                    {project.desc}
                  </p>
                  <div className="flex gap-1.5 flex-wrap mt-3">
                    {project.tech.map((t, i) => (
                      <React.Fragment key={t}>
                        <span className="font-['DM_Mono',_monospace] text-[11px] text-[#999]">
                          {t}
                        </span>
                        {i !== project.tech.length - 1 && (
                          <span className="font-['DM_Mono',_monospace] text-[11px] text-[#999]">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <span className="font-['DM_Mono',_monospace] text-[12px] whitespace-nowrap px-4 py-2 border border-[rgba(0,0,0,0.09)] self-start sm:self-center transition-colors duration-150 hover:bg-[#0f0f0f] hover:text-[#fafaf8]">
                  View →
                </span>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-24 border-t border-[rgba(0,0,0,0.09)]"
      >
        <div className="max-w-[780px] mx-auto px-6">
          <SectionLabel text="Contact" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 mt-12">
            <div>
              <FadeUp
                as="h2"
                delay={0.05}
                className="mb-4 text-[28px] font-bold tracking-[-0.02em]"
              >
                Let's work
                <br />
                together.
              </FadeUp>
              <FadeUp
                as="p"
                delay={0.13}
                className="text-[14px] text-[#555] leading-[1.7]"
              >
                I'm open to{" "}
                <strong className="text-[#0f0f0f] font-semibold">
                  full-time SWE roles
                </strong>{" "}
                (backend, full-stack, or infra) starting June 2025. I respond to
                every message within 24 hours.
                <br />
                <br />
                Prefer async? Email is best. Quick question? Twitter DMs work
                fine too.
              </FadeUp>
            </div>

            <FadeUp delay={0.21} className="flex flex-col">
              {[
                {
                  label: "Email",
                  val: "Atharvd.it.24@nitj.ac.in",
                  link: "mailto:Atharv.Dubey@example.com",
                  arrow: "↗",
                },
                {
                  label: "GitHub",
                  val: "@AtharvDubey",
                  link: "https://github.com",
                  arrow: "↗",
                },
                {
                  label: "LinkedIn",
                  val: "/in/AtharvDubey",
                  link: "https://linkedin.com",
                  arrow: "↗",
                },
                {
                  label: "Twitter",
                  val: "@Atharv_codes",
                  link: "https://twitter.com",
                  arrow: "↗",
                },
                {
                  label: "Resume",
                  val: "PDF, updated Apr 2025",
                  link: "#",
                  arrow: "↓",
                },
              ].map((link, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-4 border-b border-[rgba(0,0,0,0.09)] text-[15px] cursor-pointer transition-opacity duration-200 hover:opacity-60"
                  onClick={() => openLink(link.link)}
                >
                  <span className="font-semibold">{link.label}</span>
                  <span className="font-['DM_Mono',_monospace] text-[12px] text-[#999]">
                    {link.val}
                  </span>
                  <span className="text-[12px] text-[#999]">{link.arrow}</span>
                </div>
              ))}
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-[rgba(0,0,0,0.09)]">
        <div className="max-w-[780px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div className="font-['DM_Mono',_monospace] text-[12px] text-[#999]">
              Atharv Dubey &mdash; Designed &amp; built from scratch &mdash;
              2025
            </div>
            <div className="font-['DM_Mono',_monospace] text-[11px] text-[#999] tracking-[0.05em]">
              NIT Jalandhar · IT · Batch of '28
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

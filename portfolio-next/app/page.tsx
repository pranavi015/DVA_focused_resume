"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, Project } from "./data/projects";

// SVG Icons
const RepoIcon = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-gh-muted mt-0.5 shrink-0">
    <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"></path>
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-gh-muted shrink-0">
    <path d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.535a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z"></path>
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-gh-muted shrink-0">
    <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.809L8.38 9.397a.75.75 0 0 1-.76 0L1.5 5.809v6.442Zm13-8.181v-.32a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25v.32L8 7.88Z"></path>
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-gh-muted shrink-0">
    <path d="M3.75 0h8.5C13.216 0 14 .784 14 1.75v12.5A1.75 1.75 0 0 1 12.25 16h-8.5A1.75 1.75 0 0 1 2 14.25V1.75C2 .784 2.784 0 3.75 0ZM3.5 1.75v12.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM8 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"></path>
  </svg>
);

const LinkIcon = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-gh-muted shrink-0">
    <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z"></path>
  </svg>
);

export default function Portfolio() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter Projects
  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#010409] p-4 border-b border-gh-border flex items-center">
        <div className="flex items-center gap-4 w-full">
          <div className="w-8 h-8">
            <svg viewBox="0 0 16 16" className="fill-white w-full h-full">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
            </svg>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-[1280px] w-full mx-auto p-6 flex flex-col md:flex-row gap-8 flex-grow">
        {/* Sidebar */}
        <aside className="w-full md:w-[296px] shrink-0">
          <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-0 mb-4">
            <div className="w-20 h-20 md:w-full md:max-w-[220px] md:h-auto aspect-square rounded-full border border-gh-border overflow-hidden md:mb-4">
              {"" ? (
                <Image
                  src=""
                  alt="Profile Avatar"
                  width={220}
                  height={220}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gh-bg-sec flex items-center justify-center text-gh-muted text-xs text-center p-2">
                  Add image path to src
                </div>
              )}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold leading-tight text-gh-text">
                Pranavi Mathur
              </h1>
              <h2 className="text-lg md:text-xl font-light text-gh-muted">
                pranavi-data
              </h2>
            </div>
          </div>

          <div className="text-base text-gh-text mb-4">
            Data Analyst turning complex datasets into clear, actionable
            intelligence. I build scalable models and dashboards.
          </div>

          <a
            href="mailto:your.email@gmail.com"
            className="block w-full text-center bg-gh-btn hover:bg-gh-btn-hover border border-gh-border text-gh-text py-1.5 px-4 rounded-md font-medium transition-colors mb-4"
          >
            Follow / Contact
          </a>

          <ul className="list-none border-b border-gh-border pb-4 mb-6 space-y-1">
            <li className="flex items-center gap-2 text-sm text-gh-text break-all">
              <LocationIcon /> New Delhi, India
            </li>
            <li className="flex items-center gap-2 text-sm text-gh-text break-all">
              <EmailIcon />{" "}
              <a
                href="mailto:your.email@gmail.com"
                className="hover:underline hover:text-gh-link"
              >
                your.email@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-gh-text break-all">
              <PhoneIcon />{" "}
              <a
                href="tel:+919876543210"
                className="hover:underline hover:text-gh-link"
              >
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-gh-text break-all">
              <LinkIcon />{" "}
              <a
                href="https://linkedin.com/in/pranavi"
                target="_blank"
                rel="noreferrer"
                className="hover:underline hover:text-gh-link"
              >
                linkedin.com/in/pranavi
              </a>
            </li>
          </ul>

          <div>
            <h2 className="text-base font-semibold mb-2">Organizations & Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {["Excel", "Google Sheets", "Tableau", "Python", "SQL", "Pandas"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="border border-gh-border px-2.5 py-0.5 rounded-full text-xs font-medium text-gh-muted whitespace-nowrap"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-grow min-w-0">
          {/* Tabs */}
          <nav className="flex border-b border-gh-border mb-6 gap-2">
            <div className="flex items-center gap-2 py-2 px-4 text-sm font-semibold text-gh-text border-b-2 border-[#f78166] cursor-default">
              <RepoIcon />
              Repositories{" "}
              <span className="bg-[#6e768166] rounded-full px-2 text-xs font-medium">
                {filteredProjects.length}
              </span>
            </div>
          </nav>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-4 border-b border-gh-border pb-4 mb-6">
            <input
              type="text"
              placeholder="Find a repository..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gh-bg border border-gh-border text-gh-text py-1.5 px-3 rounded-md w-full max-w-[320px] text-sm outline-none focus:border-gh-link focus:ring-1 focus:ring-gh-link/30 transition-shadow"
            />
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All" },
                { id: "excel", label: "Excel / Sheets" },
                { id: "looker", label: "Looker Studio" },
                { id: "python", label: "Python" },
                { id: "tableau", label: "Tableau" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`border px-3.5 py-1 rounded-full text-sm font-medium transition-colors ${
                    filter === btn.id
                      ? "bg-gh-link text-white border-gh-link"
                      : "bg-gh-btn border-gh-border text-gh-text hover:bg-gh-btn-hover"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="flex flex-col border border-gh-border rounded-md bg-gh-bg cursor-pointer hover:border-gh-muted transition-colors overflow-hidden group"
                >
                  <div className="w-full h-36 border-b border-gh-border relative bg-[#161b22]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:opacity-90 transition-opacity"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <div className="flex items-start gap-2 flex-wrap">
                        <RepoIcon />
                        <span className="text-sm font-semibold text-gh-link break-all hover:underline">
                          {project.title}
                        </span>
                      </div>
                      <span className="border border-gh-border text-gh-muted text-xs px-2 py-0.5 rounded-full whitespace-nowrap">
                        Public
                      </span>
                    </div>
                    <p className="text-xs text-gh-muted mb-4 flex-grow line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#388bfd1a] text-gh-link text-xs font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gh-muted flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-3 h-3 rounded-full ${
                            project.category === "excel"
                              ? "bg-gh-green"
                              : project.category === "tableau"
                              ? "bg-gh-orange"
                              : project.category === "python"
                              ? "bg-gh-yellow"
                              : "bg-gh-link"
                          }`}
                        ></span>
                        <span className="capitalize">{project.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-gh-muted border border-dashed border-gh-border rounded-md col-span-2 mb-8">
              No repositories match your search or filter.
            </div>
          )}

          {/* Contribution Graph (Mock) */}
          <div className="border border-gh-border rounded-md p-4 mb-10 overflow-hidden">
            <h3 className="text-base font-normal mb-2">
              1,402 contributions in the last year
            </h3>
            <div className="flex flex-wrap gap-[3px]">
              {Array.from({ length: 200 }).map((_, i) => {
                const levels = [
                  "bg-[#161b22]",
                  "bg-[#0e4429]",
                  "bg-[#006d32]",
                  "bg-[#26a641]",
                  "bg-[#39d353]",
                ];
                // Use deterministic calculation to prevent hydration errors between server and client
                const level = levels[(i * 13 + 7) % levels.length];
                return (
                  <div
                    key={i}
                    className={`w-[11px] h-[11px] rounded-[2px] outline outline-1 outline-white/5 -outline-offset-1 ${level}`}
                  ></div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-gh-border p-10 text-center text-xs text-gh-muted bg-gh-bg mt-auto">
        <p>&copy; {new Date().getFullYear()} Pranavi Mathur. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:underline hover:text-gh-link">
            LinkedIn
          </a>
          <a href="#" className="hover:underline hover:text-gh-link">
            GitHub
          </a>
          <a href="#" className="hover:underline hover:text-gh-link">
            Contact
          </a>
        </div>
      </footer>

      {/* Modal Overlay */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4 transition-opacity"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-gh-bg-sec border border-gh-border rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Prevent close on modal content click
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-gh-border flex justify-between items-center shrink-0">
              <h2 className="text-base font-semibold break-words pr-4">
                {selectedProject.title}
              </h2>
              <button
                className="p-1 text-gh-muted hover:text-gh-text transition-colors"
                onClick={() => setSelectedProject(null)}
              >
                <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current">
                  <path d="M3.72 3.72a.75.75 0 011.06 0L8 6.94l3.22-3.22a.75.75 0 111.06 1.06L9.06 8l3.22 3.22a.75.75 0 11-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 01-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 010-1.06z"></path>
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto flex-grow custom-scrollbar">
              <div className="w-full relative aspect-video border border-gh-border rounded-md mb-6 overflow-hidden bg-gh-bg">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Case Study Content */}
              <div className="text-sm text-gh-text space-y-4">
                <div>
                  <h4 className="text-gh-link font-semibold text-base mb-1">
                    🎯 Problem Statement
                  </h4>
                  <p>{selectedProject.caseStudy.problem}</p>
                </div>

                <div>
                  <h4 className="text-gh-link font-semibold text-base mb-1">
                    📊 Dataset Overview
                  </h4>
                  <p>{selectedProject.caseStudy.dataset}</p>
                </div>

                {selectedProject.caseStudy.cleaning && (
                  <div>
                    <h4 className="text-gh-link font-semibold text-base mb-1">
                      🧹 Data Cleaning & Preparation
                    </h4>
                    <ul className="list-disc ml-5 space-y-1">
                      {selectedProject.caseStudy.cleaning.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="text-gh-link font-semibold text-base mb-1">
                    📈 Analysis Performed
                  </h4>
                  {Array.isArray(selectedProject.caseStudy.analysis) ? (
                    <ul className="list-disc ml-5 space-y-1">
                      {selectedProject.caseStudy.analysis.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{selectedProject.caseStudy.analysis}</p>
                  )}
                </div>

                <div>
                  <h4 className="text-gh-link font-semibold text-base mb-1">
                    💡 Key Insights
                  </h4>
                  <p>{selectedProject.caseStudy.insights}</p>
                </div>

                <div>
                  <h4 className="text-gh-link font-semibold text-base mb-1">
                    💼 Business Recommendations
                  </h4>
                  <p>
                    <strong>Action:</strong> {selectedProject.caseStudy.recommendations}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gh-border flex justify-end gap-3 shrink-0 bg-gh-bg-sec rounded-b-xl">
              <button
                className="bg-gh-btn hover:bg-gh-btn-hover border border-gh-border text-gh-text px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
                onClick={() => setSelectedProject(null)}
              >
                Cancel
              </button>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="bg-gh-primary hover:bg-gh-primary-hover border border-white/10 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors text-center"
              >
                {selectedProject.category === "excel"
                  ? "View Google Sheet"
                  : selectedProject.category === "tableau"
                  ? "View Interactive Dashboard"
                  : "View Live Project"}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

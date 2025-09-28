import React, { useMemo, useState } from "react";
import { Github, Linkedin, Mail, Database, Cpu, BarChart3, Cloud, Shield, Sparkles, ExternalLink, X, Search } from "lucide-react";

const GITHUB = "https://github.com/iradukundajp";
const LINKEDIN = "https://www.linkedin.com/"; // add your profile URL
const EMAIL = "mailto:jeanpaul@example.com"; // replace with your email
const CV_URL = "#"; // optional: link to your PDF CV

// project data (edit freely)
const PROJECTS = [
  {
    id: "airbnb-medallion",
    title: "Airbnb Medallion Architecture (PySpark)",
    summary: "End-to-end data lakehouse: Raw→Bronze→Silver→Gold with SCD2, surrogate keys, date dimension, revenue analytics.",
    bullets: [
      "Ingestion & schema unification for listings/booking datasets",
      "Transformations with PySpark; partitioned Parquet outputs",
      "Type-2 slowly changing dimensions; MD5 surrogate keys",
      "Gold star schema (FactBookings, DimListing, DimDate); 7 revenue plots"
    ],
    tags: ["Data Engineering", "PySpark", "Medallion", "Lakehouse", "SCD2"],
    links: {
      repo: "https://github.com/iradukundajp",
      demo: "",
      writeup: ""
    }
  },
  {
    id: "adventureworks-revenue",
    title: "AdventureWorks Revenue Analytics (SQL + Python)",
    summary: "SQL modeling & business insights: cohort revenue, product tiers, seasonality, customer segmentation.",
    bullets: [
      "Dimensional modeling and KPI drilldowns",
      "Window functions for cohorts & retention",
      "Python visualizations exported to PDF dashboard"
    ],
    tags: ["Data Analysis", "SQL", "Python", "KPIs", "Dashboard"],
    links: {
      repo: "https://github.com/iradukundajp",
      demo: "",
      writeup: ""
    }
  },
  {
    id: "cloud-pipeline-aws",
    title: "Serverless Data Pipeline on AWS",
    summary: "API→S3 ingestion, Glue ETL, Athena/Redshift query layer, automated daily schedule.",
    bullets: [
      "CloudFormation/IaC skeleton for reproducibility",
      "Data quality checks and basic lineage notes",
      "Cost-optimized storage and partitioning"
    ],
    tags: ["Cloud", "AWS", "ETL", "Glue", "Athena", "Redshift"],
    links: {
      repo: "https://github.com/iradukundajp",
      demo: "",
      writeup: ""
    }
  },
  {
    id: "sharehub-csharp",
    title: "ShareHub – Neighborhood Resource Sharing (C# + MySQL)",
    summary: "Windows Forms app with MySQL backend: items, borrow requests, messaging, reviews, logs.",
    bullets: [
      "Entity design (Users, Items, Requests, Reviews, SystemLogs)",
      "Input validation & DAL pattern; ERD + UML diagrams",
      "Seed data & test harness; deployment guide"
    ],
    tags: ["Software", "C#", "MySQL", "Windows Forms", "ERD/UML"],
    links: {
      repo: "https://github.com/iradukundajp/ShareHub-Windows-Forms",
      demo: "",
      writeup: ""
    }
  },
  {
    id: "campinghub",
    title: "CampingHub – Booking Platform (Vue + Prisma + MySQL)",
    summary: "Full‑stack booking MVP with listings, search, reviews, and admin moderation.",
    bullets: [
      "Vue3 + Pinia frontend; Express/Prisma backend",
      "MySQL schema & migrations; role‑based access",
      "API docs and Postman collection"
    ],
    tags: ["Full‑stack", "Vue", "Prisma", "MySQL", "REST"],
    links: {
      repo: "https://github.com/iradukundajp/CampingHub-Frontend",
      demo: "",
      writeup: ""
    }
  },
  {
    id: "tatu-react-native",
    title: "TATU – React Native App (Expo, TS)",
    summary: "Mobile app prototype for tattoo artists and clients: profiles, booking, messaging.",
    bullets: [
      "TypeScript + Expo; clean architecture (SoC)",
      "Reusable UI kit; form validation hooks",
      "Mock API + offline‑first patterns"
    ],
    tags: ["Mobile", "React Native", "TypeScript", "SoC"],
    links: {
      repo: "https://github.com/iradukundajp/TATU-Front-End",
      demo: "",
      writeup: ""
    }
  }
];

const TAGS = [
  { key: "all", label: "All" },
  { key: "Data Engineering", label: "Data Engineering" },
  { key: "Data Analysis", label: "Data Analysis" },
  { key: "Cloud", label: "Cloud" },
  { key: "Dashboard", label: "Dashboards" },
  { key: "Software", label: "Software" },
  { key: "Mobile", label: "Mobile" },
];

export default function PortfolioSite() {
  const [activeTag, setActiveTag] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter(p =>
      (activeTag === "all" || p.tags.includes(activeTag)) &&
      (query.trim() === "" || (p.title + p.summary + p.tags.join(" ")).toLowerCase().includes(query.toLowerCase()))
    );
  }, [activeTag, query]);

  function openProject(p) {
    setSelectedProject(p);
  }

  function closeProject() {
    setSelectedProject(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Portfolio</p>
              <h1 className="font-semibold leading-4">Jean Paul Iradukunda</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a 
              href={GITHUB} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Github className="h-4 w-4"/>
              GitHub
            </a>
            <a 
              href={LINKEDIN} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Linkedin className="h-4 w-4"/>
              LinkedIn
            </a>
            <a 
              href={CV_URL}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-2xl transition-colors"
            >
              Download CV
              <ExternalLink size={16}/>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-4">
        <div className="grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">Data Engineering & Analytics</h2>
            <p className="mt-3 text-slate-600">I design clean, repeatable data pipelines and deliver decision‑ready insights. Final‑year BSc in Data Science, Protection & Security (Belgium). Focus on PySpark, SQL, cloud (AWS/Azure), and dimensional modeling.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-xl">
                <Database className="h-3 w-3"/> PySpark / SQL
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-xl">
                <Cloud className="h-3 w-3"/> AWS / Azure
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-xl">
                <BarChart3 className="h-3 w-3"/> BI & KPIs
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-xl">
                <Shield className="h-3 w-3"/> Data Governance
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <a 
                href="#projects"
                className="px-6 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-2xl transition-colors"
              >
                View Projects
              </a>
              <a 
                href={EMAIL}
                className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:border-slate-400 rounded-2xl transition-colors"
              >
                <Mail className="h-4 w-4"/>
                Contact
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-3xl border shadow-sm p-4 bg-white">
              <h3 className="font-semibold mb-2">Quick Highlights</h3>
              <ul className="text-sm space-y-2 list-disc pl-5 text-slate-600">
                <li>Medallion Architecture (Raw→Gold), SCD2, surrogate keys</li>
                <li>Serverless pipelines on AWS (S3, Glue, Athena/Redshift)</li>
                <li>Business dashboards & revenue analytics</li>
                <li>Clean code, docs & diagrams for reproducibility</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-6xl mx-auto px-4" id="projects">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 py-3">
          {/* Tags */}
          <div className="flex bg-slate-100 rounded-2xl p-1">
            {TAGS.map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTag(t.key)}
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                  activeTag === t.key 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search projects, tags…"
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            />
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 py-4">
          {filtered.map(p => (
            <div
              key={p.id}
              onClick={() => openProject(p)}
              className="bg-white rounded-3xl border shadow-sm hover:shadow-md transition-shadow cursor-pointer p-5"
            >
              <h4 className="font-semibold text-lg leading-snug mb-2">{p.title}</h4>
              <p className="text-sm text-slate-600 mb-3 line-clamp-3">{p.summary}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="px-2 py-1 text-xs border border-slate-200 text-slate-600 rounded-xl"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-500">Click to see details</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{selectedProject.title}</h3>
                  <p className="text-slate-600">{selectedProject.summary}</p>
                </div>
                <button
                  onClick={closeProject}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-2 mb-4">
                {selectedProject.bullets.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <Cpu size={14} className="mt-0.5 text-slate-400"/>
                    <p>{bullet}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-xl"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {selectedProject.links.repo && (
                    <a
                      href={selectedProject.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm border border-slate-300 hover:border-slate-400 rounded-2xl transition-colors"
                    >
                      <Github className="h-4 w-4"/>
                      Repository
                    </a>
                  )}
                  {selectedProject.links.demo && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm border border-slate-300 hover:border-slate-400 rounded-2xl transition-colors"
                    >
                      <ExternalLink className="h-4 w-4"/>
                      Demo
                    </a>
                  )}
                  {selectedProject.links.writeup && (
                    <a
                      href={selectedProject.links.writeup}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm border border-slate-300 hover:border-slate-400 rounded-2xl transition-colors"
                    >
                      <ExternalLink className="h-4 w-4"/>
                      Write‑up
                    </a>
                  )}
                </div>
                <button
                  onClick={closeProject}
                  className="px-6 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-2xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-10 border-t bg-white/60">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 items-center">
          <div>
            <p className="text-sm text-slate-600">© {new Date().getFullYear()} Jean Paul Iradukunda. All rights reserved.</p>
          </div>
          <div className="flex justify-center gap-3">
            <span className="px-3 py-1 text-sm border border-slate-300 text-slate-600 rounded-xl">
              Open to Internships
            </span>
            <span className="px-3 py-1 text-sm border border-slate-300 text-slate-600 rounded-xl">
              Belgium & Remote
            </span>
          </div>
          <div className="flex justify-end gap-2">
            <a 
              href={GITHUB} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Github className="h-4 w-4"/>
              GitHub
            </a>
            <a 
              href={LINKEDIN} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Linkedin className="h-4 w-4"/>
              LinkedIn
            </a>
            <a 
              href={EMAIL}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 hover:border-slate-400 rounded-2xl transition-colors"
            >
              <Mail className="h-4 w-4"/>
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
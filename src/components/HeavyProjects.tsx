import { portfolioData } from "@/data/portfolio-data";

export default function HeavyProjects() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center mb-20 animate-in slide-in-from-bottom-5 duration-700">
          <h2 className="text-3xl md:text-5xl font-heading font-black mb-6 text-foreground tracking-tight">
            Flagship Engineering
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Complex systems built for scale, reliability, and performance.
          </p>
        </div>

        <div className="space-y-32 max-w-6xl mx-auto">
          {/* Project 1: HR Portal */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Side */}
            <div className="lg:col-span-7 relative order-2 lg:order-1">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-500"></div>
              <div className="relative rounded-xl bg-white border border-gray-200 overflow-hidden shadow-xl aspect-video flex items-center justify-center group-hover:scale-[1.01] transition-transform duration-500">
                {/* Simulated Interface/Diagram */}
                <div className="w-full h-full bg-[#0f172a] relative p-8">
                  <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

                  {/* Architecture block representation */}
                  <div className="grid grid-cols-3 gap-4 h-full items-center">
                    <div className="flex flex-col gap-4">
                      <div className="p-4 rounded bg-slate-800 border border-slate-700 text-center">
                        <div className="w-8 h-8 mx-auto bg-blue-500/20 rounded mb-2 flex items-center justify-center text-blue-400">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-mono text-gray-400">
                          Auth Service
                        </span>
                      </div>
                      <div className="p-4 rounded bg-slate-800 border border-slate-700 text-center">
                        <div className="w-8 h-8 mx-auto bg-green-500/20 rounded mb-2 flex items-center justify-center text-green-400">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-mono text-gray-400">
                          Employee Svc
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-0.5 bg-slate-700"></div>
                        <div className="absolute w-0.5 h-full bg-slate-700"></div>
                      </div>
                      <div className="relative z-10 p-3 rounded-full bg-slate-900 border-2 border-slate-700">
                        <span className="text-xs font-bold text-white">
                          KAFKA
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="p-4 rounded bg-slate-800 border border-slate-700 text-center">
                        <div className="w-8 h-8 mx-auto bg-purple-500/20 rounded mb-2 flex items-center justify-center text-purple-400">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-mono text-gray-400">
                          Payroll Svc
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      DOCKER_CONTAINERS: ONLINE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-500 uppercase bg-blue-500/10 rounded-full border border-blue-500/20">
                Microservices Architecture
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Enterprise HR Management
              </h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                A distributed system designed to handle complex payroll and
                employee management workflows. Decomposed into isolated services
                for fault tolerance and independent scaling.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 text-green-500 flex-shrink-0">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold text-sm">
                      Service Decoupling
                    </h4>
                    <p className="text-sm text-gray-500">
                      Split Auth, Employee, and Payroll domains into separate
                      Docker containers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 text-green-500 flex-shrink-0">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold text-sm">
                      Container Orchestration
                    </h4>
                    <p className="text-sm text-gray-500">
                      Docker Compose environment mirroring production
                      infrastructure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Java Spring Boot",
                  "Kafka",
                  "PostgreSQL",
                  "Docker",
                  "Next.js",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono font-medium text-gray-400 border border-gray-200 dark:border-gray-800 rounded bg-gray-50 dark:bg-gray-900"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project 2: High-Performance Dashboard */}
          <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Content Side */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-teal-500 uppercase bg-teal-500/10 rounded-full border border-teal-500/20">
                Real-time Data Visualization
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Analytics & Reporting Engine
              </h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                A high-throughput dashboard for visualizing complex datasets.
                Optimized for performance with Server-Side Rendering (SSR) and
                aggressive caching strategies to ensure millisecond load times.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 text-green-500 flex-shrink-0">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold text-sm">
                      Vital Web Vitals
                    </h4>
                    <p className="text-sm text-gray-500">
                      Achieved 100/100 Lighthouse score via Next.js
                      optimizations.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 text-green-500 flex-shrink-0">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-foreground font-semibold text-sm">
                      Redis Caching Layer
                    </h4>
                    <p className="text-sm text-gray-500">
                      Sub-50ms data retrieval for frequent analytic queries.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js 14",
                  "TypeScript",
                  "Redis",
                  "Recharts",
                  "Tailwind",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono font-medium text-gray-400 border border-gray-200 dark:border-gray-800 rounded bg-gray-50 dark:bg-gray-900"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Side */}
            <div className="lg:col-span-7 relative order-1 lg:order-2">
              <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-500"></div>
              <div className="relative rounded-xl bg-white border border-gray-200 overflow-hidden shadow-xl aspect-video flex flex-col group-hover:scale-[1.01] transition-transform duration-500">
                {/* Simulated Dashboard UI */}
                <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                    <div className="h-2 w-20 bg-slate-800 rounded"></div>
                  </div>
                  <div className="h-6 px-3 bg-teal-500/20 text-teal-400 rounded text-[10px] flex items-center font-mono">
                    LIVE_STREAM
                  </div>
                </div>
                <div className="p-6 flex-1 bg-[#0f172a] relative">
                  {/* Simulated Graph */}
                  <div className="flex items-end justify-between h-32 gap-2 mb-6">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((h, i) => (
                      <div
                        key={i}
                        className="w-full bg-slate-800 rounded-t relative group/bar"
                      >
                        <div
                          style={{ height: `${h}%` }}
                          className="absolute bottom-0 w-full bg-gradient-to-t from-teal-600 to-teal-400 rounded-t opacity-80 group-hover/bar:opacity-100 transition-all"
                        ></div>
                      </div>
                    ))}
                  </div>

                  {/* Simulated Metrics Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-800">
                      <div className="text-[10px] text-gray-500 uppercase mb-1">
                        Users
                      </div>
                      <div className="text-xl font-bold text-white">12.5k</div>
                      <div className="text-[10px] text-emerald-400">↑ 12%</div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-800">
                      <div className="text-[10px] text-gray-500 uppercase mb-1">
                        Latency
                      </div>
                      <div className="text-xl font-bold text-white">42ms</div>
                      <div className="text-[10px] text-emerald-400">- 5ms</div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-slate-800">
                      <div className="text-[10px] text-gray-500 uppercase mb-1">
                        Requests
                      </div>
                      <div className="text-xl font-bold text-white">1.2M</div>
                      <div className="text-[10px] text-blue-400">Stable</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

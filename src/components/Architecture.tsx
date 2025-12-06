import { portfolioData } from "@/data/portfolio-data";

export default function Architecture() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#050505] relative overflow-hidden font-sans">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-mono mb-4 border border-blue-200 dark:border-blue-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            SYSTEM ARCHITECTURE v1.0
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black mb-4 text-foreground tracking-tight">
            Integrated Engineering Stack
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A live look at the scalable infrastructure powering enterprise
            solutions.
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="max-w-7xl mx-auto bg-white dark:bg-[#0a0a0a] rounded-xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden">
          {/* Dashboard Header */}
          <div className="bg-gray-100 dark:bg-[#111] px-4 py-2 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
            </div>
            <div className="text-xs font-mono text-gray-400">
              root@portfolio-server:~/architecture
            </div>
          </div>

          <div className="p-8 md:p-12 relative">
            {/* Background Grid */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            ></div>

            {/* Main Flow Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
              {/* Node 1: Frontend */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative h-full bg-gray-50 dark:bg-[#111] rounded-lg border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-teal-500/10 rounded-md">
                        <svg
                          className="w-6 h-6 text-teal-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <span className="px-2 py-1 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-mono rounded uppercase tracking-wider">
                        Online
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      Frontend Client
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 font-mono">
                      Next.js 14 • React • Tailwind
                    </p>

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>SSR Status</span>
                        <span className="text-green-500">Active</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-teal-500 h-1.5 rounded-full w-[92%]"></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Performance Score</span>
                        <span>98/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-800">
                    &gt; Initiating secure handshake...
                  </div>
                </div>
              </div>

              {/* Connector Lines (Desktop) */}
              <div className="hidden lg:block absolute top-1/2 left-1/3 -translate-y-1/2 w-8 h-full z-0 pointer-events-none">
                {/* This is a placeholder for precise positioning, simpler to do distinct connectors */}
              </div>

              {/* Node 2: Backend Core */}
              <div className="group relative lg:mt-12">
                {" "}
                {/* Offset slightly for visual interest */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse"></div>
                <div className="relative h-full bg-gray-50 dark:bg-[#0f172a] rounded-lg border border-blue-500/30 p-6 flex flex-col justify-between shadow-2xl">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-blue-500/10 rounded-md">
                        <svg
                          className="w-6 h-6 text-blue-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                          />
                        </svg>
                      </div>
                      <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-mono rounded uppercase tracking-wider">
                        Processing
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      Microservices Mesh
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 font-mono">
                      Spring Boot 3 • Java 21
                    </p>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="bg-white dark:bg-[#1e293b] p-2 rounded border border-gray-100 dark:border-gray-700 text-center">
                        <div className="text-[10px] text-gray-400 uppercase">
                          Threads
                        </div>
                        <div className="text-lg font-bold text-blue-500">
                          200+
                        </div>
                      </div>
                      <div className="bg-white dark:bg-[#1e293b] p-2 rounded border border-gray-100 dark:border-gray-700 text-center">
                        <div className="text-[10px] text-gray-400 uppercase">
                          Uptime
                        </div>
                        <div className="text-lg font-bold text-green-500">
                          99.9%
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-mono bg-black/5 dark:bg-black/30 p-2 rounded text-gray-600 dark:text-gray-400">
                      <div>$ ./mvnw -Pprod boot:run</div>
                      <div className="text-green-500">
                        &gt; Started Application in 2.4s
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Node 3: Infrastructure */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative h-full bg-gray-50 dark:bg-[#111] rounded-lg border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-purple-500/10 rounded-md">
                        <svg
                          className="w-6 h-6 text-purple-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                          />
                        </svg>
                      </div>
                      <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-[10px] font-mono rounded uppercase tracking-wider">
                        Healthy
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      Infrastructure
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 font-mono">
                      Docker • PostgreSQL
                    </p>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-300">
                          db-primary (PostgreSQL 16)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-300">
                          redis-cache
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600 dark:text-gray-300">
                          kafka-broker
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-800">
                    &gt; Containers synchronized.
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting Pipes (Visual Only) */}
            <div className="hidden lg:block absolute top-[40%] left-0 w-full h-px border-t-2 border-dashed border-gray-300 dark:border-gray-800 z-0"></div>
          </div>

          <div className="bg-gray-100 dark:bg-[#111] px-4 py-2 border-t border-gray-200 dark:border-gray-800 text-center">
            <p className="text-[10px] font-mono text-gray-400">
              MONITORING_ORCHESTRATOR_ID: 8A-22-L4
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

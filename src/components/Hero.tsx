import { portfolioData } from "@/data/portfolio-data";

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section className="relative min-h-screen pt-24 pb-32 flex flex-col items-center justify-center overflow-hidden bg-background text-foreground">
      {/* Background - Code/Grid Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(to right, #e2e8f0 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-background via-transparent h-full w-full pointer-events-none"></div>

      {/* Floating Tech Logos Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Top Left - Spring */}
        <div className="absolute top-[15%] left-[10%] opacity-20 animate-in fade-in zoom-in duration-1000 delay-300">
          <svg
            className="w-24 h-24 text-emerald-600"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="m23.693 10.7058-4.73-8.1844c-.4094-.7106-1.4166-1.2942-2.2402-1.2942H7.2725c-.819 0-1.8308.5836-2.2402 1.2942L.307 10.7058c-.4095.7106-.4095 1.873 0 2.5837l4.7252 8.189c.4094.7107 1.4166 1.2943 2.2402 1.2943h9.455c.819 0 1.826-.5836 2.2402-1.2942l4.7252-8.189c.4095-.7107.4095-1.8732 0-2.5838zM10.9763 5.7547c0-.5365.4377-.9742.9742-.9742s.9742.4377.9742.9742v5.8217c0 .5366-.4377.9742-.9742.9742s-.9742-.4376-.9742-.9742zm.9742 12.4294c-3.6427 0-6.6077-2.965-6.6077-6.6077.0047-2.0896.993-4.0521 2.6685-5.304a.8657.8657 0 0 1 1.2142.1788.8657.8657 0 0 1-.1788 1.2143c-2.1602 1.6048-2.612 4.6592-1.0072 6.8194 1.6049 2.1603 4.6593 2.612 6.8195 1.0072 1.2378-.9177 1.9673-2.372 1.9673-3.9157a4.8972 4.8972 0 0 0-1.9861-3.925c-.386-.2824-.466-.8284-.1836-1.2143.2824-.386.8283-.466 1.2143-.1835 1.6895 1.2471 2.6826 3.2238 2.6873 5.3228 0 3.6474-2.965 6.6077-6.6077 6.6077z"></path>
          </svg>
        </div>

        {/* Top Right - React/Next */}
        <div className="absolute top-[20%] right-[15%] opacity-20 animate-in fade-in zoom-in duration-1000 delay-500">
          <svg
            className="w-32 h-32 text-blue-500 animate-[spin_10s_linear_infinite]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <circle cx="12" cy="12" r="2"></circle>
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4"
              transform="rotate(0 12 12)"
            ></ellipse>
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4"
              transform="rotate(60 12 12)"
            ></ellipse>
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4"
              transform="rotate(120 12 12)"
            ></ellipse>
          </svg>
        </div>

        {/* Bottom Left - Docker */}
        <div className="absolute bottom-[40%] left-[5%] opacity-[0.15] animate-in fade-in zoom-in duration-1000 delay-700">
          <svg
            className="w-28 h-28 text-blue-700"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M13,11.3 L13,8.7 L10.6,8.7 L10.6,11.3 L13,11.3 Z M13,7.6 L13,5 L10.6,5 L10.6,7.6 L13,7.6 Z M13,3.8 L13,1.2 L10.6,1.2 L10.6,3.8 L13,3.8 Z M9.3,11.3 L9.3,8.7 L6.9,8.7 L6.9,11.3 L9.3,11.3 Z M9.3,7.6 L9.3,5 L6.9,5 L6.9,7.6 L9.3,7.6 Z M5.6,11.3 L5.6,8.7 L3.2,8.7 L3.2,11.3 L5.6,11.3 Z M2.3,15 C1.7,15.7 6.4,22.2 11.5,22.2 C11.5,22.2 21.6,21.6 22.8,12.7 L22.8,12.7 C22.8,12.7 20,15 15.6,15 L2.3,15 Z"></path>
          </svg>
        </div>

        {/* Bottom Right - Java/Coffee */}
        <div className="absolute bottom-[35%] right-[10%] opacity-[0.15] animate-in fade-in zoom-in duration-1000 delay-1000">
          <svg
            className="w-20 h-20 text-orange-600"
            viewBox="0 0 24 24"
          {hero.headline}
        </h1>
        <p className="font-sans text-lg md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
          {hero.subheadline}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <span className="px-5 py-2.5 rounded-lg border-2 border-blue-100 bg-blue-50 text-blue-700 font-mono text-sm font-bold tracking-wide hover:border-blue-300 transition-colors duration-300 cursor-default">
            Java Certified
          </span>
          <span className="px-5 py-2.5 rounded-lg border-2 border-emerald-100 bg-emerald-50 text-emerald-700 font-mono text-sm font-bold tracking-wide hover:border-emerald-300 transition-colors duration-300 cursor-default">
            Spring Boot
          </span>
          <span className="px-5 py-2.5 rounded-lg border-2 border-violet-100 bg-violet-50 text-violet-700 font-mono text-sm font-bold tracking-wide hover:border-violet-300 transition-colors duration-300 cursor-default">
            Docker
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 z-10 animate-in slide-in-from-bottom-5 duration-1000 delay-200">
        <div className="max-w-7xl mx-auto bg-slate-50 rounded-xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Dashboard Header */}
          <div className="bg-white px-6 py-3 border-b border-slate-200 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            </div>
            <div className="flex gap-4 text-xs font-medium text-slate-500 font-mono">
              <span className="hidden sm:inline">
                cpu: <span className="text-emerald-600">12%</span>
              </span>
              <span className="hidden sm:inline">
                mem: <span className="text-blue-600">2.4GB</span>
              </span>
              <span>root@portfolio-system</span>
            </div>
          </div>

          <div className="p-8 md:p-12 relative bg-slate-50/50">
            {/* Subtle Grid Background */}
            <div
              className="absolute inset-0 opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(#64748b 1px, transparent 1px), linear-gradient(to right, #64748b 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            ></div>

            {/* Main Flow Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 text-left">
              {/* Node 1: Frontend (Client) */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-xl blur opacity-10 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative h-full bg-white rounded-xl border border-slate-200 hover:border-teal-300 p-6 shadow-sm transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-2.5 bg-teal-50 rounded-lg border border-teal-100">
                      <svg
                        className="w-6 h-6 text-teal-600"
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
                    <span className="px-2.5 py-1 bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-teal-100">
                      Client Running
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    Frontend Layer
                  </h3>
                  <p className="text-sm text-slate-500 mb-5 font-mono">
                    Next.js 14 • React • SSR
                  </p>

                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500 font-medium">
                        Build Status
                      </span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{" "}
                        Ready
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-teal-500 h-1.5 rounded-full w-[98%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Node 2: Backend (API) */}
              <div className="group relative lg:mt-12">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500 hover:animate-pulse"></div>
                <div className="relative h-full bg-white rounded-xl border-2 border-blue-100 hover:border-blue-300 p-6 shadow-lg transform lg:-translate-y-2 transition-all duration-300">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide shadow-sm">
                    Core Config
                  </div>

                  <div className="flex justify-between items-start mb-6 mt-2">
                    <div className="p-2.5 bg-blue-50 rounded-lg border border-blue-100">
                      <svg
                        className="w-6 h-6 text-blue-600"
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
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-blue-100">
                      API Active
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    Microservices Mesh
                  </h3>
                  <p className="text-sm text-slate-500 mb-5 font-mono">
                    Spring Boot • Java 21
                  </p>

                  <div className="bg-slate-900 rounded-lg p-3 font-mono text-xs text-slate-300 shadow-inner">
                    <div className="flex justify-between text-slate-500 mb-1.5 border-b border-slate-700/50 pb-1">
                      <span>instance-id</span>
                      <span>us-east-1a</span>
                    </div>
                    <div className="space-y-1">
                      <div className="text-emerald-400">✓ Auth Service</div>
                      <div className="text-emerald-400">✓ User Service</div>
                      <div className="text-blue-400">➜ Limit: 200 req/s</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Node 3: Infrastructure (Data) */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-400 to-purple-400 rounded-xl blur opacity-10 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative h-full bg-white rounded-xl border border-slate-200 hover:border-violet-300 p-6 shadow-sm transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-2.5 bg-violet-50 rounded-lg border border-violet-100">
                      <svg
                        className="w-6 h-6 text-violet-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        />
                      </svg>
                    </div>
                    <span className="px-2.5 py-1 bg-violet-50 text-violet-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-violet-100">
                      Cluster OK
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    Infrastructure
                  </h3>
                  <p className="text-sm text-slate-500 mb-5 font-mono">
                    Docker • PostgreSQL
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                    <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-slate-600">Postgres</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-slate-600">Redis</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-slate-600">Kafka</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-slate-600">Docker</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting Pipes (Visual Only) */}
            <div className="hidden lg:block absolute top-[48%] left-10 right-10 h-0.5 bg-gradient-to-r from-teal-200 via-blue-300 to-violet-200 border-t border-dashed border-white/50 z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

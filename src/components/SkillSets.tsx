export default function SkillSets() {
  const skills = [
    {
      category: "Backend Engineering",
      icon: (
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
      ),
      items: [
        "Java 17+",
        "Spring Boot 3",
        "Hibernate / JPA",
        "RESTful APIs",
        "Microservices Patterns",
        "PostgreSQL / MySQL",
      ],
      color: "border-l-blue-500",
    },
    {
      category: "Frontend Modernization",
      icon: (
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
      ),
      items: [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Server-Side Rendering (SSR)",
      ],
      color: "border-l-teal-500",
    },
    {
      category: "DevOps & Cloud",
      icon: (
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
      ),
      items: [
        "Docker / Compose",
        "CI/CD Pipelines",
        "AWS Basics",
        "Git / GitHub Actions",
        "Linux Environment",
        "Nginx",
      ],
      color: "border-l-purple-500",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-black mb-4 text-foreground">
            Technical Arsenal
          </h2>
          <p className="text-gray-500">
            A specialized toolset for building robust, full-stack solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className={`bg-background p-8 rounded-xl shadow-lg border-t-4 ${skill.color} hover:transform hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  {skill.icon}
                </div>
                <h3 className="font-bold text-xl">{skill.category}</h3>
              </div>

              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                  >
                    <svg
                      className="w-4 h-4 text-green-500 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

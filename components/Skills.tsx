import { Layers } from "lucide-react";

const projects = [
  {
    title: "React Native",
    tags: ["TypeScript", "Node.js", "Axios", "Turbo Modules", "..."],
    link: "#",
    github: "#",
  },
  {
    title: "Android Native",
    tags: ["Xml", "Kotlin", "Fuel", "Retrofit", "..."],
    link: "#",
    github: "#",
  },
  {
    title: "Flutter",
    tags: ["Dart", "Flutter", "..."],
    link: "#",
    github: "#",
  },
  {
    title: "Next.js",
    tags: ["Typescript", "Node.js", "Axios", "Shadcn", "..."],
    link: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="web2-panel overflow-hidden scroll-mt-4">
      <div className="web2-panel-header px-4 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers size={14} className="text-[#1c5796]" aria-hidden="true" />
          <h2 className="text-[14px] font-bold font-heading text-[#133d6b]">
            Experience with
          </h2>
        </div>
        <span className="text-[11px] text-[#4f6275]">
          {projects.length} platforms
        </span>
      </div>

      <div className="p-4 bg-[#f9fbfd]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group bg-white border border-[#b9cbe0] rounded-[4px] overflow-hidden shadow-[0_1px_2px_rgba(24,48,78,0.06)] hover:border-[#008000] transition-colors"
            >
              <div className="px-3.5 py-2 bg-gradient-to-b from-[#f4f8fc] to-[#e6eff8] border-b border-[#d1dfec] flex items-center justify-between gap-2">
                <h3 className="text-[14px] font-bold font-heading text-[#133d6b] group-hover:text-[#008000] transition-colors">
                  {project.title}
                </h3>
                <span className="text-[10px] font-bold text-[#5a738e] bg-white border border-[#c6d6e6] px-1.5 py-0.5 rounded-[3px]">
                  0{index + 1}
                </span>
              </div>

              <div className="p-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={`${project.title}-${i}`}
                      className="px-2.5 py-0.5 text-[11px] font-medium bg-gradient-to-b from-[#ffffff] to-[#eaf0f7] border border-[#b9cbe0] rounded-[3px] text-[#2c435a] shadow-[inset_0_1px_0_#ffffff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

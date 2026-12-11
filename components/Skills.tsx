import { experience } from "@/data/experience";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-4">
      <h2 className="font-heading text-[18px] font-bold text-[#222222] border-b border-[#dcd9cf] pb-1.5 mb-2">
        Experience with
      </h2>

      <dl className="divide-y divide-dotted divide-[#d6d3c9]">
        {experience.map((item) => (
          <div
            key={item.title}
            className="py-2.5 grid grid-cols-1 sm:grid-cols-[145px_1fr] gap-2 items-baseline"
          >
            <dt className="font-bold text-[13px] text-[#222222]">
              {item.title}
            </dt>
            <dd className="flex flex-wrap gap-1.5">
              {item.tags.map((tag, i) => (
                <span
                  key={`${item.title}-${i}`}
                  className="px-1.5 py-0.5 text-[11px] bg-[#eef3f8] border border-[#cad8e6] rounded-[2px] text-[#284b6e]"
                >
                  {tag}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

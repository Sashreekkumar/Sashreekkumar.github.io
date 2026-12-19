import MainLayout from "../layouts/main_layout";

const contributions = [
  {
    repository: "malariagen/malariagen-data-python",
    title: "Vectorize most-common genotype imputation in PCA",
    number: 1239,
    status: "merged",
    type: "performance",
    date: "2026-03-30",
    overview:
      "Replaced Python-level loops in PCA genotype imputation with vectorized NumPy operations.",
    contribution:
      "Implemented simultaneous genotype frequency counting, mode selection, and missing-value replacement using NumPy.",
    impact:
      "Achieved a 3.4% PCA runtime improvement in the reported benchmark.",
    links: {
      pr: "https://github.com/malariagen/malariagen-data-python/pull/1239",
      repository: "https://github.com/malariagen/malariagen-data-python",
    },
  },
];

const statusStyles = {
  merged: "bg-purple-100 text-purple-700",
  open: "bg-emerald-100 text-emerald-700",
  closed: "bg-slate-200 text-slate-600",
};

function formatDate(dateString) {
  if (!dateString) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);
  if (!match) return dateString;
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function OpenSource() {
  return (
    <MainLayout>
      <section className="w-full lg:w-[55%] mx-auto px-6 py-10">
        {contributions.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-6 text-slate-500">
            No open source contributions added yet.
          </div>
        ) : (
          <div className="space-y-4">
            {contributions.map((item) => {
              const statusKey = (item.status || "open").toLowerCase();
              const statusClass =
                statusStyles[statusKey] || "bg-slate-100 text-slate-600";

              const prUrl = item.links?.pr;
              const repoUrl = item.links?.repository;

              return (
                <article
                  key={prUrl || `${item.repository}-${item.number ?? item.title}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 transition hover:border-slate-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-[0.92rem]">
                      {repoUrl ? (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#387ed1] hover:underline"
                        >
                          {item.repository}
                        </a>
                      ) : (
                        <span className="text-[#387ed1]">
                          {item.repository}
                        </span>
                      )}
                      {item.number != null && (
                        <span className="text-zinc-500">#{item.number}</span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.status && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs capitalize ${statusClass}`}
                        >
                          {item.status}
                        </span>
                      )}
                      {item.date && (
                        <span className="text-[0.92rem] text-zinc-500 ml-1">
                          {formatDate(item.date)}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-3">
                    {prUrl ? (
                      <a
                        href={prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#387ed1] transition-colors"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>

                  {[item.overview, item.contribution, item.impact].some(Boolean) && (
                    <ul className="list-disc pl-5 space-y-1.5 text-[0.92rem] text-zinc-500 leading-relaxed break-words">
                      {[item.overview, item.contribution, item.impact]
                        .filter(Boolean)
                        .map((point, index) => (
                          <li key={index}>{point}</li>
                        ))}
                    </ul>
                  )}

                  {prUrl && (
                    <div className="mt-4">
                      <a
                        href={prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.92rem] text-[#387ed1] hover:underline"
                      >
                        View pull request →
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </MainLayout>
  );
}

"use client"

import { useState } from "react"

const resumes = [
  {
    id: "thailand",
    label: "thailand",
    download: "https://drive.google.com/uc?export=download&id=1piRTl0dw7cQWOTB5gMpdeGt2kQe9x3A4",
    preview: "https://drive.google.com/file/d/1piRTl0dw7cQWOTB5gMpdeGt2kQe9x3A4/preview",
  },
  {
    id: "india",
    label: "india",
    download: "https://drive.google.com/uc?export=download&id=1y8SddS1SY37tiPVTdXX52OhmErGoGb0j",
    preview: "https://drive.google.com/file/d/1y8SddS1SY37tiPVTdXX52OhmErGoGb0j/preview",
  },
]

export function ResumePicker() {
  const [selected, setSelected] = useState(resumes[0].id)
  const current = resumes.find((r) => r.id === selected) ?? resumes[0]

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {resumes.map((r) => (
          <button
            key={r.id}
            onClick={() => setSelected(r.id)}
            aria-pressed={selected === r.id}
            className="btn-line"
          >
            {r.label}
          </button>
        ))}
        <a
          href={current.download}
          target="_blank"
          rel="noopener noreferrer"
          className="btn ml-auto"
        >
          download
        </a>
      </div>

      <div
        className="mt-6 w-full overflow-hidden bg-card"
        style={{ height: "calc(100vh - 300px)", minHeight: 520 }}
      >
        <iframe
          key={current.id}
          src={current.preview}
          loading="lazy"
          className="h-full w-full border-0"
          title={`${current.label} resume preview`}
        />
      </div>
    </div>
  )
}

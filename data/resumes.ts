import type { Resume } from "@/types/resume"

export const resumes: Resume[] = [
  {
    id: "staff-infrastructure",
    title: "Staff Infrastructure Architect",
    target: "Target: ScaleFlow & Distributed Systems",
    starred: true,
    revisions: 14,
    badge: { label: "100% ATS Ready", tone: "ready" },
    pageLabel: "1-page",
    editedLabel: "Edited 2h ago",
    editedAt: 4,
    editedTone: "ready",
    statusLabel: "Perfect 1-page fit",
    preview: {
      name: "Daniel Carter",
      contact:
        "d.carter@mit.edu • github.com/dcarter-infra • San Francisco, CA",
      experience: {
        label: "Experience",
        note: "Distributed Core",
        roles: [
          {
            title: "ScaleFlow Inc. — Principal Architect",
            dates: "2021 — Pres.",
            bullets: [
              "Built multi-region consensus protocol handling 48 availability zones.",
              "Slashed tail latency from 142ms to 11.4ms via zero-copy eBPF buffers.",
            ],
          },
          {
            title: "HashiCorp — Senior Systems Engineer",
            dates: "2018 — 2021",
            bullets: [
              "Optimized bin-packing scheduler lowering fleet spend by $2.4M/yr.",
            ],
          },
        ],
      },
      skills: {
        label: "Technical Inventory",
        prefix: "Stack:",
        line: "Rust, Go, C++, Linux eBPF, Kubernetes, ClickHouse",
      },
      footerLeft: "Page 1 of 1",
      footerRight: "98.4% density fit",
    },
  },
  {
    id: "lead-systems-fintech",
    title: "Lead Systems Engineer — Fintech",
    target: "Target: Stripe, Citadel & Apex Clearing",
    starred: false,
    revisions: 8,
    badge: { label: "100% ATS Ready", tone: "ready" },
    pageLabel: "1-page",
    editedLabel: "Edited yesterday",
    editedAt: 3,
    editedTone: "ready",
    statusLabel: "Ready to send",
    preview: {
      name: "Daniel Carter",
      contact: "d.carter@mit.edu • New York, NY",
      experience: {
        label: "Experience",
        note: "Execution Engines",
        roles: [
          {
            title: "Apex Clearing — Lead Engineer",
            dates: "2022 — 2024",
            bullets: [
              "Real-time margin calculation processing 450k orders/sec with C++.",
            ],
          },
          {
            title: "Stripe — Systems Specialist",
            dates: "2020 — 2022",
            bullets: [
              "ISO 20022 messaging handling $14B daily settlement volume.",
            ],
          },
        ],
      },
      footerLeft: "Page 1 of 1",
      footerRight: "99.1% density fit",
    },
  },
  {
    id: "academic-cs-researcher",
    title: "Academic CS Researcher (Ph.D.)",
    target: "Target: Research Labs & DeepTech",
    starred: false,
    revisions: 22,
    badge: { label: "BibTeX Academic", tone: "neutral" },
    pageLabel: "2-pages",
    editedLabel: "Edited 3d ago",
    editedAt: 2,
    editedTone: "neutral",
    statusLabel: "Academic CV format",
    preview: {
      name: "Daniel Carter",
      contact: "d.carter@mit.edu • Cambridge, MA",
      skills: {
        label: "Technical Inventory",
        prefix: "Focus:",
        line: "Consensus protocols, persistent memory, lock elision",
      },
      footerLeft: "Page 1 of 2",
      footerRight: "Research draft",
    },
  },
  {
    id: "founding-engineer",
    title: "Founding Engineer",
    target: "Target: Early-stage YC Startups",
    starred: false,
    badge: { label: "Draft in Progress", tone: "draft" },
    pageLabel: "1-page",
    editedLabel: "Edited 5d ago",
    editedAt: 1,
    editedTone: "draft",
    statusLabel: "Auto-saved draft",
    preview: {
      name: "Daniel Carter",
      contact: "d.carter@mit.edu • San Francisco, CA",
      footerLeft: "Page 1 of 1",
      footerRight: "Draft saved",
    },
  },
]

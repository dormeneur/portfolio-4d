import type { StaticImageData } from "next/image"
import vhelp from "@/assets/vhelp.png"
import queez from "@/assets/queez.png"
import junkwunk from "@/assets/junkwunk.jpg"
import artgallery from "@/assets/artgallery.jpg"
import jms from "@/assets/jms.jpg"
import jarvis from "@/assets/jarvis.png"
import deepfake from "@/assets/deepfake.jpg"

export type Project = {
  title: string
  tagline: string
  status: string
  detail?: string
  image?: StaticImageData
  /** backdrop behind the artwork; matches the logo's own background so its edges vanish */
  color?: string
  /** true for screenshots and scenes that should fill the frame; logos are shown whole */
  fill?: boolean
  github?: string
  live?: string
  dataset?: string
  tech: string[]
  tags: Tag[]
}

// filter chips on /projects — keep this list short
export const TAGS = ["mobile", "ai/ml", "backend", "blockchain", "research"] as const
export type Tag = (typeof TAGS)[number]

export const projects: Project[] = [
  {
    title: "jms",
    detail: "replaced a jewelry workshop's legacy system in 9 weeks, with me as the only engineer. inventory, sales, job cards, accounting, and a local ai assistant you can talk to.",
    color: "#060b14",
    fill: true,
    image: jms,
    tagline: "jewelry manufacturing erp + crm",
    status: "ongoing",
    tech: ["fastapi", "postgresql", "flutter", "docker"],
    tags: ["mobile", "backend"],
  },
  {
    title: "v help",
    detail: "timetables, attendance, exams and grades from the college portal, next to campus services. 1,280+ active users.",
    color: "#023059",
    tagline: "college services & student utility app",
    status: "ongoing",
    image: vhelp,
    live: "https://app.vhelpcc.com",
    tech: ["flutter", "firebase", "real-time db", "cloud functions"],
    tags: ["mobile", "backend"],
  },
  {
    title: "queez",
    detail: "live multiplayer quizzes over websockets, with ai-powered learning on top. built together with friends.",
    color: "#cc8222",
    tagline: "ai-powered learning & live quiz platform",
    status: "collaboration",
    image: queez,
    github: "https://github.com/dormeneur/Queez",
    tech: ["flutter", "websockets", "ai/ml", "firebase"],
    tags: ["mobile", "ai/ml"],
  },
  {
    title: "rooms.io",
    detail: "runs a live hotel: check-in and out, payments, staff attendance, and cctv head counts that flag a room when they don't match the booking.",
    tagline: "hotel booking & management app",
    status: "completed",
    github: "https://github.com/dormeneur/THE-HOTEL-APP",
    tech: ["flutter", "firebase"],
    tags: ["mobile"],
  },
  {
    title: "junkwunk",
    detail: "connects people selling scrap with the rag pickers who collect it. built in 24 hours, took 2nd place at hack-n-droid 2025.",
    color: "#1a1625",
    tagline: "rag picker & seller marketplace",
    status: "runner-up",
    image: junkwunk,
    github: "https://github.com/dormeneur/JUNKWUNK",
    tech: ["flutter", "aws", "firebase", "google auth"],
    tags: ["mobile", "backend"],
  },
  {
    title: "jarvis",
    detail: "answers from your own notes and cites the file, without anything reaching a cloud model. versioned sync for offline phones, and a desktop companion you can talk to.",
    color: "#101012",
    image: jarvis,
    tagline: "offline ai second brain, synced to your phone",
    status: "ongoing",
    github: "https://github.com/dormeneur/JARVIS",
    tech: ["ollama", "tailscale", "python"],
    tags: ["ai/ml"],
  },
  {
    title: "cyber gallery & nft",
    color: "#05070c",
    fill: true,
    tagline: "decentralized art gallery on ethereum",
    status: "completed",
    image: artgallery,
    github: "https://github.com/dormeneur/ART-GALLERY",
    live: "https://art-gallery-iota-one.vercel.app/",
    tech: ["solidity", "node.js", "ipfs", "metamask"],
    tags: ["blockchain"],
  },
  {
    title: "deepfake detection",
    detail: "catches face swaps by how the person walks, at 94.95% roc-auc. the paper is accepted at ieee ism 2026.",
    dataset: "https://ieee-dataport.org/documents/deepfake-detection-using-gait-analysis",
    color: "#ffffff",
    fill: true,
    image: deepfake,
    tagline: "gait analysis & machine learning",
    status: "research",
    github: "https://github.com/dormeneur/DeepFake-Detection-Gait-Analysis",
    tech: ["python", "pytorch", "opencv", "cnn"],
    tags: ["ai/ml", "research"],
  },
  {
    title: "qkd × gnn",
    detail: "routing on a 50-node quantum network. about 0.80 auc-roc, where six baselines sat near 0.50.",
    tagline: "optimizing quantum key distribution with graph neural networks",
    status: "research",
    github: "https://github.com/dormeneur/QKD_Optimisation_GNN_fork",
    tech: ["python", "pytorch", "gnn", "quantum"],
    tags: ["ai/ml", "research"],
  },
]

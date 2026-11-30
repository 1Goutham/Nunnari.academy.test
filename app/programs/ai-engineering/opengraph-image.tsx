import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const alt = "AI Engineering: LLMs, APIs and Agents, a 12-week instructor-led course";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "AI Engineering · 12 weeks · Instructor-led", title: "LLMs, APIs and Agents.", line: "Build 11 projects and deploy your own AI agent. Live online, in Tamil and English." });
}

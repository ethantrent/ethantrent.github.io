import Image from "next/image";
import { publicPath } from "@/lib/publicPath";

const workArtifacts = {
  madisontek: {
    src: "/u2.png", width: 512, height: 512,
    alt: "U2 product logo",
    caption: "The billing and property-management product I worked on at MadisonTek.",
  },
  byui: {
    src: "/artifacts/byui-support-agent-ui.png", width: 1024, height: 506,
    alt: "BYU–I’s support assistant with question prompts and a live representative option",
    caption: "The institutional beta adapted from my campus support prototype.",
  },
} as const;

export function WorkArtifact({ chapter }: { chapter: string }) {
  const artifact = workArtifacts[chapter as keyof typeof workArtifacts];
  if (!artifact) return null;
  return (
    <figure className={`work-art work-art-${chapter}`}>
      <div><Image src={publicPath(artifact.src)} width={artifact.width} height={artifact.height} alt={artifact.alt} sizes="(min-width: 900px) 320px, 90vw" /></div>
      <figcaption>{artifact.caption}</figcaption>
    </figure>
  );
}

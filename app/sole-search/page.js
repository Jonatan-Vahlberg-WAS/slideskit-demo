"use client";

import { Presentation } from "@slideskit/core";
import { codeBlockRegistry } from "@slideskit/code";
import { videoBlockRegistry } from "@slideskit/video";
import "@slideskit/core/styles.css";
import "@slideskit/code/styles.css";
import "@slideskit/video/styles.css";

import soleSearchPresentation from "@/presentations/soleSearch";    

export default function SoleSearchPage() {
  return (
    <Presentation
      presentation={soleSearchPresentation}
      homeLink="/"
      blockRegistry={{ ...codeBlockRegistry, ...videoBlockRegistry }}
    />
  );
}
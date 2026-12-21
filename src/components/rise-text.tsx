import { Fragment } from "react";

/** Headline words rise out of a mask one after another. Wraps naturally, and stays plain text to a crawler. */
export function RiseText({ text, accent = [] }: { text: string; accent?: string[] }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-top">
        <span
          className={`inline-block animate-rise ${accent.includes(word.replace(/\W/g, "")) ? "text-cobalt-500" : ""}`}
          style={{ animationDelay: `${100 + index * 40}ms` }}
        >
          {word}
        </span>
      </span>
    </Fragment>
  ));
}

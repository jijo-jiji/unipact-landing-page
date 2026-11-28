import { Fragment, type CSSProperties } from "react";
import styles from "./split-words.module.css";

type Segment = { text: string; className?: string };

// A headline split into words on the server, each rising out of its own mask. It is plain
// HTML and CSS, so the headline paints at once without waiting for any script, which keeps
// the hero's largest-contentful-paint time unchanged. The text itself is intact for
// screen readers and search engines.
export default function SplitWords({ segments }: { segments: Segment[] }) {
  let index = 0;

  return (
    <>
      {segments.map(({ text, className }, s) => {
        const words = text.split(" ").filter(Boolean).map((word) => {
          const i = index++;
          return (
            <Fragment key={`${s}-${i}`}>
              <span className={styles.mask}>
                <span className={styles.word} style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          );
        });
        return className ? (
          <span key={s} className={className}>
            {words}
          </span>
        ) : (
          words
        );
      })}
    </>
  );
}

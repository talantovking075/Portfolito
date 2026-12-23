import { OneMark } from "./one-mark";

/** "T1lantov" set as text, with the brand's own numeral in place of the "1". */
export function Wordmark() {
  return (
    <span className="inline-flex items-end font-display text-[1.9rem] leading-[0.72] font-extrabold tracking-tight uppercase" aria-hidden="true">
      T
      <OneMark className="mx-[3px] h-[1.32em] w-[0.42em] translate-y-[0.22em]" />
      {/* Keeps the text itself reading "T1lantov" for search, copy and voice control. */}
      <span className="text-[0px]">1</span>
      lantov
    </span>
  );
}

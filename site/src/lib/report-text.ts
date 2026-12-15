/**
 * Display rules for report text (DECISIONS.md D70).
 *
 * The keyed values, the CSV archive and references.json keep ISO dates and plain
 * ASCII formulas, because they are data. What a reader sees follows the report's
 * house style instead: prose dates are written out ("July 16, 2026"), table cells
 * carry the compact form ("07/16/2026"), NO2 and CO2 print with subscripts, and
 * headings and table headers are in title case. `pipeline/report_lib/text.py`
 * applies the same rules to the captions and notes the generator writes, so a date
 * reads the same in a caption as in the sentence beside it.
 */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// A standalone ISO date, optionally followed by a time. Dates inside a filename or a
// path (2026-08-07_data_center..., freeze-2026/2026-08-07_...) are left alone.
const ISO = /(?<![\w/.-])(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}(?::\d{2})?))?(?![\w-])/g;
const ISO_MONTH = /^(\d{4})-(\d{2})$/;

function named(y: string, m: string, d: string): string {
  return `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}`;
}

/** One ISO date (or year-month) written out: "2026-07-16" to "July 16, 2026". */
export function namedDate(iso: string): string {
  const month = ISO_MONTH.exec(iso);
  if (month) return `${MONTHS[Number(month[2]) - 1]} ${month[1]}`;
  return proseText(iso);
}

/** Subscripts for the two formulas the report names. */
export function chem(text: string): string {
  return text.replace(/\bNO2\b/g, "NO₂").replace(/\bCO2\b/g, "CO₂").replace(/µg\/m3\b/g, "µg/m³");
}

/** Prose form: dates written out, formulas subscripted. */
export function proseText(text: string): string {
  return chem(
    text.replace(ISO, (_, y, m, d, time) =>
      time ? `${named(y, m, d)}, ${time}` : named(y, m, d)
    )
  );
}

/** Table-cell form: dates as MM/DD/YYYY, formulas subscripted. */
export function cellText(text: string): string {
  return chem(
    text.replace(ISO, (_, y, m, d, time) => (time ? `${m}/${d}/${y} ${time}` : `${m}/${d}/${y}`))
  );
}

/** The date part of an ISO date-time, written out. */
export function datePart(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) throw new Error(`"${iso}" does not start with an ISO date`);
  return named(m[1], m[2], m[3]);
}

/** The time part of an ISO date-time, with whatever zone label follows it. */
export function timePart(iso: string): string {
  const m = /^\d{4}-\d{2}-\d{2}[T ](.+)$/.exec(iso);
  if (!m) throw new Error(`"${iso}" carries no time`);
  return m[1];
}

// Words that stay lower case inside a title unless they open it or follow a colon.
const MINOR = new Set([
  "a", "an", "the", "and", "but", "or", "nor", "for", "of", "by", "in", "on", "at",
  "to", "from", "with", "as", "per", "via", "vs", "into", "than",
]);

function capitalSegment(segment: string): string {
  // Only an all-lower-case ASCII word is changed; "PM2.5", "DC-06", "eQTL", "µg/m³"
  // and "n" in "n/a" keep their own form.
  return /^[a-z][a-z'’]*$/.test(segment) ? segment[0].toUpperCase() + segment.slice(1) : segment;
}

/**
 * Title case: every word capitalized except minor words such as and, but, by, for and
 * of, which stay lower case inside the title. Hyphenated words capitalize each part.
 */
export function titleCase(text: string): string {
  let first = true;
  return text
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token) || token === "") return token;
      const match = /^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/.exec(token)!;
      const [, lead, core, trail] = match;
      let out = core;
      if (core && /^[a-z][a-z'’-]*$/.test(core)) {
        const isMinor = MINOR.has(core) && !first;
        out = isMinor ? core : core.split("-").map(capitalSegment).join("-");
      } else if (core) {
        out = core.split("-").map(capitalSegment).join("-");
      }
      first = /[:.?!]$/.test(trail) || (core === "" && first);
      return lead + out + trail;
    })
    .join("");
}

/** A heading as printed: title case and subscripted formulas. */
export function headingText(text: string): string {
  return chem(titleCase(text));
}

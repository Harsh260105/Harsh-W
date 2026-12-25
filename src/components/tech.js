/** Anchor for a project on the Projects page. */
export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Splits "A, B (planned: C, D)" into tags + a separate note.
export const parseTech = (s) => {
  const m = s.match(/^(.*?)\s*\((.*)\)\s*$/);
  const main = m ? m[1] : s;
  return { tags: main.split(",").map((t) => t.trim()).filter(Boolean), note: m ? m[2] : null };
};

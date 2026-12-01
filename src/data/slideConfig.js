// Content, titles and speaker notes live in the corresponding slide file.
const modules = import.meta.glob("../slides/Slide*.jsx", { eager: true });
export const slides = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, slide]) => ({ Component: slide.default, ...slide.meta }));
export const sections = [
  { label: "Introduction", full: "Introduction", start: 0 },
  {
    label: "Data preparation",
    full: "Data Exploration and Preparation",
    start: 2,
  },
  {
    label: "Exploratory analysis",
    full: "Exploratory Data Analysis",
    start: 5,
  },
  { label: "Machine learning", full: "Machine Learning", start: 13 },
  { label: "Model evaluation", full: "Model Evaluation", start: 18 },
  { label: "Conclusion", full: "Conclusion", start: 20 },
];
export const sectionFor = (index) =>
  sections.filter((s) => s.start <= index).at(-1);

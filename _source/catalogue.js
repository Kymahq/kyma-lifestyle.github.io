import { readFileSync, readdirSync } from "node:fs";
import { marked } from "marked";
import { parse } from "yaml";
const read = (path) => readFileSync(path, "utf8");
function collection(folder) {
  return readdirSync("_source/" + folder)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const source = read("_source/" + folder + "/" + file);
      const [, meta, body] =
        source.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]+)$/) || [];
      if (!meta) throw Error("Missing metadata in " + file);
      const data = parse(meta);
      for (const field of ["title", "description", "topic"])
        if (!data[field]) throw Error(file + " needs " + field);
      return {
        ...data,
        slug: file.slice(0, -3),
        url: "/" + folder + "/" + file.replace(".md", "") + "/",
        html: marked.parse(body),
      };
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
export const guides = collection("guides");
export const products = collection("products");
export const solutions = collection("solutions");

export const industries = collection("industries");
export const journeys = collection("journeys");
export function select(collection, slugs) {
  return slugs.map((slug) => {
    const item = collection.find((item) => item.slug === slug);
    if (!item) throw Error("Unknown catalogue entry " + slug);
    return item;
  });
}
export const productGroups = ["Acquisition", "Conversion", "Measurement"].map(
  (name) => ({
    name,
    items: products.filter((p) => p.topic === name),
  }),
);
export const journeyGroups = [
  "Lending",
  "Banking",
  "Insurance",
  "Investments",
].map((name) => ({
  name,
  items: journeys.filter((p) => p.topic === name),
}));
export const redirects = {
  "/products/interface/": "/products/ai-sales-agent/",
  "/products/market/": "/products/demand-explorer/",
  "/products/measure/": "/products/journey-analytics/",
  "/products/journey-builder/": "/products/journey-studio/",
  "/products/agent-interfaces/": "/products/agent-gateway/",
  "/solutions/personal-loans/": "/journeys/personal-loans/",
  "/solutions/credit-cards/": "/journeys/credit-cards/",
  "/solutions/health-insurance/": "/journeys/health-insurance/",
};

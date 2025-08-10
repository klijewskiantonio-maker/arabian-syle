// scripts/build-products.js
import fs from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "content", "products");
const outFile = path.join(process.cwd(), "app", "data", "products.json");

function readJSON(p) { return JSON.parse(fs.readFileSync(p, "utf8")); }

const files = fs.existsSync(contentDir) ? fs.readdirSync(contentDir).filter(f => f.endsWith(".json")) : [];
const products = files.map(f => {
  const item = readJSON(path.join(contentDir, f));
  return {
    id: item.id || Math.floor(Math.random()*1e6),
    name: item.name,
    sku: item.sku,
    price: item.price,
    currency: "EUR",
    stock: item.stock || 0,
    description: {
      pl: item.i18n?.pl?.description || item.description || "",
      en: item.i18n?.en?.description || "",
      de: item.i18n?.de?.description || "",
      es: item.i18n?.es?.description || "",
      ar: item.i18n?.ar?.description || ""
    },
    notes: item.notes || [],
    images: [item.image, ...(item.gallery || []).map(g => g.image)].filter(Boolean)
  };
});

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(products, null, 2));
console.log(`Wygenerowano ${products.length} produktów -> app/data/products.json`);

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const locales = ["pl","en","ar","de","es"];
  const paths = ["", "perfumy", "sklep", "o-nas", "kontakt", "vip"];
  const urls = [];
  for (const path of paths) {
    const alternates = {};
    for (const loc of locales) alternates[loc] = `${base}/${loc}/${path}`.replace(/\/$/, "/");
    urls.push({
      url: `${base}/pl/${path}`.replace(/\/$/, "/"),
      lastModified: new Date(),
      alternates: { languages: alternates },
      changeFrequency: "weekly",
      priority: 0.8
    });
  }
  return urls;
}

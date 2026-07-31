export default function sitemap() {
  const baseUrl = "https://ybsai.app.arkaryan.net";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}

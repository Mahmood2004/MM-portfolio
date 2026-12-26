// What search engines, and apps that preview links, read about the site. Used only at build time.
import { address, gitHub, linkedIn, name } from "./data/site.js";
import { routes } from "./routes.js";

/** A crop of the home page, in public/. */
const preview = {
  url: `${address}/link-preview.png`,
  width: "1200",
  height: "630",
  alt: `${name}, Full Stack Developer, beside a solid object made of letters`,
};

const isNotFound = (route) => route.path === "/404";
const urlOf = (route) => `${address}${route.path}`;

/** A page's <meta> and <link> tags, each as [tag, attributes]. */
export function tagsFor(route) {
  const { title, description } = route;
  const tags = [["meta", { name: "description", content: description }]];
  // The page for unknown addresses is not a page to find or to share.
  if (isNotFound(route)) return [...tags, ["meta", { name: "robots", content: "noindex" }]];

  const openGraph = {
    type: "website",
    site_name: name,
    title,
    description,
    url: urlOf(route),
    image: preview.url,
    "image:type": "image/png",
    "image:width": preview.width,
    "image:height": preview.height,
    "image:alt": preview.alt,
  };
  return [
    ...tags,
    ["link", { rel: "canonical", href: urlOf(route) }],
    ...Object.entries(openGraph).map(([key, content]) => [
      "meta",
      { property: `og:${key}`, content },
    ]),
    // Other apps fall back on the tags above for everything but the size of the picture.
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ];
}

/** Tells search engines that the home page is about a person, and what the site is called. */
export function structuredDataFor(route) {
  if (route.path !== "/") return null;
  const url = urlOf(route);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name, url },
      {
        "@type": "ProfilePage",
        url,
        mainEntity: {
          "@type": "Person",
          name,
          url,
          jobTitle: "Full Stack Developer",
          alumniOf: { "@type": "CollegeOrUniversity", name: "Beirut Arab University" },
          sameAs: [linkedIn, gitHub],
        },
      },
    ],
  };
}

export function sitemap() {
  const urls = routes.filter((route) => !isNotFound(route)).map(urlOf);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
}

export function robots() {
  return `User-agent: *
Allow: /

Sitemap: ${address}/sitemap.xml
`;
}

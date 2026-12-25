// Every page of the site. The build turns each entry into its own HTML file.
const pages = import.meta.glob("./pages/*.jsx");

const name = "Mahmood Mohamad";

export const routes = [
  {
    path: "/",
    page: "Home",
    title: `${name}, Full Stack Developer`,
    description:
      "I build web applications from the screen down to the database, and bring in AI where it has a real job to do.",
  },
  {
    path: "/work/atizan-ledger",
    page: "AtizanLedger",
    title: `Atizan Ledger, ${name}`,
    description:
      "A web and mobile platform supporting operational workflows and services for local vendors and producers.",
  },
  {
    path: "/work/nexpay",
    page: "NexPay",
    title: `NexPay, ${name}`,
    description:
      "A digital wallet for several currencies, with an AI assistant that answers questions about your own transactions.",
  },
  {
    path: "/work/digitalhub-lms",
    page: "DigitalHubLms",
    title: `DigitalHub LMS, ${name}`,
    description:
      "A learning platform for students, instructors and admins, with an AI assistant for course questions.",
  },
  {
    path: "/work/beyond-the-sky",
    page: "BeyondTheSky",
    title: `Beyond the Sky, ${name}`,
    description:
      "A space and astronomy site with a content dashboard, where admin access is granted permission by permission.",
  },
  {
    path: "/work/3d-wardrobe",
    page: "Wardrobe",
    title: `3D-wARdrobe, ${name}`,
    description: "A 3D virtual fitting room that lets shoppers preview clothing online.",
  },
  {
    path: "/404",
    page: "NotFound",
    title: `Page not found, ${name}`,
    description: "The address may have changed. The work is still where it was.",
  },
];

/** The route for an address, with or without a trailing slash. Unknown addresses get the 404 page. */
export function matchRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return routes.find((route) => route.path === path) ?? routes.at(-1);
}

export async function loadPage(route) {
  const module = await pages[`./pages/${route.page}.jsx`]();
  return module.default;
}

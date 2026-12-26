import beyondTheSkyLarge from "../assets/images/beyond-the-sky-1600.webp";
import beyondTheSkySmall from "../assets/images/beyond-the-sky-800.webp";
import harvestToStall from "../assets/images/harvest-to-stall.svg";
import lmsLarge from "../assets/images/lms-dashboard-1600.webp";
import lmsSmall from "../assets/images/lms-dashboard-800.webp";
import nexPayLarge from "../assets/images/nexpay-dashboard-1600.webp";
import nexPaySmall from "../assets/images/nexpay-dashboard-800.webp";
import wardrobeLarge from "../assets/images/wardrobe-974.webp";
import wardrobeSmall from "../assets/images/wardrobe-640.webp";

export const atizanLedger = {
  name: "Atizan Ledger",
  path: "/work/atizan-ledger",
  summary:
    "A web and mobile platform supporting operational workflows and services for local vendors and producers.",
  part: "I worked on the frontend and parts of the backend.",
  image: { src: harvestToStall, style: { objectPosition: "center" } },
};

export const nexPay = {
  name: "NexPay",
  path: "/work/nexpay",
  summary:
    "A digital wallet for several currencies, with an AI assistant that answers questions about your own transactions.",
  part: "I worked mainly on the frontend. Not finished.",
  code: "https://github.com/Mahmood2004/NexPay-Frontend",
  image: { src: nexPayLarge, srcSet: `${nexPaySmall} 800w, ${nexPayLarge} 1600w` },
};

export const digitalHubLms = {
  name: "DigitalHub LMS",
  path: "/work/digitalhub-lms",
  summary:
    "A learning platform for students, instructors and admins, with an AI assistant for course questions.",
  part: "I worked on the frontend. Not finished.",
  code: "https://github.com/Mahmood2004/LMS-Frontend",
  image: { src: lmsLarge, srcSet: `${lmsSmall} 800w, ${lmsLarge} 1600w` },
};

export const beyondTheSky = {
  name: "Beyond the Sky",
  path: "/work/beyond-the-sky",
  summary:
    "A space and astronomy site with a content dashboard, where admin access is granted permission by permission.",
  part: "I built all of its layers.",
  code: "https://github.com/Mahmood2004/beyond-the-sky",
  image: {
    src: beyondTheSkyLarge,
    srcSet: `${beyondTheSkySmall} 800w, ${beyondTheSkyLarge} 1600w`,
  },
};

export const wardrobe = {
  name: "3D-wARdrobe",
  path: "/work/3d-wardrobe",
  summary: "A 3D virtual fitting room that lets shoppers preview clothing online.",
  part: "I worked on the frontend, in a team, in 2024.",
  image: { src: wardrobeLarge, srcSet: `${wardrobeSmall} 640w, ${wardrobeLarge} 974w` },
};

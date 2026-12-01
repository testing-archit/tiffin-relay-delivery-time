// Public facts about the site, shared by metadata, robots, sitemap and the manifest.
// SITE_URL is read at build time; the default is the production address.
export const site = {
  url: process.env.SITE_URL ?? "https://tiffin.architgupta.tech",
  name: "Tiffin relay estimator",
  shortName: "Tiffin ETA",
  org: "Bhopal Dabba Relay Union",
  title: "Tiffin relay estimator · Bhopal Dabba Relay Union",
  description:
    "When will lunch reach the office desk? Delivery-time estimates for every tiffin relay batch in Bhopal, with a Hindi, Hinglish and English assistant.",
  background: "#DDE3E6",
};

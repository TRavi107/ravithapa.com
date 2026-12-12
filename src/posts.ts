import { getCollection } from "astro:content";
import { menu } from "./site";

// drafts only show in npm run dev
export async function getPosts() {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// no blog link until there is a post
export async function getMenu() {
  const posts = await getPosts();
  return menu.filter(({ href }) => href !== "/blog/" || posts.length > 0);
}

export const showDate = (date: Date) =>
  date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

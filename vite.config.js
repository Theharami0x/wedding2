import { defineConfig, loadEnv } from "vite";
import { wedding, formatDate } from "./src/content.js";

const defaultOrigin =
  "https://sohan-esha-silk-curtain.sumit-lodhi-2219.chatgpt.site";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const page = new URL(env.VITE_SITE_URL || defaultOrigin).href;
  const image = new URL("photos/garden-invitation.jpg", page).href;
  const description = `Join ${wedding.first} and ${wedding.second} on ${formatDate(wedding.date)} at ${wedding.venue}, ${wedding.city}, to celebrate their wedding.`;
  const title = `${wedding.first} & ${wedding.second} | You Are Invited`;

  return {
    plugins: [
      {
        name: "wedding-sharing-preview",
        transformIndexHtml() {
          const fields = {
            "og:type": "website",
            "og:url": page,
            "og:title": title,
            "og:description": description,
            "og:image": image,
            "og:image:type": "image/jpeg",
            "og:image:width": "1200",
            "og:image:height": "630",
            "og:image:alt":
              "You Are Invited, in green lettering on an ivory card with gold borders.",
          };
          return [
            {
              tag: "meta",
              attrs: { name: "description", content: description },
            },
            ...Object.entries(fields).map(([property, content]) => ({
              tag: "meta",
              attrs: { property, content },
            })),
          ];
        },
      },
    ],
  };
});

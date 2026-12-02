import process from "node:process";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://stratos-thermal-web.vercel.app"
).replace(/\/$/, "");
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "7c4e9b2a1f8d4e60a3c5b9e2d1f7a408";

const PUBLISHED_URLS = [
  `${SITE_URL}/`,
  `${SITE_URL}/technology`,
  `${SITE_URL}/cutaway`,
  `${SITE_URL}/defense`,
  `${SITE_URL}/balloon-scope`,
  `${SITE_URL}/validation`,
  `${SITE_URL}/compare`,
  `${SITE_URL}/glossary`,
  `${SITE_URL}/contact`,
  `${SITE_URL}/llms.txt`,
  `${SITE_URL}/llms-full.txt`,
];

const isDryRun = process.argv.includes("--dry-run");
const host = new URL(SITE_URL).host;

const payload = {
  host,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList: PUBLISHED_URLS,
};

if (isDryRun) {
  console.log("IndexNow dry-run payload:");
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

console.log(
  `IndexNow submission status: ${response.status} ${response.statusText}`,
);
if (!response.ok) {
  const errorText = await response.text();
  console.error(errorText);
  process.exit(1);
}

import { crawl, clearRobotsCache, resetRateLimits } from "@sdk-e/crawler";

console.log("--- Respecting robots.txt ---");
const blocked = await crawl({
  url: "https://example.com/disallowed",
  respectRobots: true,
});
console.log("Blocked:", blocked.robotsBlocked);

clearRobotsCache();
resetRateLimits();

console.log("--- Ignoring robots.txt ---");
const allowed = await crawl({
  url: "https://example.com/disallowed",
  respectRobots: false,
});
console.log("Fetched:", !allowed.robotsBlocked);

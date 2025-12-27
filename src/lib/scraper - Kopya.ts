import puppeteer from "puppeteer";
import { Match } from "@/types";

const MACKOLIK_URL = "https://arsiv.mackolik.com/Iddaa-Programi";

// Simple in-memory cache
let matchesCache: Match[] = [];
let lastScrapeTime = 0;
const CACHE_DURATION = 1000 * 60 * 15; // 15 minutes

export async function scrapeDailyMatches(): Promise<Match[]> {
  // Return cached data if valid
  if (matchesCache.length > 0 && Date.now() - lastScrapeTime < CACHE_DURATION) {
    console.log("Returning cached matches");
    return matchesCache;
  }

  console.log("Starting new scrape...");
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-crash-reporter",
        "--disable-breakpad", // <-- Bunu ekleyin (Eski crash reporter)
        "--noerrdialogs",
        "--disable-infobars",
        "--disable-dev-shm-usage",
        "--no-zygote",
        "--single-process",
      ],
      executablePath:
        "/var/www/bet.mozkan.com.tr/.puppeteer_cache/linux-142.0.7444.175/chrome-linux64/chrome",
    });

    const page = await browser.newPage();
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    );

    // Optimize loading
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      if (["image", "stylesheet", "font"].includes(req.resourceType())) {
        req.abort();
      } else {
        req.continue();
      }
    });

    await page.goto(MACKOLIK_URL, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    // Wait for the specific table class provided by user
    try {
      await page.waitForSelector(".iddaa-oyna-table", { timeout: 15000 });
    } catch (e) {
      console.log("Table selector timeout, trying to parse anyway...");
    }

    const matches = await page.evaluate(() => {
      const result: any[] = [];
      let currentLeague = "Genel"; // Default league name

      // Get all rows from the table
      const allRows = document.querySelectorAll(".iddaa-oyna-table tr");

      allRows.forEach((row) => {
        try {
          // Check if this is a league header row
          const leagueHeader = row.querySelector('td[colspan="24"]');
          if (leagueHeader) {
            // Extract league name (remove the image and get text)
            const leagueText = leagueHeader.textContent?.trim() || "";
            if (leagueText) {
              currentLeague = leagueText;
            }
            return; // Skip to next row
          }

          // Check if this is a match row (alt1 or alt2 class)
          if (
            !row.classList.contains("alt1") &&
            !row.classList.contains("alt2")
          ) {
            return; // Skip non-match rows
          }

          // Time is usually in the first cell
          const time =
            row.querySelector("td:first-child")?.textContent?.trim() || "";

          // Teams are in the cell containing multiple links
          const cells = row.querySelectorAll("td");
          let teamCell = null;

          // Find the cell with team names (contains links and usually a dash)
          for (let i = 0; i < cells.length; i++) {
            const links = cells[i].querySelectorAll("a");
            if (links.length >= 2) {
              teamCell = cells[i];
              break;
            }
          }

          let homeTeam = "";
          let awayTeam = "";

          if (teamCell) {
            const links = teamCell.querySelectorAll("a");
            if (links.length >= 2) {
              homeTeam = links[0]?.textContent?.trim() || "";
              // The last link is usually the away team
              awayTeam = links[links.length - 1]?.textContent?.trim() || "";
            }
          }

          // Odds using specific classes
          const ms1Element = row.querySelector(".iddaa-rate.MS1");
          const msXElement = row.querySelector(".iddaa-rate.MSX");
          const ms2Element = row.querySelector(".iddaa-rate.MS2");

          // Parse floats safely
          const parseOdd = (el: Element | null) => {
            if (!el || !el.textContent) return 0;
            return parseFloat(el.textContent.replace(",", ".") || "0") || 0;
          };

          const ms1 = parseOdd(ms1Element);
          const msX = parseOdd(msXElement);
          const ms2 = parseOdd(ms2Element);

          if (homeTeam && awayTeam && ms1 > 0) {
            const idString = `${homeTeam}-${awayTeam}-${time}`
              .replace(/[^a-z0-9]/gi, "")
              .toLowerCase();

            result.push({
              id: idString,
              homeTeam,
              awayTeam,
              time,
              league: currentLeague,
              odds: {
                home: ms1,
                draw: msX,
                away: ms2,
              },
            });
          }
        } catch (e) {
          // Skip row if parse error
        }
      });

      return result;
    });

    console.log(`Scraped ${matches.length} matches`);

    if (matches.length > 0) {
      matchesCache = matches;
      lastScrapeTime = Date.now();
    }

    return matches;
  } catch (error) {
    console.error("Scraping failed:", error);
    return matchesCache; // Return stale cache if scrape fails
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

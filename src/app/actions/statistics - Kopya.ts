"use server";

import puppeteer from "puppeteer";

export interface StatItem {
  league: string;
  flag: string;
  percentage: string;
  uid?: string;
  keyStats?: {
    label: string;
    value: string;
  }[];
}

export interface StatCategory {
  title: string;
  items: StatItem[];
  allStatsUrl: string;
}

export interface BettingStatistics {
  bttsLeagues: StatCategory;
  scoredBothHalves: StatCategory;
  offsideStats: StatCategory;
  over25Stats: StatCategory;
  cornerStats: StatCategory;
  cardStats: StatCategory;
  cleanSheetStats: StatCategory;
  firstHalfGoals: StatCategory;
}

export async function getBettingStatistics(): Promise<{
  stats?: BettingStatistics;
  error?: string;
}> {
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

    // Doğru URL - stats sayfası
    await page.goto("https://footystats.org/tr/stats", {
      waitUntil: "networkidle2",
      timeout: 60000,
    });

    // Wait for list-row elements
    await page.waitForSelector("li.list-row", { timeout: 15000 });

    // Wait for content to load
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const stats = await page.evaluate(() => {
      const result: any = {
        bttsLeagues: {
          title: "En İyi KG VAR Ligleri",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/btts-stats",
        },
        scoredBothHalves: {
          title: "Her İki Yarıda Gol Atılan Maç",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/scored-in-both-halves",
        },
        offsideStats: {
          title: "Takımlara Göre En Çok Ofsayt",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/offside-stats",
        },
        over25Stats: {
          title: "Takımlara Göre En Çok 2.5 Üst",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/over-under",
        },
        cornerStats: {
          title: "Ortalama En Yüksek Kornerler",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/corner-stats",
        },
        cardStats: {
          title: "En Çok Kart Çıkan Ligler",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/card-stats",
        },
        cleanSheetStats: {
          title: "En Çok Maçta Kalesini Gole Kapatan",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/clean-sheet-stats",
        },
        firstHalfGoals: {
          title: "İlk Yarı Gollerine Göre Takımlar",
          items: [],
          allStatsUrl: "https://footystats.org/tr/stats/1st-2nd-half-goals",
        },
      };

      // Flag mapping
      const flagMap: { [key: string]: string } = {
        "flag-gb-nir-12": "🇬🇧",
        "flag-united-nations-12": "⚽",
        "flag-is-12": "🇮🇸",
        "flag-md-12": "🇲🇩",
        "flag-cz-12": "🇨🇿",
        "flag-my-12": "🇲🇾",
        "flag-gb-wls-12": "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
        "flag-gb-eng-12": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        "flag-gi-12": "🇬🇮",
        "flag-mw-12": "🇲🇼",
        "flag-gb-sct-12": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
        "flag-nl-12": "🇳🇱",
        "flag-bo-12": "🇧🇴",
        "flag-cl-12": "🇨🇱",
        "flag-co-12": "🇨🇴",
        "flag-pt-12": "🇵🇹",
        "flag-uy-12": "🇺🇾",
        "flag-de-12": "🇩🇪",
        "flag-es-12": "🇪🇸",
        "flag-th-12": "🇹🇭",
        "flag-al-12": "🇦🇱",
        "flag-gr-12": "🇬🇷",
        "flag-ge-12": "🇬🇪",
        "flag-bf-12": "🇧🇫",
        "flag-mx-12": "🇲🇽",
        "flag-sl-12": "🇸🇱",
      };

      const parseCategory = (titleText: string, categoryKey: string) => {
        // Find all ul.ui-list elements
        const allLists = document.querySelectorAll("ul.ui-list");

        for (const list of allLists) {
          const listTitle = list.querySelector(".list-title");
          if (!listTitle) continue;

          const titleContent = listTitle.textContent?.trim() || "";
          if (!titleContent.includes(titleText)) continue;

          // Found the right list, now parse its items
          const listRows = list.querySelectorAll("li.list-row.ui-expand-link");

          listRows.forEach((row) => {
            try {
              const uid = row.getAttribute("data-uid") || "";

              // Get main div
              const mainDiv = row.querySelector(".main");
              const flagSpan = mainDiv?.querySelector(".flag");
              const flagClass =
                flagSpan?.className
                  .split(" ")
                  .find((c) => c.startsWith("flag-")) || "";
              const flag = flagMap[flagClass] || "🏳️";

              // Get league name
              let leagueName = "";
              if (mainDiv) {
                const clone = mainDiv.cloneNode(true) as HTMLElement;
                const flagInClone = clone.querySelector(".flag");
                if (flagInClone) flagInClone.remove();
                leagueName = clone.textContent?.trim() || "";
              }

              // Get percentage
              const bubbleDiv = row.querySelector(".small-bubble");
              const percentage = bubbleDiv?.textContent?.trim() || "";

              // Get key stats
              const keyStats: { label: string; value: string }[] = [];
              const nextSibling = row.nextElementSibling;
              if (
                nextSibling &&
                nextSibling.classList.contains("ui-expand-target")
              ) {
                const statsUl = nextSibling.querySelector("ul.stats");
                if (statsUl) {
                  const statItems = statsUl.querySelectorAll("li");
                  statItems.forEach((statItem) => {
                    const key =
                      statItem.querySelector(".key")?.textContent?.trim() || "";
                    const value =
                      statItem.querySelector(".value")?.textContent?.trim() ||
                      "";
                    if (key && value) {
                      keyStats.push({ label: key, value });
                    }
                  });
                }
              }

              if (leagueName && percentage) {
                (result as any)[categoryKey].items.push({
                  league: leagueName,
                  flag,
                  percentage,
                  uid,
                  keyStats: keyStats.length > 0 ? keyStats : undefined,
                });
              }
            } catch (e) {
              // Skip item on error
            }
          });

          break; // Found and parsed the category, exit loop
        }
      };

      // Parse all categories
      parseCategory("En İyi KG VAR Ligleri", "bttsLeagues");
      parseCategory("Her İki Yarıda Gol Atılan Maç", "scoredBothHalves");
      parseCategory("Takımlara Göre En Çok Ofsayt", "offsideStats");
      parseCategory("Takımlara Göre En Çok 2.5 Üst", "over25Stats");
      parseCategory("Ortalama En Yüksek Kornerler", "cornerStats");
      parseCategory("En Çok Kart Çıkan Ligler", "cardStats");
      parseCategory("En Çok Maçta Kalesini Gole Kapatan", "cleanSheetStats");
      parseCategory("İlk Yarı Gollerine Göre Takımlar", "firstHalfGoals");

      return result;
    });

    return { stats };
  } catch (error) {
    console.error("Statistics fetch error details:", error);
    return {
      error: `Failed to fetch statistics: ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

import { expect, test, type Page } from "@playwright/test";
import {
  getAllProjects,
  getArchiveProjects,
} from "../src/features/shared/lib/portfolio-data";
import { selfCheckTerminalInput } from "../src/features/portfolio/components/portfolio-page/components/terminal-input";

const LOCALES = [
  { locale: "es", tabs: ["trabajo", "trayectoria", "stack", "sobre-mi"], archive: "archivo", personal: ["pelis-favoritas", "juegos-favoritos", "hobbies"] },
  { locale: "en", tabs: ["work", "career", "stack", "about"], archive: "archive", personal: ["favorite-movies", "favorite-video-games", "hobbies"] },
];
const TAB_IDS = ["trabajo", "trayectoria", "stack", "sobre-mi"];
const ARCHIVED = getArchiveProjects().map((project) => project.slug);

const problems = new WeakMap<Page, string[]>();

test.beforeEach(({ page }) => {
  const found: string[] = [];
  problems.set(page, found);
  page.on("pageerror", (error) => found.push(error.message));
  page.on("console", (message) => {
    // Vercel Analytics is only served on Vercel.
    if (message.type() === "error" && !message.location().url.includes("/_vercel/")) {
      found.push(message.text());
    }
  });
});

test.afterEach(({ page }) => {
  expect(problems.get(page)).toEqual([]);
});

/** The target starts below the fixed header and inside the screen, or the page cannot scroll further. */
async function expectLanded(page: Page, id: string) {
  await expect
    .poll(() =>
      page.evaluate((targetId) => {
        const top = document.getElementById(targetId)!.getBoundingClientRect().top;
        const header = document.querySelector("header")!.getBoundingClientRect().bottom;
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (top < header - 1) return `hidden by the header: ${top} < ${header}`;
        if (top > header + 60 && !atBottom) return `too low: ${top}`;
        return top < window.innerHeight ? "landed" : "off screen";
      }, id)
    )
    .toBe("landed");
}

function headerNav(page: Page) {
  return page.locator("header nav:visible");
}

test("terminal parser self-check", () => {
  selfCheckTerminalInput();
});

for (const { locale, tabs, archive, personal } of LOCALES) {
  test.describe(locale, () => {
    test("only the current job is featured and the rest is archived", async ({ page }) => {
      await page.goto(`/${locale}`);
      const featured = page.locator("#trabajo article");
      await expect(featured).toHaveCount(1);
      await expect(featured).toHaveAttribute("id", "riu-hotels");

      const rows = page.locator("#archivo details");
      expect(await rows.evaluateAll((nodes) => nodes.map((node) => node.id))).toEqual(ARCHIVED);
      expect(ARCHIVED).toHaveLength(getAllProjects().length - 1);
      for (const slug of ARCHIVED) {
        const row = page.locator(`#${slug}`);
        await expect(row).not.toHaveAttribute("open");
        await row.locator("summary").click();
        await expect(row.locator("p").last()).toBeVisible();
        await expect(row.locator("li").first()).toBeVisible();
      }
    });

    test("every in-page link has a target", async ({ page }) => {
      await page.goto(`/${locale}`);
      const broken = await page.locator('a[href^="#"]').evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href")!.slice(1))
          .filter((id) => id !== "top" && !document.getElementById(id))
      );
      expect(broken).toEqual([]);
      const duplicated = await page.locator("[id]").evaluateAll((nodes) =>
        nodes.map((node) => node.id).filter((id, index, ids) => ids.indexOf(id) !== index)
      );
      expect(duplicated).toEqual([]);
    });

    test("header tabs jump to their section and highlight it", async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const [index, tab] of tabs.entries()) {
        const link = headerNav(page).getByRole("link", { name: `~/${tab}` });
        await link.click();
        await expect(page).toHaveURL(new RegExp(`#${TAB_IDS[index]}$`));
        await expectLanded(page, TAB_IDS[index]);
        await expect(link).toHaveAttribute("aria-current", "location");
        await expect(headerNav(page).locator("[aria-current]")).toHaveCount(1);
      }
    });

    test("console commands jump to their section", async ({ page }) => {
      const targets = [
        ...tabs.map((label, index) => ({ label, id: TAB_IDS[index], tab: label })),
        { label: archive, id: "archivo", tab: tabs[0] },
      ];
      await page.goto(`/${locale}`);
      const input = page.getByRole("textbox");
      for (const { label, id, tab } of targets) {
        await input.fill(`cd ${label}`);
        await input.press("Enter");
        await expectLanded(page, id);
        await expect(headerNav(page).locator("[aria-current]")).toHaveText(`~/${tab}`);
      }
      await expect(page.locator("main").getByRole("alert")).toHaveCount(0);

      await input.fill("cd nope");
      await input.press("Enter");
      await expect(page.locator("main").getByRole("alert")).toContainText("no such file");
    });

    test("console completes the archive with Tab", async ({ page }) => {
      await page.goto(`/${locale}`);
      const input = page.getByRole("textbox");
      await input.pressSequentially(`cd ${archive.slice(0, 2)}`);
      await input.press("Tab");
      await expect(input).toHaveValue(`cd ${archive}`);
    });

    test("ls lists every directory and its links work", async ({ page }) => {
      await page.goto(`/${locale}`);
      const input = page.getByRole("textbox");
      const listing = page.locator("[data-terminal-surface] [role=status]").last();
      const run = async (command: string) => {
        await input.fill(command);
        await input.press("Enter");
        await expect(input).toBeInViewport();
      };

      await run("ls");
      await expect(listing.locator("li")).toHaveText(
        [...tabs, archive, ...personal].map((name) => `${name}/`)
      );
      for (const name of [...tabs, archive, ...personal]) {
        await run(`ls -1 ${name}`);
        await expect(listing.locator("li").first()).toBeVisible();
      }
      await expect(page.locator("main").getByRole("alert")).toHaveCount(0);

      await run(`ls ${archive}/`);
      await expect(listing.locator("li")).toHaveText(ARCHIVED.map((slug) => `${slug}/`));
      await listing.getByRole("link", { name: "core-dao/" }).click();
      await expect(page.locator("#core-dao")).toHaveAttribute("open");
      await expectLanded(page, "core-dao");
    });

    test("suggestions wait for typing and then complete a personal list", async ({ page }) => {
      await page.goto(`/${locale}`);
      const input = page.getByRole("textbox");
      const promptLine = input.locator("xpath=../..");
      await expect(promptLine).not.toContainText("ls");
      await input.pressSequentially("ls");
      await expect(promptLine).toContainText(personal[1]);
      await input.press("Tab");
      await expect(input).toHaveValue(`ls ${personal[0]}`);
      await input.press("Enter");
      await expect(page.getByText("Cinema Paradiso")).toBeVisible();

      await input.fill(`cd ${personal[0]}`);
      await input.press("Enter");
      await expect(page.locator("main").getByRole("alert")).toContainText(`ls ${personal[0]}`);
    });

    test("console directories link to the current job and the archive", async ({ page }) => {
      await page.goto(`/${locale}`);
      const directories = page.locator("[data-terminal-surface] a");
      await expect(directories).toHaveCount(2);
      for (const id of ["riu-hotels", "archivo"]) {
        await page.locator(`[data-terminal-surface] a[href="#${id}"]`).click();
        await expectLanded(page, id);
      }
    });

    test("career links open the archived project", async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const slug of ARCHIVED) {
        await page.locator(`#trayectoria a[href="#${slug}"]`).click();
        await expect(page.locator(`#${slug}`)).toHaveAttribute("open");
        await expectLanded(page, slug);
      }
    });

    // Links shared before these projects moved to the archive.
    for (const slug of ["yclick", "up-app", "core-dao"]) {
      test(`old link #${slug} opens the archived project`, async ({ page }) => {
        await page.goto(`/${locale}#${slug}`);
        await expect(page.locator(`#${slug}`)).toHaveAttribute("open");
        await expectLanded(page, slug);
        await expect(headerNav(page).locator("[aria-current]")).toHaveText(`~/${tabs[0]}`);
      });
    }

    test("editing the hash opens the archived project", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.evaluate(() => {
        window.location.hash = "solivellas";
      });
      await expect(page.locator("#solivellas")).toHaveAttribute("open");
      await expectLanded(page, "solivellas");
    });

    test("page does not overflow sideways", async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.locator("#archivo details").evaluateAll((rows) =>
        rows.forEach((row) => row.setAttribute("open", ""))
      );
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBe(0);
    });
  });
}

test("language switch keeps the page working", async ({ page }) => {
  await page.goto("/es");
  await page.getByRole("button", { name: /Idioma/ }).click();
  await page.locator('header a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en$/);
  await page.locator('#trayectoria a[href="#yclick"]').click();
  await expect(page.locator("#yclick")).toHaveAttribute("open");
  await expectLanded(page, "yclick");
});

for (const viewport of [null, { width: 1280, height: 800 }, { width: 1920, height: 1080 }, { width: 2560, height: 1300 }]) {
  const name = viewport ? `${viewport.width}x${viewport.height}` : "the device screen";

  test(`scrolling highlights every tab in order on ${name}`, async ({ page, isMobile }) => {
    test.skip(isMobile && viewport !== null, "Desktop sizes");
    if (viewport) await page.setViewportSize(viewport);
    await page.goto("/es");
    // Runs inside the page: one round trip per step made this test take most of its timeout.
    const scrollThrough = (step: number) =>
      page.evaluate(async (delta) => {
        const seen: string[] = [];
        for (let last = -1; window.scrollY !== last; window.scrollBy(0, delta)) {
          last = window.scrollY;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          const current = [...document.querySelectorAll("header nav [aria-current]")].find(
            (link) => link.getClientRects().length > 0
          );
          const tab = current?.getAttribute("href")?.slice(1) ?? "none";
          if (seen.at(-1) !== tab) seen.push(tab);
        }
        return seen;
      }, step);

    expect(await scrollThrough(20)).toEqual(TAB_IDS);
    expect(await scrollThrough(-20)).toEqual([...TAB_IDS].reverse());

    for (const id of TAB_IDS) {
      const link = headerNav(page).locator(`a[href="#${id}"]`);
      await link.click();
      await expectLanded(page, id);
      await expect(link).toHaveAttribute("aria-current", "location");
    }
  });
}

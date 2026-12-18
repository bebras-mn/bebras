import fs from "node:fs";

import { expect, type Page, test } from "@playwright/test";

import {
  dayRange,
  minutesLeft,
  registrationStatus,
  splitMinutes,
} from "../src/lib/registration-status";

/*
 * Browser tests of the built site (out/), on a laptop and a phone screen.
 * The words come from the content files, so an edit at /admin does not break
 * them.
 */

const read = (file: string) =>
  JSON.parse(fs.readFileSync(`src/content/cms/${file}`, "utf8"));

const general = read("general.json");
const taskPage = read("task-page.json");
const registerPage = read("pages/register.json");
const registration = read("registration.json");

/** A content text as it shows on the page, its {placeholders} filled in. */
const shown = (template: string) =>
  new RegExp(
    template
      .split(/\{\w+\}/)
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join(".+"),
  );

/** Every page in the sitemap, as a path. */
const paths = [
  ...fs
    .readFileSync("out/sitemap.xml", "utf8")
    .matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g),
].map((match) => match[1] || "/");

/**
 * Next.js 16 builds on Windows write the prefetch files of nested pages into
 * folders (out/tasks/__next.tasks/__PAGE__.txt) where the browser asks for
 * out/tasks/__next.tasks.__PAGE__.txt: its export joins Windows paths with
 * "\" and only turns "/" into ".". Builds on Linux, as on GitHub and
 * Cloudflare, are right, so only a Windows build may miss these files.
 */
const windowsPrefetchBug = (url: string) =>
  process.platform === "win32" && /\/__next\.[^/]*\.txt(\?|$)/.test(url);

/** Script errors, console errors and failed requests while on a page. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`error: ${error.message}`));
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !windowsPrefetchBug(message.location().url)
    ) {
      problems.push(`console: ${message.text()}`);
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && !windowsPrefetchBug(response.url())) {
      problems.push(`${response.status()} ${response.url()}`);
    }
  });
  return problems;
}

/** Open a page and wait until its scripts have run and its links prefetched. */
async function open(page: Page, path: string) {
  const response = await page.goto(path);
  await page.waitForLoadState("networkidle");
  return response;
}

test.describe("every page", () => {
  for (const path of paths) {
    test(`${path} loads without errors`, async ({ page }) => {
      const problems = watch(page);
      const response = await open(page, path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      // Decorative pictures have alt="", never no alt at all.
      await expect(page.locator("img:not([alt])")).toHaveCount(0);
      expect(problems).toEqual([]);
    });
  }
});

test("no link or file inside the site is broken", async ({
  request,
  isMobile,
}) => {
  test.skip(isMobile, "the same pages as on a laptop");
  const links = new Set<string>();
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      links.add(href);
    }
  }
  for (const link of links) {
    expect.soft((await request.get(link)).status(), link).toBe(200);
  }
});

for (const path of ["/no-such-page", "/tasks/no-such-task"]) {
  test(`${path} shows the not-found page`, async ({ page }) => {
    const crashes: string[] = [];
    page.on("pageerror", (error) => crashes.push(error.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText(general.notFound.title);
    await page.waitForLoadState("networkidle");
    expect(crashes).toEqual([]);
  });
}

test.describe("main menu", () => {
  test("marks the page you are on", async ({ page, isMobile }) => {
    await open(page, "/contest/format");
    if (isMobile) await page.getByText(general.labels.menuButton).click();
    const menu = page.getByRole("navigation", {
      name: general.labels.mainMenu,
    });
    await expect(
      menu.getByRole("link", { name: general.menu.contest, exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      menu.getByRole("link", { name: general.menu.faq, exact: true }),
    ).not.toHaveAttribute("aria-current");
  });

  test("on a phone, opens, leads to a page and closes", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "the phone menu");
    await open(page, "/");
    const menu = page.locator("nav details");
    await page.getByText(general.labels.menuButton).click();
    await expect(menu).toHaveAttribute("open");
    await menu
      .getByRole("link", { name: general.menu.faq, exact: true })
      .click();
    await expect(page).toHaveURL(/\/faq$/);
    await expect(page.locator("h1")).toHaveText(read("pages/faq.json").title);
    await expect(menu).not.toHaveAttribute("open");
  });
});

test("the strip above the menu leaves room on a task page", async ({
  page,
}) => {
  await page.clock.setFixedTime(
    new Date(
      Date.UTC(
        registration.year,
        registration.month - 1,
        registration.opens,
        4,
      ),
    ),
  );
  const banner = page.getByRole("complementary");
  await open(page, "/tasks");
  await expect(banner).toBeVisible();
  await open(page, "/tasks/beaver-dam");
  await expect(banner).toHaveCount(0);
});

test("the home page names the six skills under the beaver", async ({
  page,
}) => {
  await open(page, "/");
  const names = read("pages/home.json").benefits.items.map(
    (skill: { name: string }) => skill.name,
  );
  const list = page
    .getByRole("heading", { name: read("pages/home.json").hero.skillsTitle })
    .locator("xpath=following-sibling::ul");
  await expect(list.getByRole("listitem")).toHaveText(names);
});

test("choosing a grade shows its tasks, time and instructions", async ({
  page,
}) => {
  await open(page, "/");
  const first = read("tasks/alien-residents.json").title;
  const chosen = read("tasks/beaver-dam.json").title;
  const panel = page.getByRole("tabpanel");
  await expect(page.getByRole("tab")).toHaveCount(6);

  // The youngest grade is open at first.
  await expect(panel.getByRole("link", { name: first })).toBeVisible();

  const grade = page.getByRole("tab", { name: "7–8 дугаар анги" });
  await grade.click();
  await expect(grade).toHaveAttribute("aria-selected", "true");
  await expect(panel).toHaveCount(1);
  await expect(panel).toContainText(
    `${read("contest.json").older.perLevel * 3} бодлого`,
  );
  await expect(panel.getByRole("link", { name: chosen })).toBeVisible();
  await expect(panel.getByRole("link", { name: first })).toHaveCount(0);

  // The arrow keys move between grades, as in any set of tabs.
  await grade.press("ArrowRight");
  await expect(panel).toContainText("9–10 дугаар анги");
  await panel
    .getByRole("link", { name: general.categoryCards.instructions })
    .click();
  await expect(page).toHaveURL(/\/contest\/instructions\/angi-9-10$/);
});

test("shared links have a picture", async ({ page }) => {
  await open(page, "/");
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const response = await page.request.get(new URL(image!).pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("a task checks the answer, then shows the solution", async ({ page }) => {
  const task = read("tasks/beaver-dam.json");
  const right: string = task.answer.key;
  const wrong: string = task.options.find(
    (option: { key: string }) => option.key !== right,
  ).key;
  const choose = (key: string) =>
    page
      .locator("label")
      .filter({ has: page.locator(`input[value="${key}"]`) })
      .click();

  await open(page, "/tasks/beaver-dam");
  const check = page.getByRole("button", { name: taskPage.choices.check });
  const verdict = page.getByRole("status");
  const solution = page.getByText(taskPage.answerTitle);
  await expect(solution).toHaveCount(0);

  await check.click();
  await expect(verdict).toHaveText(taskPage.choices.pickFirst);
  await expect(solution).toHaveCount(0);

  await choose(wrong);
  await check.click();
  await expect(verdict).toHaveText(taskPage.choices.wrong);
  await expect(solution).toBeVisible();

  await choose(right);
  await check.click();
  await expect(verdict).toHaveText(taskPage.choices.right);
});

test.describe("registration follows today's date in the browser", () => {
  const { year, month } = registration;
  const days = {
    open: registration.opens,
    closed: registration.closes + 1,
    contest: registration.contestFrom,
    after: registration.contestTo + 1,
  };

  for (const [name, day] of Object.entries(days)) {
    // Noon in Ulaanbaatar (UTC+8) on that day.
    const now = new Date(Date.UTC(year, month - 1, day, 4));
    const status = registrationStatus(registration, now);

    test(`${name}: the register page and the home button`, async ({
      page,
      isMobile,
    }) => {
      expect(status).toBe(name);
      await page.clock.setFixedTime(now);

      await open(page, "/register");
      await expect(page.locator("#status")).toHaveText(
        registerPage.status[status],
      );

      const banner = page.getByRole("complementary");
      await expect(banner.getByRole("link").first()).toHaveText(
        shown(general.banner[status]),
      );
      const counter = banner.getByRole("timer");
      if (status === "open") {
        const left = splitMinutes(minutesLeft(registration, now)!);
        await expect(counter).toContainText(
          `${left.days} ${general.banner.counter.days}`,
        );
      } else {
        await expect(counter).toHaveCount(0);
      }

      // From closing to the end of the contest the strip leads to the contest
      // site, except on phones on the contest days, where the bar has it.
      const contestSite = banner.getByRole("link", {
        name: general.buttons.contest,
        exact: true,
      });
      if (status === "closed" || (status === "contest" && !isMobile))
        await expect(contestSite).toHaveAttribute(
          "href",
          registration.contestLink,
        );
      else await expect(contestSite).toHaveCount(0);

      await open(page, "/");
      const main = page.getByRole("main");
      const [label, href] = {
        before: [general.buttons.register, "/register"],
        open: [general.buttons.register, registration.registrationLink],
        closed: [
          general.buttons.closed.replace(
            "{contestNumbers}",
            `${month}/${dayRange(registration.contestFrom, registration.contestTo)}`,
          ),
          registration.contestLink,
        ],
        contest: [general.buttons.contest, registration.contestLink],
        after: [general.buttons.after, "/contest/awards"],
      }[status];
      const button = main.getByRole("link", { name: label, exact: true });
      // On phones the bar below is the only register or contest button.
      if (isMobile && (status === "open" || status === "contest"))
        await expect(button).toHaveCount(0);
      else await expect(button).toHaveAttribute("href", href);

      // On phones the same button stays at the bottom of the screen.
      const bar = page.locator("footer ~ div").getByRole("link", {
        name: general.buttons[status === "contest" ? "contest" : "register"],
        exact: true,
      });
      if (isMobile && (status === "open" || status === "contest")) {
        await expect(bar).toBeInViewport({ ratio: 1 });
        await open(page, "/tasks/beaver-dam");
        await expect(bar).toHaveCount(0);
      } else {
        await expect(bar).not.toBeVisible();
      }
    });
  }
});

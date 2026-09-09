/* ============================================================================
 * QA Interview Mastery — Job-Description Reading Material
 * Target: Software QA Engineer @ Aerion Technologies Nepal (Kausaltar, Bhaktapur)
 * Appends one guide to window.QA_GUIDES.guides, consumed by app.js -> renderGuide().
 * Block types per section: { md } | { h } | { code } | { note, t:'tip|key|warn' }
 * ==========================================================================*/
(function () {
  "use strict";

  const guide = {
    id: "aerion",
    icon: "🎯",
    title: "Aerion QA Engineer — JD Reading Material",
    tagline: "Everything the Aerion Technologies Nepal job description asks for, decoded line by line: what each bullet really means, what to read, what to say, and a 2-week plan to the September 25 deadline.",
    sections: [

      /* ───────────────────────── 1. THE ROLE ───────────────────────── */
      { id: "role", h: "1 · Decode the role before you study", blocks: [
        { md: "Read the role purpose again, slowly: *“ensure the delivery of high-quality, reliable, defect-free software by designing, implementing and executing effective test strategies, identifying and reporting issues, and continuously improving testing processes.”*" },
        { md: "Three verbs carry the whole job: **design** (strategy, plans, cases), **execute** (functional, regression, integration, performance, automated), and **improve** (process, best practice, tooling). A candidate who only talks about execution reads as a mid-level tester. The 5-year bar means they expect you to own the first and third too." },
        { md: "| Signal in the JD | What it tells you |\n|---|---|\n| “5 years plus” + “test strategies” | They want ownership, not ticket-taking. Prepare stories where **you** decided *what* to test and *why*. |\n| Playwright named **first** among automation tools | Their stack is likely modern JS/TS web. Playwright is the safest deep prep. |\n| JIRA **and** TestRail | Formal test management exists — expect questions on traceability and test-run reporting. |\n| Functional, regression, integration **and performance** in one bullet | You are the whole QA function, not a specialist. |\n| “Participate in code reviews” | Unusual for QA — they expect you to read code. Do not skip the programming prep. |\n| CI/CD, SQL, JMeter, OWASP under *Preferred* | Nice-to-have, but they break ties. One solid story on each is enough. |\n| On-site, Kausaltar, Bhaktapur — **non-negotiable** | Do not raise remote/hybrid. Confirm you are fine with daily on-site early. |" },
        { note: "Deadline: 25 September 2026. Applications go to aerionhr@aerion.com.au — an Australian domain, so expect Australian business hours, AU English spelling in their docs, and possibly a video interview with an AU-based manager.", t: "key" },
      ]},

      /* ───────────────────────── 2. COVERAGE MAP ───────────────────────── */
      { id: "map", h: "2 · JD-to-study map (read this first, then follow the links)", blocks: [
        { md: "Every requirement in the posting, mapped to where it is covered in this app. Work top-down; the top rows are the ones they will actually open the interview with." },
        { md: "| JD requirement | Study here | Priority |\n|---|---|---|\n| Test plans, cases, scripts | §3 below + **QA Process** ch. 5 | 🔴 Must |\n| Testing methodologies, SDLC/STLC/Agile | §4, §9 + **QA Process** ch. 2–3, 7 | 🔴 Must |\n| Functional / regression / integration testing | §5 + **Testing Types** | 🔴 Must |\n| Defect reporting & tracking to resolution | §6 + **QA Process** ch. 6 | 🔴 Must |\n| JIRA / TestRail | §7 + **Tools & Tech** | 🔴 Must |\n| Playwright / Selenium / Cypress | §8 + **Playwright / Selenium / Cypress** deep dives | 🔴 Must |\n| Test data & environments | §10 | 🟠 Strong |\n| Performance testing, JMeter/LoadRunner | §11 + **Performance & Load** deep dive | 🟠 Strong |\n| CI/CD pipelines | §12 + **CI/CD** and **Jenkins** deep dives | 🟠 Strong |\n| Java / C# / Python for automation | §13 | 🟠 Strong |\n| HTML / CSS / JavaScript | §13 | 🟠 Strong |\n| Databases & SQL | §14 + **SQL for QA** deep dive | 🟠 Strong |\n| Security testing, OWASP, Burp Suite | §15 | 🟡 Bonus |\n| Code reviews & quality feedback | §16 | 🟡 Bonus, high signal |\n| Reporting to stakeholders, QA metrics | §17 + **QA Process** ch. 10 | 🟠 Strong |\n| Communication, collaboration, analysis | §18 behavioural bank | 🔴 Must |" },
        { note: "If you have ten hours total, spend them on rows 1–7. Those are where a 5-year candidate is expected to be flawless, and where being merely “fine” loses the offer.", t: "tip" },
      ]},

      /* ───────────────────────── 3. TEST DOCUMENTATION ───────────────────────── */
      { id: "docs", h: "3 · Test plans, test cases and test scripts", blocks: [
        { md: "The JD names all three, and they are **not** synonyms. Getting the distinction crisp in the first two minutes of an interview immediately places you above the average applicant." },
        { md: "- **Test plan** — the *strategy document*. Scope, approach, resources, schedule, risks, entry/exit criteria. One per project or release. Answers *what are we testing, why, by whom, and when do we stop?*\n- **Test case** — a *single verifiable check*: preconditions, steps, test data, expected result. Answers *does this behaviour work?*\n- **Test script** — the *executable* form: an automated script (Playwright/Selenium/Cypress) or a precise step-by-step manual script." },
        { h: "What a test plan actually contains (IEEE 829 skeleton)" },
        { md: "1. **Objective & scope** — features in scope, and explicitly *out* of scope.\n2. **Test approach** — levels (unit/integration/system/UAT), types (functional, regression, integration, performance), manual vs automated split.\n3. **Test deliverables** — cases, data, scripts, defect reports, summary report.\n4. **Environment & test data** — builds, browsers/devices, DB state, third-party stubs.\n5. **Entry criteria** — build deployed, smoke passing, cases reviewed.\n6. **Exit criteria** — e.g. 100% of critical cases executed, 95% pass, zero open Critical/High defects, all Mediums triaged.\n7. **Roles & responsibilities · schedule · estimation**.\n8. **Risks & mitigations** — the section that separates senior from junior. Name the risk, its impact, and your mitigation.\n9. **Suspension / resumption criteria** — when do you stop the cycle and hand the build back?" },
        { h: "Anatomy of a professional test case" },
        { md: "| Field | Example |\n|---|---|\n| ID | TC-LOGIN-014 |\n| Title | Login is blocked after 5 consecutive failed attempts |\n| Requirement / Story | AER-231 (traceability) |\n| Priority | High |\n| Preconditions | Active user exists; lockout policy enabled; attempt counter reset |\n| Test data | user=qa.locked@test.io, wrong password |\n| Steps | 1. Open /login 2. Enter valid email + wrong password 3. Repeat 5× |\n| Expected result | After the 5th attempt the account is locked, error “Account locked, try again in 15 minutes” is shown, and an audit row is written |\n| Actual / Status | — |" },
        { md: "Rules for cases that survive review: **one case, one objective**; steps a new joiner could follow without asking you; an expected result that is *observable and specific* (not “it works”); no dependency on the previous case having run; and a link back to the requirement so coverage is provable." },
        { h: "The Requirements Traceability Matrix (RTM)" },
        { md: "An RTM maps each requirement to the test cases that verify it, and onward to defects. It answers two questions leadership always asks: **“is everything covered?”** (forward trace) and **“why does this test exist?”** (backward trace). It is also how you prove impact analysis for a change request. In TestRail this is coverage-by-requirement; in JIRA it is issue links plus a filter." },
        { note: "Likely question: “Walk me through how you would test a feature from scratch.” Answer with the STLC spine — analyse requirements → plan → design cases + data → set up environment → execute → log & retest defects → report and close. Name entry/exit criteria unprompted.", t: "key" },
      ]},

      /* ───────────────────────── 4. TEST DESIGN TECHNIQUES ───────────────────────── */
      { id: "design", h: "4 · Test design techniques — how you decide what to test", blocks: [
        { md: "“Proficiency in creating test cases” means having a *systematic* method, not intuition. Exhaustive testing is impossible, so formal techniques give you maximum coverage from minimum cases — and give you a defensible answer when asked *“why only 12 tests?”*" },
        { md: "| Technique | Use it when | Example |\n|---|---|---|\n| **Equivalence Partitioning (EP)** | Inputs fall into classes that behave alike | Age field: <18 invalid, 18–65 valid, >65 invalid → 3 cases, not 100 |\n| **Boundary Value Analysis (BVA)** | Any range or limit — where bugs actually live | Test 17, 18, 19 and 64, 65, 66 |\n| **Decision Table** | Multiple conditions combine into different outcomes | Discount = f(member?, cart>5k?, coupon?) → all valid rules |\n| **State Transition** | The object has states and legal/illegal moves | Order: New → Paid → Shipped → Delivered; test illegal Paid → Delivered |\n| **Pairwise / orthogonal array** | Combinatorial explosion (browsers × roles × locales) | Cover all *pairs* instead of all combinations |\n| **Use-case / scenario** | End-to-end business flows | Checkout with saved card + coupon + address change |\n| **Error guessing / exploratory** | Experience-based, after formal coverage | Empty payloads, emoji in names, double-submit, back button |" },
        { h: "A worked example you can reuse in the interview" },
        { md: "*Field: “Transfer amount”, allowed 100–50,000 NPR, 2 decimal places.*" },
        { code: `EP     → invalid-low | valid | invalid-high | non-numeric | empty
BVA    → 99.99 | 100.00 | 100.01 ... 49,999.99 | 50,000.00 | 50,000.01
Format → 100.001 (3 dp), "1,000" (separator), "-500", "1e3", " 100 "
Data   → 0, null, max int, unicode digits, 50000.00 with insufficient balance
Flow   → double-click submit (idempotency), session expiry mid-transfer` },
        { md: "Then say the sentence that sells it: *“That is 5 partitions and 6 boundaries — about 15 cases instead of thousands, and the boundaries are where the defects historically are.”*" },
        { note: "Also be ready for **static testing**: reviews, walkthroughs and inspections of requirements find defects before code exists, and are the cheapest defects you will ever find. The JD asks you to “provide input on quality requirements” — that is static testing.", t: "tip" },
      ]},

      /* ───────────────────────── 5. TEST TYPES ───────────────────────── */
      { id: "types", h: "5 · The four testing types they name explicitly", blocks: [
        { md: "The JD calls out **functional, regression, integration and performance**. Have a one-line definition, a *when*, and a real story for each." },
        { h: "Functional testing" },
        { md: "Verifies each feature against its requirement — black-box, behaviour-focused. Includes smoke (build is testable at all), sanity (a narrow re-check after a fix), and UAT (business validates against real needs). Ask yourself: *does it do what the story says, and what does it do when the user misbehaves?*" },
        { h: "Regression testing" },
        { md: "Re-running existing tests after a change to prove nothing previously working broke. The senior discussion is not *what* it is but **how you keep it affordable**:" },
        { md: "- **Risk-based selection** — full regression on release candidates, impact-based subsets on every merge.\n- **Automate the stable core** — regression is the highest-ROI automation target because it repeats every cycle.\n- **Prune ruthlessly** — retire cases that have never failed and no longer map to live risk; a 2,000-case suite nobody trusts is worse than 400 that run in 10 minutes.\n- **Quarantine flaky tests** so a red build always means a real bug." },
        { note: "Ready-made quantified line: “I cut the regression pack from a 3-day manual pass to a 40-minute Playwright run in CI, which let the team release weekly instead of monthly.” Adapt it to your true numbers — but *have* numbers.", t: "key" },
        { h: "Integration testing" },
        { md: "Verifies the **interfaces between** modules or services — where contracts disagree, data is transformed wrongly, or errors are swallowed. Approaches: **big-bang** (all at once, hard to localise), **top-down** (uses *stubs* for lower modules), **bottom-up** (uses *drivers* for callers), **sandwich/hybrid**. In a microservice world it is mostly **API-level** testing plus **contract testing**, so know: request/response schema, status codes, auth headers, error handling, timeouts, retries, and idempotency." },
        { h: "Performance testing" },
        { md: "Covered fully in §11 — but the definitions must be instant: **load** (expected volume), **stress** (past the breaking point, to find it), **spike** (sudden surge), **endurance/soak** (sustained, finds memory leaks), **scalability** (does adding capacity help), **volume** (large data sets)." },
      ]},

      /* ───────────────────────── 6. DEFECTS ───────────────────────── */
      { id: "defects", h: "6 · Defects: reporting, tracking, and working with developers", blocks: [
        { md: "Two JD bullets are about defects: *“identify and document software defects and track them to resolution”* and *“work closely with developers to ensure timely and accurate defect resolution.”* The second is a **collaboration** question in disguise." },
        { h: "The defect life cycle" },
        { code: `New → Assigned → Open → Fixed → Retest → Closed
                  │                 │
                  ├→ Deferred       └→ Reopened (fix failed / regression)
                  ├→ Duplicate
                  ├→ Rejected / Not a bug
                  └→ Cannot reproduce` },
        { md: "Only **QA closes** a defect, and only after retest **plus** a regression check around the fix. “Reopened” rates and “cannot reproduce” rates are both quality signals about *your* bug reports, not just the developers." },
        { h: "What a bug report must contain" },
        { md: "1. **Title** — component + symptom + condition, readable in a triage list: *“Checkout: 500 error when applying an expired coupon to a cart over NPR 5,000.”*\n2. **Environment** — build/version, browser+version, OS, device, test account, timestamp.\n3. **Preconditions** and **exact steps to reproduce** — numbered, minimal, deterministic.\n4. **Expected vs actual result**.\n5. **Evidence** — screenshot, screen recording, console log, network HAR, server log excerpt, correlation/request ID.\n6. **Severity** and **Priority** (below), plus reproducibility rate (5/5, 2/10).\n7. **Links** — the story it breaks, related defects." },
        { h: "Severity vs Priority — the classic question" },
        { md: "| | Definition | Owner |\n|---|---|---|\n| **Severity** | Technical impact on the system | QA decides |\n| **Priority** | Business urgency to fix | PO/business decides (QA recommends) |" },
        { md: "Have all four quadrants ready: **High severity / low priority** — app crashes on a legacy browser used by 0.1% of users. **Low severity / high priority** — the company logo is misspelt on the landing page. **High/High** — payment fails for everyone. **Low/Low** — a tooltip typo on an admin screen." },
        { h: "When a developer says “not a bug”" },
        { md: "The answer they want is *evidence, not escalation*: reproduce it again on a clean environment, attach the exact request/response and the requirement line it violates, and reframe from “you are wrong” to “here is the user impact — if this is intended, let us update the requirement so the test matches.” Escalate only after that, and to the PO for a *decision*, not for blame. Mention triage meetings: a short daily/weekly triage with dev lead + PO keeps the queue honest and stops silent deferrals." },
        { note: "Metrics to name: defect density, defect leakage / escape rate, defect removal efficiency (DRE = internal / (internal + external) × 100), reopen rate, mean time to resolve, defect age. DRE and escape rate are the two that senior interviewers listen for.", t: "key" },
      ]},

      /* ───────────────────────── 7. TOOLS: JIRA / TESTRAIL ───────────────────────── */
      { id: "tools", h: "7 · JIRA and TestRail — the tooling they named", blocks: [
        { h: "JIRA" },
        { md: "Know it as a *workflow* tool, not a form. Be able to talk about: issue types (Epic → Story → Sub-task, Bug), custom workflows and transitions, **JQL** for your own dashboards, sprint vs backlog boards, links (`blocks`, `is caused by`, `relates to`), components/labels for routing, and release/fix versions for tracking what shipped." },
        { code: `-- JQL a QA engineer actually uses
project = AER AND issuetype = Bug AND status in (Open, Reopened)
  AND priority in (Highest, High) ORDER BY created ASC

project = AER AND fixVersion = "3.4.0" AND status != Done      -- release risk
project = AER AND issuetype = Bug AND created >= -14d
  AND "Found In" = Production                                   -- escaped defects` },
        { h: "TestRail" },
        { md: "TestRail is the **test management** layer JIRA lacks: a repository of test cases organised into suites/sections, **test runs** and **milestones** per release, results with status (Passed/Failed/Blocked/Retest/Untested), and **coverage and progress reports** for stakeholders. The integration story matters: a failed TestRail result **pushes a defect into JIRA** with the steps auto-attached, and the JIRA issue links back to the case — that is your traceability chain, and your automated runs can post results through the TestRail API." },
        { md: "| Concern | JIRA | TestRail |\n|---|---|---|\n| Stories, bugs, workflow | ✅ | ✖ |\n| Reusable test case repository | ✖ (bolt-ons like Xray/Zephyr) | ✅ |\n| Test runs per release, pass rate over time | ✖ | ✅ |\n| Requirement coverage report | partial | ✅ |" },
        { note: "Strong sentence: “Cases live in TestRail and defects live in JIRA, linked both ways — so I can answer ‘what is covered’, ‘what failed’ and ‘what is still open’ from one report, and the same run posts automation results via the API.”", t: "tip" },
      ]},

      /* ───────────────────────── 8. AUTOMATION ───────────────────────── */
      { id: "automation", h: "8 · Automation: Playwright, Selenium, Cypress", blocks: [
        { md: "Playwright is listed first — treat it as the primary. Read the **Playwright (Full)** deep dive in this app end-to-end; the notes here are the JD-specific framing." },
        { h: "What to automate (and what not to)" },
        { md: "Automate: regression-critical paths, smoke suites, data-driven checks, cross-browser matrices, API layers, anything repeated every release. Do **not** automate: one-off exploratory work, screens still changing weekly, usability/aesthetics, or tests whose maintenance cost exceeds the manual run cost. Say the ROI sentence: *“automation pays back when execution frequency × manual cost > build + maintenance cost.”*" },
        { h: "The pyramid, and why it matters to them" },
        { md: "Many unit tests (fast, cheap, precise) → fewer API/integration tests (the sweet spot for QA) → few UI/E2E tests (slow, brittle, but user-real). An inverted pyramid — everything through the UI — is the single most common cause of a slow, flaky, distrusted suite. If asked to “improve our automation”, that is your opening diagnosis." },
        { h: "Framework architecture you should be able to draw" },
        { md: "- **Page Object Model / screenplay** — locators and actions per page, tests read as business language.\n- **Fixtures** for setup/teardown and authenticated state.\n- **Test data layer** — factories/builders + API-seeded state, never hard-coded rows.\n- **Config per environment** — base URLs, credentials from env vars/secrets, never in git.\n- **Reporting** — HTML report, traces/videos on failure, results published to CI and TestRail.\n- **Parallelisation & isolation** — every test creates its own data and can run in any order." },
        { code: `// Playwright: POM + a stable, user-facing locator strategy
class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel("Email");
    this.password = page.getByLabel("Password");
    this.submit = page.getByRole("button", { name: "Sign in" });
    this.error = page.getByRole("alert");
  }
  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}

test("locks the account after 5 failed attempts", async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto("/login");
  for (let i = 0; i < 5; i++) await login.login("qa.locked@test.io", "wrong");
  await expect(login.error).toHaveText(/Account locked/);   // auto-waits
});` },
        { h: "Flakiness — the question behind the question" },
        { md: "Causes: hard-coded sleeps, race conditions with async rendering, shared/dirty test data, test interdependence, environment instability, animations, time zones. Fixes: **web-first auto-waiting assertions** instead of `sleep`, unique data per test via API seeding, full isolation, retry-with-trace to diagnose (not to hide), and **quarantine** flaky tests out of the blocking pipeline until fixed." },
        { md: "| | Playwright | Selenium | Cypress |\n|---|---|---|---|\n| Architecture | CDP/WebSocket, out-of-process | W3C WebDriver | Runs inside the browser |\n| Browsers | Chromium, Firefox, WebKit | All, huge grid ecosystem | Chromium family + Firefox |\n| Languages | JS/TS, Python, Java, .NET | Java, C#, Python, JS, Ruby | JS/TS only |\n| Waiting | Auto-wait built in | Explicit waits, you own it | Automatic retry |\n| Parallel | Built-in workers | Selenium Grid | Paid dashboard / CI sharding |\n| Best for | Modern web E2E, speed | Enterprise, legacy, language mix | Front-end dev-owned tests |" },
        { note: "If they ask “Selenium or Playwright?”, never answer with a favourite. Answer with criteria: existing team language and skills, browser coverage needed, legacy grid investment, CI budget, how much of the suite is UI vs API. Then give your recommendation.", t: "key" },
      ]},

      /* ───────────────────────── 9. SDLC / STLC / AGILE ───────────────────────── */
      { id: "process", h: "9 · SDLC, STLC and Agile — say the phases without hesitating", blocks: [
        { md: "**SDLC**: Requirements → Design → Development → Testing → Deployment → Maintenance. **STLC** (the testing life cycle inside it): Requirement Analysis → Test Planning → Test Case Design → Test Environment Setup → Test Execution → Test Cycle Closure. Each STLC phase has entry criteria, activities and deliverables — be able to name the deliverable of each." },
        { md: "Models worth one sentence each: **Waterfall** (sequential, testing last, expensive change), **V-model** (each development phase pairs with a test level — requirements↔UAT, design↔system, architecture↔integration, code↔unit), **Agile/Scrum** (iterative, testing continuous, quality is the team's), **DevOps** (continuous delivery with automated quality gates)." },
        { h: "QA in a Scrum team — what you do in each ceremony" },
        { md: "- **Backlog refinement** — challenge acceptance criteria, ask “how will we know this works?”, flag untestable stories *before* they are estimated.\n- **Sprint planning** — size the test effort, raise environment/data dependencies, agree the Definition of Done.\n- **Daily stand-up** — blockers, build status, defects needing decisions.\n- **During the sprint** — shift-left: write cases from acceptance criteria on day 1, pair with devs, test each story as it lands rather than in a mini-waterfall at the end.\n- **Review/demo** — demo the risk you covered, not just the feature.\n- **Retrospective** — this is where the JD's “contribute to the improvement of QA processes” actually happens. Bring one measured improvement per retro." },
        { md: "Know **Definition of Ready vs Definition of Done**, **Acceptance Criteria in Given/When/Then**, and the **agile testing quadrants** (Q1 unit/component, Q2 functional/story tests, Q3 exploratory/UAT, Q4 performance/security) — quadrants are an easy way to show you think about coverage beyond functional." },
        { note: "Common trap: “In Agile, who is responsible for quality?” The whole team. Your role is to build the capability and the safety net, ask the questions nobody else asks, and make risk visible — not to be the gate at the end.", t: "tip" },
      ]},

      /* ───────────────────────── 10. DATA & ENVIRONMENTS ───────────────────────── */
      { id: "data", h: "10 · Test data and test environments", blocks: [
        { md: "The JD asks you to *“create and maintain test data, test environments, and test documentation.”* Most candidates have nothing prepared here — which makes it a cheap way to stand out." },
        { h: "Test data strategy" },
        { md: "- **Sources** — synthetic generation (Faker), production subsets (**masked/anonymised**), API-seeded fixtures, SQL seed scripts.\n- **Independence** — each test creates and cleans up its own data; never depend on a row someone else made.\n- **Coverage** — valid, boundary, invalid, empty, maximum-size, unicode/Devanagari, and negative/edge financial values.\n- **Privacy** — real customer data must be masked before it leaves production. Under any privacy regime this is non-negotiable, and saying it unprompted signals maturity.\n- **Refresh** — a repeatable reset script so a dirty environment is a 5-minute fix, not a 2-day one." },
        { h: "Environments" },
        { md: "DEV → QA/TEST → STAGING (production-like: same versions, similar data volume, real integrations or good doubles) → PROD. Know why a bug found only in staging usually means a **configuration or data** difference, and be able to list the usual suspects: environment variables, feature flags, DB schema drift, third-party sandbox vs live, caching, timezone/locale, TLS/certs." },
        { md: "Mention **service virtualisation / mocks / stubs** (WireMock, MSW, Playwright route interception) for third parties you cannot hit freely — payment gateways, SMS, KYC providers — and **containerised or ephemeral per-PR environments** if you have used them (see the Kubernetes deep dive)." },
      ]},

      /* ───────────────────────── 11. PERFORMANCE ───────────────────────── */
      { id: "perf", h: "11 · Performance testing (JMeter / LoadRunner)", blocks: [
        { md: "Listed both as a core responsibility and a preferred qualification, so it will come up. Read the **Performance & Load** deep dive; this is the interview-shaped summary." },
        { md: "**Process:** identify the critical business transactions → define **NFRs** (e.g. *login p95 < 2s at 500 concurrent users, error rate < 1%*) → build the workload model from production traffic → prepare data and a production-like environment → baseline → run → monitor **both** client and server → analyse → tune → re-run and compare." },
        { md: "**Metrics:** response time (report **p90/p95/p99, never only the average** — averages hide the users who suffer), throughput (req/s, TPS), error rate, concurrent users, and the resource side: CPU, memory, GC pauses, DB connections, slow queries, queue depth." },
        { code: `JMeter mental model
Test Plan
└── Thread Group          (users, ramp-up, duration/loops)
    ├── HTTP Request      (the transaction under test)
    ├── Config Elements   (CSV Data Set, HTTP Header Manager, Cookie Manager)
    ├── Pre/Post Processors (JSON Extractor -> correlation of tokens/IDs)
    ├── Assertions        (response code, body, duration)
    ├── Timers            (think time - real users pause)
    └── Listeners         (results; run headless in CI, GUI only to build)` },
        { md: "Two details that prove hands-on experience: **run JMeter headless** (`jmeter -n -t plan.jmx -l results.jtl`) because the GUI distorts results, and **correlation** — extracting a dynamic token/session ID from one response and injecting it into the next, without which every replay fails. LoadRunner's equivalent trio is VuGen (record/script) → Controller (design and run the scenario) → Analysis (reports), with `web_reg_save_param` for correlation." },
        { note: "Bottleneck reasoning: high response time + low CPU → waiting on something (DB, downstream, locks, thread pool). High response time + pegged CPU → application or capacity. Rising memory with flat load over hours → a leak; that is what soak tests are for.", t: "key" },
      ]},

      /* ───────────────────────── 12. CI/CD ───────────────────────── */
      { id: "cicd", h: "12 · CI/CD pipelines (preferred qualification)", blocks: [
        { md: "**CI** = every commit is merged, built and tested automatically. **Continuous Delivery** = every green build is *releasable* with a manual approval. **Continuous Deployment** = it ships automatically. Do not blur the last two — the distinction is a standard filter question." },
        { md: "Where QA lives in the pipeline — a staged gate model that keeps feedback fast:" },
        { code: `commit ─► build + lint + unit (~2 min, blocks merge)
        ─► API / integration tests + contract tests (~5 min, blocks merge)
        ─► deploy to test env
        ─► E2E smoke, parallel & cross-browser (~10 min, blocks release)
        ─► nightly: full regression, performance baseline, security scan
        ─► deploy to staging ─► manual approval ─► production
        ─► post-deploy smoke + monitoring/alerts (and an automated rollback path)` },
        { md: "Be ready to talk about: **quality gates** and what should legitimately fail a build; keeping the blocking suite under ~10 minutes; **parallelisation and sharding**; running browsers in **Docker** for reproducibility; publishing artefacts (HTML report, traces, videos, screenshots) so a failure is diagnosable without re-running; secrets in the CI secret store rather than the repo; and the flaky-test **quarantine** policy that keeps red meaningful." },
        { md: "Name the tools you have actually touched — Jenkins (declarative `Jenkinsfile`, agents, stages, post-actions), GitHub Actions, GitLab CI, Azure DevOps. One deep example beats five name-drops." },
      ]},

      /* ───────────────────────── 13. PROGRAMMING & WEB ───────────────────────── */
      { id: "code", h: "13 · Programming and web technologies", blocks: [
        { md: "Preferred, but two JD bullets depend on it: automation and **participating in code reviews**. You need to *read* code confidently and *write* it adequately." },
        { h: "The coding level actually expected" },
        { md: "String and array manipulation, loops and conditionals, dictionaries/maps, file and JSON handling, HTTP calls, classes and basic OOP (for POM), exceptions, and reading a stack trace. Classic exercises: reverse a string, count word/character frequency, find duplicates, palindrome check, FizzBuzz, second-largest number, two-sum. Practise them in **your** language until they are muscle memory." },
        { code: `# Python - the kind of snippet a QA is asked to write live
from collections import Counter

def duplicates(items):
    return [item for item, n in Counter(items).items() if n > 1]

def is_palindrome(s):
    clean = "".join(ch.lower() for ch in s if ch.isalnum())
    return clean == clean[::-1]` },
        { h: "Web technologies — what QA actually uses" },
        { md: "- **HTML/DOM** — semantic elements, attributes, `id` vs `class` vs `data-*`, why `data-testid` is a stable hook and an auto-generated CSS class is not.\n- **CSS selectors & XPath** — the single most useful automation skill. Locator priority: user-facing role/label/text → `data-testid` → stable CSS → XPath last, and *never* an absolute XPath.\n- **JavaScript** — async/await and promises (why UI tests race), events, `fetch`/XHR, `localStorage`/cookies for session state.\n- **DevTools** — Elements to inspect and copy selectors, Console for errors, **Network** for status codes, payloads, headers and timing, Application for storage, Lighthouse for a fast performance/accessibility read." },
        { code: `/* Locator quality, worst to best */
/html/body/div[3]/div[2]/form/button        // absolute XPath - breaks on any layout change
.btn.btn-primary.css-1x7hj2                 // generated class - breaks on restyle
//button[contains(text(),'Sign in')]        // text XPath - breaks on i18n
[data-testid="login-submit"]                // stable contract with the developer
getByRole('button', { name: 'Sign in' })    // user-facing + accessible - best` },
        { note: "That last point is also your code-review contribution: asking developers to add `data-testid` hooks and proper ARIA roles makes the product both more testable and more accessible. It is a perfect answer to “how do you collaborate with developers on quality?”", t: "tip" },
      ]},

      /* ───────────────────────── 14. SQL ───────────────────────── */
      { id: "sql", h: "14 · Databases and SQL", blocks: [
        { md: "Full treatment lives in the **SQL for QA** deep dive. For this JD, be fluent in: `SELECT / WHERE / ORDER BY / LIMIT`, the four JOINs, `GROUP BY` + `HAVING`, aggregates, subqueries and CTEs, and `IS NULL` semantics. Know why `WHERE` cannot see an aggregate (it runs before `GROUP BY` — that is what `HAVING` is for)." },
        { md: "The QA-specific patterns worth memorising:" },
        { code: `-- 1. Duplicates (uniqueness defects)
SELECT email, COUNT(*) FROM customers GROUP BY email HAVING COUNT(*) > 1;

-- 2. Orphans / broken referential integrity (anti-join)
SELECT o.id FROM orders o
LEFT JOIN customers c ON c.id = o.customer_id
WHERE c.id IS NULL;

-- 3. Reconcile a UI total against the source of truth
SELECT SUM(amount) FROM orders
WHERE status = 'PAID' AND created_at >= '2026-09-01';

-- 4. Second highest value (the perennial interview question)
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);` },
        { md: "Also useful: **UI-to-DB verification** (the screen says 142 — prove it), checking that an action wrote the audit/history row it should have, verifying soft-delete flags rather than physical deletes, and ACID in one line each so a transaction question does not surprise you." },
        { note: "When the UI and your query disagree, suspect in this order: different filter logic, JOIN fan-out inflating a SUM, timezone boundary on the date range, then rounding. Saying that sequence out loud is a senior signal.", t: "key" },
      ]},

      /* ───────────────────────── 15. SECURITY ───────────────────────── */
      { id: "security", h: "15 · Security testing basics (OWASP, Burp Suite)", blocks: [
        { md: "Preferred, not required — you need *literacy*, not penetration-testing depth. Aim to name the risks, explain how you would test two or three, and know where the line is between QA checks and a professional pentest." },
        { md: "**OWASP Top 10 themes:** broken access control · cryptographic failures · injection (SQL/NoSQL/command/XSS) · insecure design · security misconfiguration · vulnerable and outdated components · identification and authentication failures · software and data integrity failures · security logging and monitoring failures · server-side request forgery." },
        { md: "**Tests a QA engineer can and should run:**\n- **Broken access control** — log in as a low-privilege user, then call an admin endpoint or change an `id` in the URL/payload (IDOR). This is the number-one real-world finding and needs no tools.\n- **Authentication** — lockout after failed attempts, session timeout, session invalidated on logout and on password change, no token in the URL.\n- **Injection** — `' OR '1'='1`, and a stored `<script>alert(1)</script>` in every free-text field; verify output is *encoded* where it renders.\n- **Transport & config** — HTTPS enforced, security headers present, directory listing off, stack traces and version banners not exposed in error responses.\n- **Data exposure** — passwords hashed, no secrets in JS bundles or logs, PII not returned in an API response the UI does not need." },
        { md: "**Burp Suite** in one breath: an intercepting proxy between browser and server. Proxy to intercept and modify requests, Repeater to hand-craft and replay one request, Intruder for parameter fuzzing, Scanner (Pro) for automated checks. Its value to QA is seeing and tampering with what the *client* sends — which is exactly how broken access control is found." },
        { note: "Boundary sentence, useful and honest: “I build security checks into the functional suite — authz, session, injection and headers — and I flag anything deeper for a specialist pentest before release.”", t: "tip" },
      ]},

      /* ───────────────────────── 16. CODE REVIEWS ───────────────────────── */
      { id: "review", h: "16 · Participating in code reviews as QA", blocks: [
        { md: "*“Participate in code reviews and provide feedback on quality-related issues”* is in the JD and almost no candidate prepares for it. A crisp answer here is disproportionately memorable." },
        { md: "You are not reviewing algorithms or architecture — you are reviewing **testability and risk**:" },
        { md: "1. **Testability** — are there stable hooks (`data-testid`, roles/labels)? Can this be driven through an API instead of only the UI? Is the new behaviour observable at all?\n2. **Test coverage of the change** — does the PR add or update unit tests? Which of my existing tests does this invalidate?\n3. **Error handling** — what happens on a timeout, a 500, an empty list, a null field? Is the failure visible to the user and to logs?\n4. **Edge cases & boundaries** — the values I would have tested anyway; raising them in review is a defect prevented rather than found.\n5. **Logging & observability** — will I be able to diagnose this in test and in production? Is there a correlation ID?\n6. **Config & flags** — is anything hard-coded that differs per environment? Is the feature behind a flag, and is the flag-off path tested?\n7. **Backwards compatibility & data migration** — does this change an API contract or a schema other tests and clients depend on?\n8. **Security & privacy basics** — secrets, PII in logs, missing authorisation check on a new endpoint." },
        { note: "Frame it as prevention with a number if you have one: “Reviewing PRs for testability moved roughly a fifth of our defects from ‘found in QA’ to ‘never written’, and it cut the back-and-forth on locator changes to near zero.”", t: "key" },
      ]},

      /* ───────────────────────── 17. REPORTING ───────────────────────── */
      { id: "reporting", h: "17 · Reporting to stakeholders and QA metrics", blocks: [
        { md: "*“Monitor and analyze test results, and provide comprehensive reports to stakeholders.”* The skill being tested is **translating test data into a release decision**." },
        { h: "The test summary report" },
        { md: "Scope tested (and not tested) · execution summary (planned/executed/passed/failed/blocked) · defect summary by severity and status · open risks · environment and data caveats · exit criteria met or not · and a clear **recommendation**. Lead with the recommendation, not the table." },
        { md: "| Metric | What it tells you | Watch out for |\n|---|---|---|\n| Test execution & pass rate | Progress and stability | Meaningless without knowing *which* tests |\n| Requirement coverage | Are we testing what was asked | Coverage ≠ quality |\n| **Defect escape rate / leakage** | How much reached the customer | The metric leadership actually feels |\n| **DRE** | Effectiveness of the whole QA process | Needs honest post-release data |\n| Defect density per module | Where risk concentrates | Normalise by size |\n| Reopen rate | Fix quality and report quality | High → weak retest or vague reports |\n| Mean time to detect / resolve | Feedback-loop speed | — |\n| Automation pass rate & flakiness | Trust in the pipeline | A flaky suite is a *broken* suite |" },
        { md: "**Never** report test-case count as productivity, and never use defect counts to rank developers — say this out loud; interviewers are listening for whether metrics will be weaponised on their team." },
        { h: "Go / no-go, said like a senior" },
        { md: "*“All 214 critical-path cases executed, 2 failures both on a non-critical admin export. Zero open Critical or High defects; 6 Mediums triaged and accepted with a workaround documented. Performance p95 is 1.6s against a 2s target. My recommendation is go, with the export fix in the next patch and monitoring on the checkout error rate for 48 hours.”* — evidence, risk, recommendation, and a follow-up plan." },
      ]},

      /* ───────────────────────── 18. BEHAVIOURAL ───────────────────────── */
      { id: "behavioural", h: "18 · Behavioural questions mapped to this JD", blocks: [
        { md: "Use **STAR** — Situation, Task, Action, Result — and make the Result a number wherever you honestly can. Prepare six stories that you can re-cut to fit many questions." },
        { md: "| The JD bullet | The question they will ask | The story to prepare |\n|---|---|---|\n| Collaborate with cross-functional teams | “Tell me about working with a difficult developer or PM.” | A disagreement you resolved with evidence, ending in a shared process change |\n| Track defects to resolution | “Tell me about a critical defect you found late.” | Discovery, impact assessment, communication, containment, prevention |\n| Improve QA processes | “What have you changed about how a team tests?” | Regression time cut, flakiness reduced, triage introduced — with before/after |\n| Perform automated testing | “Tell me about a framework you built or rescued.” | Design decisions and trade-offs, not tool trivia |\n| Attention to detail | “Tell me about a bug only you would have caught.” | Boundary/data/timezone bug with real user impact |\n| Communication | “How do you report bad news to stakeholders?” | Risk framed in business terms, options offered, decision left to the owner |\n| Provide input on quality requirements | “Tell me about a requirement you pushed back on.” | An ambiguous story you made testable before it was built |\n| Stay up to date | “How do you keep current?” | Name real sources and one thing you adopted because of them |" },
        { md: "**Also prepare:** why you are leaving your current role (forward-looking, never bitter) · why Aerion and why on-site in Kausaltar · a time you were wrong · how you prioritise when the release date will not move · and how you would spend your **first 30/60/90 days** here — that last one is the answer that makes you sound already hired." },
        { md: "**Questions to ask them** (ask three, they reveal seniority):\n- What does the current test automation look like, and who maintains it?\n- What is the release cadence, and what is the biggest quality pain right now?\n- Is there an existing QA team, or would I be establishing the practice?\n- How are defects triaged and prioritised today?\n- What would a successful first six months look like in this role?" },
        { note: "Location is called non-negotiable. Address it proactively and briefly — “I am based in the valley and comfortable on-site in Kausaltar full time” — so it never becomes their doubt.", t: "warn" },
      ]},

      /* ───────────────────────── 19. MOCK QUESTIONS ───────────────────────── */
      { id: "questions", h: "19 · Fifty questions this JD is likely to generate", blocks: [
        { h: "Fundamentals" },
        { md: "1. QA vs QC vs testing. 2. Verification vs validation. 3. Severity vs priority, with an example of each mismatch. 4. Smoke vs sanity vs regression. 5. STLC phases and each deliverable. 6. Entry vs exit criteria. 7. What goes in a test plan. 8. What makes a good test case. 9. What is an RTM and why keep one. 10. When do you stop testing?" },
        { h: "Design & execution" },
        { md: "11. Design tests for a login page. 12. Design tests for a file upload. 13. Design tests for a payment/checkout flow. 14. EP and BVA on a given field. 15. When would you use a decision table? 16. How do you prioritise with two days and a two-week suite? 17. How do you test something with no requirements? 18. Positive vs negative testing. 19. Retesting vs regression testing. 20. How do you decide regression scope for a hotfix?" },
        { h: "Automation" },
        { md: "21. What do you automate and what do you not? 22. Explain the pyramid and why an inverted one hurts. 23. Describe your framework's structure. 24. Page Object Model — what problem does it solve? 25. Playwright vs Selenium vs Cypress, and how you would choose. 26. Implicit vs explicit vs fluent waits. 27. How do you handle flaky tests? 28. Locator strategy and why. 29. How do you handle test data in automation? 30. How do you report automation results to the team?" },
        { h: "Technical breadth" },
        { md: "31. Explain a JOIN, and write a duplicate-finder query. 32. Find records in table A missing from table B. 33. Status codes 200/201/400/401/403/404/409/422/500 and when each is correct. 34. How do you test a REST API without a UI? 35. What is an idempotent request and why does it matter? 36. What is CI/CD and where do your tests run in it? 37. How do you keep the pipeline under ten minutes? 38. Describe a JMeter test plan you built. 39. p95 vs average — why report percentiles? 40. OWASP risks you actively test for." },
        { h: "Process & seniority" },
        { md: "41. Your role in each Scrum ceremony. 42. How do you handle a developer who rejects your bug? 43. How do you push back on “just test everything”? 44. What QA metrics do you report, and which do you refuse to? 45. How do you onboard a new tester? 46. What do you look for in a code review? 47. How do you improve a suite you inherit that nobody trusts? 48. How do you test a feature that integrates a third-party API you cannot control? 49. What was your biggest escaped defect, and what changed afterwards? 50. What would you do in your first 30 days here?" },
        { note: "Practise saying answers **out loud** and timed to 60–90 seconds. Reading them is not the same skill as delivering them, and long rambling answers are the most common reason experienced candidates underperform.", t: "tip" },
      ]},

      /* ───────────────────────── 20. PLAN ───────────────────────── */
      { id: "plan", h: "20 · A 2-week plan to the 25 September deadline", blocks: [
        { md: "Apply **early** — do not wait for the deadline; on-site roles in the valley often interview on a rolling basis. Send the CV in the first days, then use the remaining time to prepare for the call." },
        { md: "| Days | Focus | Output |\n|---|---|---|\n| **1** | Tailor CV to the JD keywords; send to aerionhr@aerion.com.au with a short, specific cover note | Application sent |\n| **2–3** | §3 documentation, §4 design techniques, §5 test types | Write one real test plan + 15 cases for a feature you know |\n| **4–5** | §6 defects, §7 JIRA/TestRail, §17 reporting | Write 3 exemplary bug reports and one test summary report |\n| **6–8** | §8 automation + the Playwright deep dive | A small POM suite on a public demo site, running in CI |\n| **9** | §12 CI/CD, §14 SQL | A GitHub Actions workflow; 10 QA queries written from memory |\n| **10** | §11 performance, §15 security | One JMeter plan; run through an OWASP checklist on any app |\n| **11** | §9 Agile, §13 code/web, §16 code review | Notes you can speak from |\n| **12–13** | §18 behavioural — write six STAR stories, out loud, timed | Six stories with numbers in the Result |\n| **14** | §19 full run-through + this app's **Mock Interview**, twice | 85%+ and a calm delivery |" },
        { h: "CV tailoring — mirror their vocabulary" },
        { md: "Their ATS and their reader are both scanning for the JD's own words. Make sure your CV literally contains, where true: *test plans, test cases, test scripts, functional, regression, integration, performance testing, defect tracking, JIRA, TestRail, Playwright, Selenium, Cypress, automation framework, SDLC, STLC, Agile/Scrum, CI/CD, SQL, API testing, JMeter*. Lead each bullet with an outcome and a number, not a duty:" },
        { md: "- ✖ *“Responsible for testing the web application and writing test cases.”*\n- ✅ *“Designed and automated a 320-case Playwright regression suite in CI, cutting the release cycle from 3 days to 40 minutes and reducing escaped defects by 38%.”*" },
        { note: "Final checklist before you send: CV as PDF, named `Firstname-Lastname-QA-Engineer.pdf` · subject line naming the role · 4–6 line cover note saying why this role and one relevant, quantified achievement · location and availability stated · no typos (you are applying for a QA job — a typo here is the interview).", t: "key" },
      ]},
    ],
  };

  const store = (window.QA_GUIDES = window.QA_GUIDES || { guides: [] });
  store.guides.push(guide);
})();

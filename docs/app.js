"use strict";
const $ = (id) => document.getElementById(id);
const notes = {
  about: [
    "Michael Walker",
    '<p>I build data tools in Bellingham, Washington. My background in demand planning shapes the questions I ask as a data engineer. What changed? Can we trust the numbers? What decision depends on this feed?</p><p>I use Python and SQL to build pipelines and web apps. My community project, <a href="https://bellingham-monitor.com/">Bellingham Monitor</a>, brings local signals like river flow and border traffic together.</p>',
  ],
  contact: [
    "Get in touch",
    '<p>Message me on <a href="https://www.linkedin.com/in/msvwalker/">LinkedIn</a> or explore my projects on <a href="https://github.com/MSVWalker">GitHub</a>.</p>',
  ],
  forecast: [
    "Demand forecast",
    "<p>Move the slider to see how the projection changes as you plan further ahead. Hover over the line or tap it to inspect daily units.</p><p>I generated a repeatable demand series with a trend and weekly variation, then fit a least-squares line to the last 90 days. The dashed line starts at the fitted value on September 30.</p><p>The shaded scenario adds and subtracts twice the residual standard deviation, scaled by the square root of 1 + days ahead / 30. This illustrates uncertainty. It has no guaranteed coverage.</p>",
  ],
  jobs: [
    "Job explorer",
    "<p>Job boards can reuse identifiers. A posting numbered 100 on Workday may have nothing to do with posting 100 on Greenhouse.</p><p>My Python example uses the source and posting ID together. Seven fictional records become six openings because a revised title replaces the earlier version. The browser filters that dataset locally.</p><p>This is a small demonstration of my private job dashboard. It never connects to applicant accounts.</p>",
  ],
  pipeline: [
    "PipelinePanel",
    "<p>I built PipelinePanel to trace dependencies and timing across data pipelines. This interactive example uses a fictional schedule.</p><p>Sales and inventory can load in parallel. The plan starts when both are ready. A 15-minute delay to inventory uses up the slack. After that, each extra minute delays the plan and the report.</p>",
  ],
};
document.querySelectorAll("[data-note]").forEach(
  (button) =>
    (button.onclick = () => {
      const [title, body] = notes[button.dataset.note];
      $("noteTitle").textContent = title;
      $("note").innerHTML = body;
      document.querySelector("dialog").showModal();
    }),
);

// Daily sample demand and a rolling linear fit.
const values = Array.from({ length: 273 }, (_, i) =>
  Math.round(
    7300 +
      14 * i +
      265 * Math.sin(i / 33) +
      190 * Math.sin(i / 8) +
      105 * Math.cos(i / 4) +
      68 * Math.sin((i * 2 * Math.PI) / 7) +
      36 * Math.sin(i * 2.18) +
      135 * Math.cos(i / 2.7),
  ),
);
const last = values.length - 1;
const sample = values.slice(-90);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const mean = sum(sample) / 90;
const slope =
  sum(sample.map((v, i) => (i - 44.5) * (v - mean))) /
  sum(sample.map((_, i) => (i - 44.5) ** 2));
const fit = (i) => mean + slope * (i - last + 44.5);
const spread = Math.sqrt(
  sum(sample.map((v, i) => (v - mean - slope * (i - 44.5)) ** 2)) / 88,
);
const band = (i) => 2 * spread * Math.sqrt(1 + (i - last) / 30);
const fmt = (n) => Math.round(n).toLocaleString("en-US");
const start = Date.UTC(2026, 0, 1);
const date = (i, day) =>
  new Date(start + i * 86400000).toLocaleDateString("en-US", {
    month: "short",
    day: day ? "numeric" : undefined,
    timeZone: "UTC",
  });
let inspected = last;
function paintSlider(input) {
  const percent = (100 * (input.value - input.min)) / (input.max - input.min);
  input.style.setProperty("--progress", percent + "%");
}
function draw() {
  paintSlider($("weeks"));
  const W = $("plot").clientWidth,
    H = $("plot").clientHeight;
  if (!W) return;
  const compact = W < 560;
  const left = compact ? 44 : Math.round(W * 0.1),
    bottom = H - (compact ? 38 : 65);
  const weeks = Number($("weeks").value),
    end = last + weeks * 7;
  $("period").textContent = weeks + (weeks === 1 ? " week" : " weeks");
  const top = compact ? 66 : Math.round(H * 0.12);
  const max = Math.max(14000, Math.ceil((fit(end) + band(end)) / 1000) * 1000);
  const x = (i) => left + ((W - left - 10) * i) / end;
  const y = (v) => bottom - ((v - 6000) * (bottom - top)) / (max - 6000);
  const point = (i, v) => x(i).toFixed(2) + "," + y(v).toFixed(2);
  const future = Array.from({ length: end - last + 1 }, (_, i) => last + i);
  const area = future
    .map((i) => point(i, fit(i) + band(i)))
    .concat([...future].reverse().map((i) => point(i, fit(i) - band(i))));
  let svg =
    '<g fill="#563b69" font-size="' +
    (compact ? 10 : Math.min(W * 0.017, 18)) +
    '">';
  for (let v = 6000; v <= max; v += compact ? 2000 : 1000) {
    svg +=
      '<path stroke="#e1d7ee" d="M' +
      left +
      " " +
      y(v) +
      "H" +
      (W - 10) +
      '"/><text text-anchor="end" x="' +
      (left - 8) +
      '" y="' +
      (y(v) + 5) +
      '">' +
      fmt(v) +
      "</text>";
  }
  for (let m = 0; ; m += compact ? 3 : 1) {
    const i = (Date.UTC(2026, m, 1) - start) / 86400000;
    if (i > end - 6) break;
    svg +=
      '<text text-anchor="middle" x="' +
      x(i) +
      '" y="' +
      (bottom + 24) +
      '">' +
      date(i) +
      "</text>";
  }
  if (!compact)
    svg +=
      '<text text-anchor="middle" transform="translate(10 ' +
      (top + bottom) / 2 +
      ') rotate(-90)">Demand (units)</text>';
  const i = Math.min(inspected, end);
  const px = x(i),
    py = y(values[i] ?? fit(i));
  svg +=
    '</g><path stroke="#9888ad" fill="none" d="M' +
    left +
    " " +
    top +
    "V" +
    bottom +
    "H" +
    (W - 10) +
    '"/>' +
    '<polygon fill="#965bff" opacity=".19" points="' +
    area.join(" ") +
    '"/>' +
    '<polyline fill="none" stroke="#791fff" stroke-width="2.7" stroke-dasharray="8 6" points="' +
    future.map((j) => point(j, fit(j))).join(" ") +
    '"/>' +
    '<polyline fill="none" stroke="#310b39" stroke-linejoin="round" stroke-width="3" points="' +
    values.map((v, j) => point(j, v)).join(" ") +
    '"/>' +
    '<path stroke="#c8b4db" d="M' +
    px +
    " " +
    py +
    "V" +
    bottom +
    '"/><circle cx="' +
    px +
    '" cy="' +
    py +
    '" r="6" fill="#430b59" stroke="white"/>';
  $("chart").innerHTML = svg;
  const tip = $("tip");
  tip.innerHTML =
    "<b>" +
    date(i, true) +
    "</b>" +
    (i <= last
      ? '<i class="actual"></i>Actual · ' + fmt(values[i]) + "<br>"
      : "") +
    (i >= last
      ? "<i></i>Forecast · " +
        fmt(fit(i)) +
        '<br><i class="band"></i>Range · ' +
        fmt(fit(i) - band(i)) +
        " – " +
        fmt(fit(i) + band(i))
      : "");
  tip.style.left =
    Math.max(0, Math.min(W - tip.offsetWidth, px - tip.offsetWidth * 0.87)) +
    "px";
  tip.style.top = Math.max(0, py - tip.offsetHeight - 19) + "px";
  $("plot").onpointermove = (e) => {
    const j = Math.max(
      0,
      Math.min(
        end,
        Math.round(
          ((e.clientX - $("plot").getBoundingClientRect().left - left) * end) /
            (W - left - 10),
        ),
      ),
    );
    if (inspected !== j) {
      inspected = j;
      draw();
    }
  };
  $("plot").onpointerdown = $("plot").onpointermove;
}
$("plot").onpointerleave = (e) => {
  if (e.pointerType === "mouse") {
    inspected = last;
    draw();
  }
};
$("weeks").oninput = () => {
  inspected = last;
  draw();
};
new ResizeObserver(draw).observe($("plot"));
document.fonts.ready.then(draw);

function filterJobs() {
  const q = $("term").value.toLowerCase().trim();
  const results = postings.filter(
    (j) =>
      (j.role + " " + j.company).toLowerCase().includes(q) &&
      (!$("source").value || j.source === $("source").value) &&
      (!$("remote").checked || j.location === "Remote"),
  );
  $("openings").replaceChildren();
  for (const job of results) {
    const row = document.createElement("div");
    row.className = "row";
    for (const key of ["role", "company", "source", "location"]) {
      const cell = document.createElement(key === "role" ? "strong" : "span");
      cell.textContent = job[key];
      row.append(cell);
    }
    $("openings").append(row);
  }
  if (!results.length)
    $("openings").textContent = "No matches. Try clearing a filter.";
  $("count").textContent = results.length + " of " + postings.length + " jobs";
}
document.querySelector(".fields").oninput = filterJobs;
$("clear").onclick = () => {
  $("term").value = $("source").value = "";
  $("remote").checked = false;
  filterJobs();
};

function schedule() {
  paintSlider($("delay"));
  const d = Number($("delay").value),
    ready = Math.max(30, d + 15);
  const time = (t) =>
    String(6 + Math.floor(t / 60)).padStart(2, "0") +
    ":" +
    String(t % 60).padStart(2, "0");
  $("minutes").textContent = d + " min";
  $("stages").innerHTML = [
    ["Sales load", 0, 30],
    ["Inventory load", d, 15],
    ["Demand plan", ready, 20],
    ["Report", ready + 20, 10],
  ]
    .map(
      ([name, start, duration]) =>
        '<div class="stage"><b>' +
        name +
        '</b><div><span style="margin-left:' +
        start / 1.35 +
        "%;width:" +
        duration / 1.35 +
        '%"></span></div><time>' +
        time(start + duration) +
        "</time></div>",
    )
    .join("");
  $("impact").textContent =
    ready === 30
      ? "On time. Sales finishes at 06:30, leaving the report on schedule for 07:00."
      : "The report finishes " +
        (ready - 30) +
        " minutes late. The demand plan waits until " +
        time(ready) +
        " for inventory.";
}
$("delay").oninput = schedule;
function showProject() {
  if (
    location.hash === "#work" &&
    document.querySelector("aside [aria-current]")
  )
    return;
  const selected = ["jobs", "pipeline"].includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "forecast";
  for (const a of document.querySelectorAll("aside a")) {
    if (a.hash === "#" + selected) {
      a.setAttribute("aria-current", "page");
      document.querySelector("h2").textContent = a.textContent;
    } else a.removeAttribute("aria-current");
  }
  $("chartPane").hidden = selected !== "forecast";
  $("jobPane").hidden = selected !== "jobs";
  $("pipePane").hidden = selected !== "pipeline";
  if (selected === "jobs") filterJobs();
  if (selected === "pipeline") schedule();
  if (selected === "forecast") draw();
}
window.addEventListener("hashchange", showProject);
showProject();

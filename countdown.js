(function () {
  // 17 December 2026 is during Greenwich Mean Time, so midnight in London is 00:00 UTC.
  var GRAND_PRIZE_UTC = Date.parse("2026-12-17T00:00:00Z");
  var countdown = document.getElementById("countdown");
  var units = [
    ["days", "Days", 86400],
    ["hours", "Hours", 3600],
    ["minutes", "Mins", 60],
    ["seconds", "Secs", 1]
  ];
  var nodes = null;
  var lastAnnouncedMinute = null;
  var timerId = 0;

  function londonISO(ms) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/London",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date(ms));
  }

  function setBadge(card, text, state) {
    card.setAttribute("data-state", state);
    var badge = card.querySelector("[data-badge]");
    if (badge) badge.textContent = text;
  }

  function markDraws() {
    var today = londonISO(Date.now());
    var cards = document.querySelectorAll("[data-draw]");
    var nextDate = null;
    Array.prototype.forEach.call(cards, function (card) {
      var date = card.getAttribute("data-draw");
      if (date >= today && (nextDate === null || date < nextDate)) nextDate = date;
    });
    Array.prototype.forEach.call(cards, function (card) {
      var date = card.getAttribute("data-draw");
      if (date < today) setBadge(card, "Drawn", "drawn");
      else if (date === nextDate) setBadge(card, date === today ? "Today" : "Next draw", "next");
      else setBadge(card, "Upcoming", "upcoming");
    });
  }

  function buildTicks() {
    countdown.replaceChildren();
    var row = document.createElement("div");
    row.className = "ticks";
    row.setAttribute("aria-hidden", "true");
    nodes = {};
    units.forEach(function (unit) {
      var cell = document.createElement("div");
      cell.className = "tick";
      var strong = document.createElement("strong");
      strong.textContent = "0";
      var label = document.createElement("span");
      label.textContent = unit[1];
      cell.append(strong, label);
      row.append(cell);
      nodes[unit[0]] = strong;
    });
    countdown.append(row);
  }

  function finish(message, label) {
    window.clearInterval(timerId);
    countdown.replaceChildren();
    var line = document.createElement("p");
    line.className = "countdown-done";
    line.textContent = message;
    countdown.append(line);
    countdown.setAttribute("aria-label", label);
  }

  function render() {
    var diff = GRAND_PRIZE_UTC - Date.now();
    if (diff <= 0) {
      var today = londonISO(Date.now());
      if (today <= "2026-12-17") {
        finish("Draw day", "The grand prize draw is today, Thursday 17 December 2026");
      } else {
        finish("Drawn", "The grand prize draw on Thursday 17 December 2026 has taken place");
      }
      return;
    }

    var total = Math.floor(diff / 1000);
    var remaining = total;
    if (!nodes) buildTicks();
    units.forEach(function (unit) {
      var value = Math.floor(remaining / unit[2]);
      remaining -= value * unit[2];
      nodes[unit[0]].textContent = String(value);
    });

    var minuteKey = Math.floor(total / 60);
    if (minuteKey !== lastAnnouncedMinute) {
      lastAnnouncedMinute = minuteKey;
      var days = Math.floor(total / 86400);
      var hours = Math.floor((total % 86400) / 3600);
      var minutes = Math.floor((total % 3600) / 60);
      countdown.setAttribute(
        "aria-label",
        days +
          " days, " +
          hours +
          " hours and " +
          minutes +
          " minutes until the grand prize draw on Thursday 17 December 2026"
      );
    }
  }

  markDraws();
  if (!countdown) return;
  render();
  timerId = window.setInterval(render, 1000);
})();

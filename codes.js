(function () {
  var empty = document.getElementById("codes-empty");
  var list = document.getElementById("codes-list");
  if (!empty || !list) return;

  fetch("codes.json")
    .then(function (response) {
      if (!response.ok) throw new Error("codes");
      return response.json();
    })
    .then(function (data) {
      var source = data && Array.isArray(data.codes) ? data.codes : [];
      var shown = source.filter(function (item) {
        return item && typeof item.code === "string" && item.code.trim() !== "";
      });
      if (!shown.length) return;

      list.replaceChildren();
      shown.forEach(function (item) {
        var card = document.createElement("li");
        card.className = "code-card";

        var label = document.createElement("p");
        label.className = "code-label";
        label.textContent =
          typeof item.label === "string" && item.label.trim()
            ? item.label.trim()
            : "Discount";

        var code = document.createElement("p");
        code.className = "code-value";
        code.textContent = item.code.trim();

        card.append(label, code);

        if (typeof item.detail === "string" && item.detail.trim()) {
          var detail = document.createElement("p");
          detail.className = "code-detail";
          detail.textContent = item.detail.trim();
          card.append(detail);
        }

        list.append(card);
      });

      empty.hidden = true;
      list.hidden = false;
    })
    .catch(function () {
      empty.hidden = false;
      list.hidden = true;
    });
})();

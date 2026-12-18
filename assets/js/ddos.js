(function () {
  "use strict";

  // Rows are actual classes, columns are predictions. Source: 20250811_011607.
  var names = ["Benign", "DNS", "LDAP", "MSSQL", "NetBIOS", "NTP", "SNMP", "SSDP", "UDP", "SYN", "TFTP", "UDP-lag"];
  var counts = [
    [1189, 6, 1, 1, 36, 1, 2, 0, 0, 2, 4, 0],
    [13, 1189, 0, 0, 9, 0, 0, 0, 0, 2, 0, 0],
    [1, 28, 1166, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [5, 0, 2, 1185, 0, 6, 0, 0, 0, 1, 0, 0],
    [1, 400, 0, 0, 740, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1181, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1183, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1227, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1189, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1112, 65, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 94, 1104, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1252]
  ];
  var select = document.getElementById("traffic-class");
  var detail = document.getElementById("class-detail");
  var format = new Intl.NumberFormat("en-US");

  function render() {
    var index = select.selectedIndex;
    var row = counts[index];
    var total = row.reduce((sum, n) => sum + n, 0);
    var correct = row[index];
    detail.querySelector("strong").textContent = (correct * 100 / total).toFixed(1) + "% recall";
    detail.querySelector(".flow-head span").textContent = format.format(total) + " " + names[index] + " flows";
    var bars = detail.querySelectorAll(".flow-meter span");
    bars[0].style.flex = correct;
    bars[1].style.flex = total - correct;

    var list = detail.querySelector(".flow-counts");
    list.replaceChildren();
    function add(label, count) {
      var item = document.createElement("div");
      var name = document.createElement("span");
      var number = document.createElement("b");
      name.textContent = label;
      number.textContent = format.format(count);
      item.append(name, number);
      list.append(item);
    }
    add("Correctly labeled " + names[index], correct);
    row.map((n, i) => ({ n, i }))
      .filter(item => item.i !== index && item.n > 0)
      .sort((a, b) => b.n - a.n)
      .forEach(item => add("Predicted " + names[item.i], item.n));
  }

  names.forEach(name => select.add(new Option(name, name)));
  select.value = "NetBIOS";
  select.addEventListener("change", render);
  select.hidden = false;
  document.querySelector(".flow-controls label").hidden = false;
  render();
})();

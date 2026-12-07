// Ring order for datasets with dimensions.
// The page and node load this same file.

// Label of a ring for a module without a value for that dimension.
var RING_NOT_SET = "not set";

// Three significant digits, with a thousands separator.
var RING_NUMBER_FORMAT = new Intl.NumberFormat("en-US", { maximumSignificantDigits: 3 });

// Return true if the dataset has at least one dimension.
function hasRings(dataset) {
  return dataset != null && Array.isArray(dataset.dimensions) && dataset.dimensions.length > 0;
}

// Return the names of the list that are dimensions of the dataset,
// without repeated names.
function validRings(names, dataset) {
  var known = (dataset != null && Array.isArray(dataset.dimensions)) ? dataset.dimensions : [];
  var order = [];
  for (var name of names) {
    if (known.includes(name) && !order.includes(name)) {
      order.push(name);
    }
  }
  return order;
}

// Return the ring order of a comma-separated text.
// An empty result gives the ring order of the dataset.
function parseRingOrder(text, dataset) {
  var names = (typeof text === "string") ? text.split(",").map(function (s) { return s.trim(); }) : [];
  var order = validRings(names, dataset);
  if (order.length > 0) {
    return order;
  }
  return validRings((dataset != null && Array.isArray(dataset.ring_order)) ? dataset.ring_order : [], dataset);
}

// Return the value of each ring dimension of the module, or "not set".
function ringPath(module, ringOrder) {
  var dims = (module != null && module.dims != null) ? module.dims : {};
  return ringOrder.map(function (d) {
    var value = dims[d];
    return (value === undefined || value === null || value === "") ? RING_NOT_SET : String(value);
  });
}

// Return the value with three significant digits and the unit.
function formatValue(value, unit) {
  var text = RING_NUMBER_FORMAT.format(Number(value));
  return (unit) ? text + " " + unit : text;
}

// Return the share of the total in percent, with three significant digits.
// A total that is not positive gives an empty line.
function shareLine(value, total) {
  if (!(total > 0)) {
    return "";
  }
  return RING_NUMBER_FORMAT.format(100. * value / total) + "% of the total";
}

// Return the origin of the value of a group, or "" for a group without a source.
function sourceLine(group) {
  if (group == null || !group.source) {
    return "";
  }
  if (group.source === "estimated") {
    return "Source: estimated (replay fraction x measured CPU hours)";
  }
  if (group.source === "measured") {
    return "Source: measured (job records)";
  }
  return "Source: " + group.source;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { hasRings, parseRingOrder, ringPath, formatValue, shareLine, sourceLine, RING_NOT_SET };
}

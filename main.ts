const fs = require("fs");
const path = require("path");

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function flattenInto(obj, prefix, row, columns) {
  for (const key of Object.keys(obj)) {
    const name = prefix ? prefix + "." + key : key;
    const value = obj[key];
    if (isPlainObject(value)) {
      flattenInto(value, name, row, columns);
    } else {
      columns.add(name);
      row.set(name, value);
    }
  }
}

function cellText(value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return JSON.stringify(value);
  if (typeof value === "string") return value;
  return JSON.stringify(value);
}

function csvField(text) {
  if (text.indexOf(",") !== -1 || text.indexOf('"') !== -1 ||
      text.indexOf("\n") !== -1 || text.indexOf("\r") !== -1) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

function convert(text) {
  const data = JSON.parse(text);
  if (!Array.isArray(data) || data.length === 0) return "\n";
  const columns = new Set();
  const rows = [];
  for (const item of data) {
    const row = new Map();
    if (isPlainObject(item)) flattenInto(item, "", row, columns);
    rows.push(row);
  }
  const header = Array.from(columns).sort();
  const index = new Map();
  for (let i = 0; i < header.length; i++) index.set(header[i], i);
  const lines = [header.map(csvField).join(",")];
  for (const row of rows) {
    const fields = new Array(header.length).fill("");
    for (const entry of row) {
      fields[index.get(entry[0])] = csvField(cellText(entry[1]));
    }
    lines.push(fields.join(","));
  }
  return lines.join("\n") + "\n";
}

function main() {
  let inputs = [];
  try {
    inputs = fs.readdirSync("/input").filter((f) => f.endsWith(".in")).sort();
  } catch (e) {
    inputs = [];
  }
  if (inputs.length > 0) {
    fs.mkdirSync("/output", { recursive: true });
    for (const name of inputs) {
      const text = fs.readFileSync(path.join("/input", name), "utf8");
      fs.writeFileSync(path.join("/output", name.slice(0, -3) + ".out"), convert(text));
    }
  } else {
    process.stdout.write(convert(fs.readFileSync(0, "utf8")));
  }
}

main();

// Order matters: Edge, Opera and Samsung also say Chrome, and Chrome also says Safari.
const browsers: [RegExp, string][] = [
  [/Edg/, "Edge"], [/OPR\//, "Opera"], [/SamsungBrowser/, "Samsung Internet"], [/Firefox|FxiOS/, "Firefox"],
  [/Chrome|CriOS/, "Chrome"], [/Safari/, "Safari"],
];
const systems: [RegExp, string][] = [
  [/iPhone/, "iPhone"], [/iPad/, "iPad"], [/Android/, "Android"], [/Windows/, "Windows"], [/Mac OS X/, "Mac"], [/CrOS/, "ChromeOS"], [/Linux/, "Linux"],
];

export function describeDevice(userAgent = "") {
  const find = (list: [RegExp, string][]) => list.find(([pattern]) => pattern.test(userAgent))?.[1];
  const browser = find(browsers), system = find(systems);
  return {
    name: browser && system ? `${browser} on ${system}` : browser ?? system ?? "Unknown device",
    mobile: /iPhone|iPad|Android|Mobile/.test(userAgent),
  };
}

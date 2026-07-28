//#region node_modules/.nitro/vite/services/ssr/assets/format-B0r4opHy.js
var zar = (value) => new Intl.NumberFormat("en-ZA", {
	style: "currency",
	currency: "ZAR",
	maximumFractionDigits: 0
}).format(value);
var shortDate = (iso) => new Intl.DateTimeFormat("en-ZA", {
	day: "2-digit",
	month: "short",
	year: "numeric"
}).format(new Date(iso));
var daysSince = (iso) => Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
//#endregion
export { shortDate as n, zar as r, daysSince as t };

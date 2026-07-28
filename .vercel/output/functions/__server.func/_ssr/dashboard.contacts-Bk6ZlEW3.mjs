import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import "../_libs/firebase.mjs";
import { l as where, o as query, r as getDocs, u as collection } from "../_libs/@firebase/firestore+[...].mjs";
import { a as db, c as useAuth, i as contactConverter } from "./auth--ci1fvQE.mjs";
import { n as AvatarFallback, t as Avatar } from "./avatar-CiQwCJNR.mjs";
import { _ as Mail, d as Search, h as Phone } from "../_libs/lucide-react.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard.contacts-Bk6ZlEW3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function listContactsByAgent(agentId) {
	return (await getDocs(query(collection(db, "contacts").withConverter(contactConverter), where("agentId", "==", agentId)))).docs.map((doc) => doc.data());
}
var TYPES = [
	"all",
	"buyer",
	"tenant",
	"landlord",
	"seller"
];
function ContactsPage() {
	const { user } = useAuth();
	const [contacts, setContacts] = (0, import_react.useState)([]);
	const [type, setType] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (user) listContactsByAgent(user.uid).then(setContacts).catch(console.error);
	}, [user]);
	const rows = (0, import_react.useMemo)(() => contacts.filter((c) => {
		if (type !== "all" && c.type !== type) return false;
		if (query && !`${c.name} ${c.email} ${c.notes}`.toLowerCase().includes(query.toLowerCase())) return false;
		return true;
	}), [
		type,
		query,
		contacts
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold text-foreground",
					children: "Contacts"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [rows.length, " buyers, tenants, landlords and sellers"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search contacts",
							className: "w-56 pl-9"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
						value: type,
						onValueChange: setType,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, { children: TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: t,
							className: "capitalize",
							children: t
						}, t)) })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: rows.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "surface-card space-y-3 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								className: "h-10 w-10",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
									className: "bg-primary text-sm text-primary-foreground",
									children: c.name.split(" ").map((n) => n[0]).join("")
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-semibold text-foreground",
									children: c.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									className: "mt-0.5 capitalize",
									children: c.type
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5 text-gold" }),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: c.email
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5 text-gold" }),
									" ",
									c.phone
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-t border-border pt-3 text-sm text-foreground",
							children: c.notes
						})
					]
				}, c.id))
			}),
			rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-16 text-center text-sm text-muted-foreground",
				children: "No contacts match that search."
			})
		]
	});
}
//#endregion
export { ContactsPage as component };

import { c as db, i as contactConverter, n as useAuth } from "./auth--ci1fvQE.js";
import { t as Badge } from "./badge-D1Dupn2y.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { n as AvatarFallback, t as Avatar } from "./avatar-CiQwCJNR.js";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.js";
import { useEffect, useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Mail, Phone, Search } from "lucide-react";
//#region src/services/db/contacts.ts
async function listContactsByAgent(agentId) {
	return (await getDocs(query(collection(db, "contacts").withConverter(contactConverter), where("agentId", "==", agentId)))).docs.map((doc) => doc.data());
}
//#endregion
//#region src/routes/dashboard.contacts.tsx?tsr-split=component
var TYPES = [
	"all",
	"buyer",
	"tenant",
	"landlord",
	"seller"
];
function ContactsPage() {
	const { user } = useAuth();
	const [contacts, setContacts] = useState([]);
	const [type, setType] = useState("all");
	const [query, setQuery] = useState("");
	useEffect(() => {
		if (user) listContactsByAgent(user.uid).then(setContacts).catch(console.error);
	}, [user]);
	const rows = useMemo(() => contacts.filter((c) => {
		if (type !== "all" && c.type !== type) return false;
		if (query && !`${c.name} ${c.email} ${c.notes}`.toLowerCase().includes(query.toLowerCase())) return false;
		return true;
	}), [
		type,
		query,
		contacts
	]);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					className: "text-2xl font-bold text-foreground",
					children: "Contacts"
				}), /* @__PURE__ */ jsxs("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [rows.length, " buyers, tenants, landlords and sellers"]
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ jsx(Input, {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search contacts",
							className: "w-56 pl-9"
						})]
					}), /* @__PURE__ */ jsx(Tabs, {
						value: type,
						onValueChange: setType,
						children: /* @__PURE__ */ jsx(TabsList, { children: TYPES.map((t) => /* @__PURE__ */ jsx(TabsTrigger, {
							value: t,
							className: "capitalize",
							children: t
						}, t)) })
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
				children: rows.map((c) => /* @__PURE__ */ jsxs("article", {
					className: "surface-card space-y-3 p-5",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx(Avatar, {
								className: "h-10 w-10",
								children: /* @__PURE__ */ jsx(AvatarFallback, {
									className: "bg-primary text-sm text-primary-foreground",
									children: c.name.split(" ").map((n) => n[0]).join("")
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsx("p", {
									className: "truncate font-semibold text-foreground",
									children: c.name
								}), /* @__PURE__ */ jsx(Badge, {
									variant: "secondary",
									className: "mt-0.5 capitalize",
									children: c.type
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx(Mail, { className: "h-3.5 w-3.5 text-gold" }),
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "truncate",
										children: c.email
									})
								]
							}), /* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx(Phone, { className: "h-3.5 w-3.5 text-gold" }),
									" ",
									c.phone
								]
							})]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "border-t border-border pt-3 text-sm text-foreground",
							children: c.notes
						})
					]
				}, c.id))
			}),
			rows.length === 0 && /* @__PURE__ */ jsx("p", {
				className: "py-16 text-center text-sm text-muted-foreground",
				children: "No contacts match that search."
			})
		]
	});
}
//#endregion
export { ContactsPage as component };

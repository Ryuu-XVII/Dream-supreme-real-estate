import { n as useAuth } from "./auth--ci1fvQE.js";
import { t as cn } from "./utils-C_uf36nf.js";
import { t as Badge } from "./badge-D1Dupn2y.js";
import { t as Button } from "./button-PJVP9td7.js";
import { r as zar } from "./format-B0r4opHy.js";
import { i as listPropertiesByAgent } from "./properties-DZN4ZJfg.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.js";
import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { Bath, Bed, LayoutGrid, Plus, Rows3, Square } from "lucide-react";
//#region src/components/ui/table.tsx
var Table = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ jsx("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
//#endregion
//#region src/routes/dashboard.properties.tsx?tsr-split=component
var STATUSES = [
	"available",
	"under_offer",
	"rented",
	"sold",
	"off_market"
];
function PropertiesPage() {
	const { user } = useAuth();
	const [status, setStatus] = useState("all");
	const [view, setView] = useState("grid");
	const [properties, setProperties] = useState([]);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		const fetchProperties = async () => {
			if (!user) return;
			try {
				const props = await listPropertiesByAgent(user.uid);
				setProperties(props);
			} catch (error) {
				console.error("Error fetching properties:", error);
				toast.error("Failed to load properties from database");
			} finally {
				setLoading(false);
			}
		};
		fetchProperties();
	}, [user]);
	const rows = useMemo(() => properties.filter((p) => status === "all" || p.status === status), [status, properties]);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold text-foreground",
				children: "Property inventory"
			}), /* @__PURE__ */ jsxs("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: [rows.length, " properties on your books"]
			})] }), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ jsxs(Select, {
						value: status,
						onValueChange: setStatus,
						children: [/* @__PURE__ */ jsx(SelectTrigger, {
							className: "w-40",
							children: /* @__PURE__ */ jsx(SelectValue, {})
						}), /* @__PURE__ */ jsxs(SelectContent, { children: [/* @__PURE__ */ jsx(SelectItem, {
							value: "all",
							children: "All statuses"
						}), STATUSES.map((s) => /* @__PURE__ */ jsx(SelectItem, {
							value: s,
							children: s
						}, s))] })]
					}),
					/* @__PURE__ */ jsx(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Grid view",
						onClick: () => setView("grid"),
						children: /* @__PURE__ */ jsx(LayoutGrid, { className: `h-4 w-4 ${view === "grid" ? "text-gold" : ""}` })
					}),
					/* @__PURE__ */ jsx(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Table view",
						onClick: () => setView("table"),
						children: /* @__PURE__ */ jsx(Rows3, { className: `h-4 w-4 ${view === "table" ? "text-gold" : ""}` })
					}),
					/* @__PURE__ */ jsx(Button, {
						asChild: true,
						className: "bg-gold text-white hover:bg-gold-soft hover:text-gold",
						children: /* @__PURE__ */ jsxs(Link, {
							to: "/dashboard/properties/new",
							children: [/* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }), " Add Property"]
						})
					})
				]
			})]
		}), view === "grid" ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
			children: rows.map((p) => /* @__PURE__ */ jsxs("article", {
				className: "surface-card overflow-hidden",
				children: [/* @__PURE__ */ jsx("div", {
					className: "relative aspect-16/10 w-full overflow-hidden",
					children: /* @__PURE__ */ jsx("img", {
						src: p.media?.photoUrls?.[0] || "/placeholder.svg",
						alt: p.title,
						loading: "lazy",
						width: 1200,
						height: 800,
						className: "w-full object-cover"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-2 p-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-medium text-foreground",
								children: zar(p.listingPrice || p.rentAmount || 0)
							}), /* @__PURE__ */ jsx(Badge, {
								variant: "outline",
								className: "capitalize",
								children: p.listingType
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-4 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsx(Bed, { className: "h-4 w-4" }),
										" ",
										p.bedrooms
									]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsx(Bath, { className: "h-4 w-4" }),
										" ",
										p.bathrooms
									]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ jsx(Square, { className: "h-4 w-4" }),
										" ",
										p.sizeSqm,
										"m²"
									]
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground truncate",
							children: p.location?.streetAddress || p.address
						})
					]
				})]
			}, p.id))
		}) : /* @__PURE__ */ jsx("div", {
			className: "surface-card overflow-x-auto",
			children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, { children: "Address" }),
				/* @__PURE__ */ jsx(TableHead, { children: "Type" }),
				/* @__PURE__ */ jsx(TableHead, { children: "Status" }),
				/* @__PURE__ */ jsx(TableHead, { children: "Beds / Baths" }),
				/* @__PURE__ */ jsx(TableHead, { children: "Size" }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-right",
					children: "Price"
				})
			] }) }), /* @__PURE__ */ jsx(TableBody, { children: rows.map((p) => /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableCell, {
					className: "font-medium",
					children: p.location?.streetAddress || p.address
				}),
				/* @__PURE__ */ jsx(TableCell, { children: p.listingType }),
				/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
					variant: "secondary",
					children: p.status
				}) }),
				/* @__PURE__ */ jsxs(TableCell, { children: [
					p.bedrooms,
					" / ",
					p.bathrooms
				] }),
				/* @__PURE__ */ jsxs(TableCell, { children: [p.sizeSqm, " m²"] }),
				/* @__PURE__ */ jsx(TableCell, {
					className: "text-right font-semibold",
					children: zar(p.listingPrice || p.rentAmount || 0)
				})
			] }, p.id)) })] })
		})]
	});
}
//#endregion
export { PropertiesPage as component };

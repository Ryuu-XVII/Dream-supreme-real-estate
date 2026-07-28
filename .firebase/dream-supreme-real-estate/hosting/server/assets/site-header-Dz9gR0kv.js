import { t as ProfileMenu } from "./profile-menu-DpBrj9nJ.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Building2 } from "lucide-react";
//#region src/components/site-header.tsx
function SiteHeader() {
	return /* @__PURE__ */ jsx("header", {
		className: "sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary",
						children: /* @__PURE__ */ jsx(Building2, { className: "h-5 w-5 text-gold" })
					}), /* @__PURE__ */ jsxs("span", {
						className: "leading-tight",
						children: [/* @__PURE__ */ jsx("span", {
							className: "block text-sm font-extrabold tracking-tight text-foreground",
							children: "Dream Supreme"
						}), /* @__PURE__ */ jsx("span", {
							className: "block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
							children: "Properties"
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("nav", {
					className: "hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex",
					children: [
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							hash: "listings",
							className: "transition-colors hover:text-foreground",
							children: "Listings"
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							hash: "why-us",
							className: "transition-colors hover:text-foreground",
							children: "Why us"
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							hash: "contact",
							className: "transition-colors hover:text-foreground",
							children: "Contact"
						})
					]
				}),
				/* @__PURE__ */ jsx(ProfileMenu, {})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ jsxs("footer", {
		id: "contact",
		className: "mt-24 border-t border-border bg-primary text-primary-foreground",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "text-lg font-bold",
					children: "Dream Supreme Properties"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-2 max-w-xs text-sm text-primary-foreground/70",
					children: "Curated luxury sales and rentals across Gauteng, the Western Cape and the KZN North Coast."
				})] }),
				/* @__PURE__ */ jsxs("div", {
					className: "text-sm text-primary-foreground/80",
					children: [/* @__PURE__ */ jsx("p", {
						className: "font-semibold text-gold",
						children: "Offices"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2",
						children: "Sandton · Cape Town · Ballito"
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "text-sm text-primary-foreground/80",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-semibold text-gold",
							children: "Get in touch"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2",
							children: "hello@dreamsupreme.co.za"
						}),
						/* @__PURE__ */ jsx("p", { children: "+27 11 883 4400" })
					]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Dream Supreme Properties. All rights reserved."
			]
		})]
	});
}
//#endregion
export { SiteHeader as n, SiteFooter as t };

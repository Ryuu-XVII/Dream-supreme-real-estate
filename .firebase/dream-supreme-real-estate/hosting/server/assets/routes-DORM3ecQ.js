import { t as Badge } from "./badge-D1Dupn2y.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { t as Button } from "./button-PJVP9td7.js";
import { r as zar } from "./format-B0r4opHy.js";
import { r as listProperties } from "./properties-DZN4ZJfg.js";
import { t as Label } from "./label-DBD1bRRP.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.js";
import { n as SiteHeader, t as SiteFooter } from "./site-header-Dz9gR0kv.js";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Bath, BedDouble, Handshake, MapPin, Ruler, Search, ShieldCheck, TrendingUp } from "lucide-react";
//#region src/assets/hero.jpg
var hero_default = "/assets/hero-CTj-_jcY.jpg";
//#endregion
//#region src/components/property-card.tsx
function PropertyCard({ property }) {
	return /* @__PURE__ */ jsxs(Link, {
		to: "/properties/$id",
		params: { id: property.id },
		className: "group surface-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative aspect-4/3 overflow-hidden",
			children: [/* @__PURE__ */ jsx("img", {
				src: property.media?.thumbnailUrl || property.media?.photoUrls?.[0] || "/placeholder.jpg",
				alt: property.title,
				loading: "lazy",
				width: 1200,
				height: 800,
				className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
			}), /* @__PURE__ */ jsxs("div", {
				className: "absolute left-3 top-3 flex gap-2",
				children: [/* @__PURE__ */ jsx(Badge, {
					className: "bg-primary text-primary-foreground capitalize",
					children: property.listingType === "sale" ? "For Sale" : "To Let"
				}), property.status !== "available" && /* @__PURE__ */ jsx(Badge, {
					variant: "secondary",
					className: "capitalize",
					children: property.status.replace("_", " ")
				})]
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "space-y-3 p-5",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("p", {
					className: "text-lg font-bold text-foreground",
					children: [zar(property.listingPrice || property.rentAmount || 0), property.listingType === "rental" && /* @__PURE__ */ jsx("span", {
						className: "text-sm font-medium text-muted-foreground",
						children: " /month"
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-1 line-clamp-1 text-sm font-semibold text-foreground",
					children: property.title
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "mt-1 flex items-center gap-1 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ jsx(MapPin, { className: "h-3.5 w-3.5" }),
						property.location?.suburb || property.suburb,
						", ",
						property.location?.city || property.city
					]
				})
			] }), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ jsxs("span", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(BedDouble, { className: "h-4 w-4 text-gold" }),
							" ",
							property.bedrooms,
							" beds"
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Bath, { className: "h-4 w-4 text-gold" }),
							" ",
							property.bathrooms,
							" baths"
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Ruler, { className: "h-4 w-4 text-gold" }),
							" ",
							property.sizeSqm || property.erfSizeSqm || 0,
							" m²"
						]
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var ANY = "any";
function HomePage() {
	const [properties, setProperties] = useState([]);
	const [location, setLocation] = useState(ANY);
	const [type, setType] = useState(ANY);
	const [maxPrice, setMaxPrice] = useState(ANY);
	const [beds, setBeds] = useState(ANY);
	const [query, setQuery] = useState("");
	useEffect(() => {
		listProperties("available").then(setProperties).catch(console.error);
	}, []);
	const cities = useMemo(() => [...new Set(properties.map((p) => p.location?.city || p.city).filter((c) => Boolean(c)))], [properties]);
	const results = useMemo(() => properties.filter((p) => {
		const city = p.location?.city || p.city;
		const address = p.location?.streetAddress || p.address || "";
		const suburb = p.location?.suburb || p.suburb || "";
		if (location !== ANY && city !== location) return false;
		if (type !== ANY && p.listingType !== type) return false;
		if (beds !== ANY && p.bedrooms < Number(beds)) return false;
		const price = p.listingPrice || p.rentAmount || 0;
		if (maxPrice !== ANY && price > Number(maxPrice)) return false;
		if (query && !`${p.title} ${address} ${suburb}`.toLowerCase().includes(query.toLowerCase())) return false;
		return true;
	}), [
		location,
		type,
		beds,
		maxPrice,
		query,
		properties
	]);
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative isolate overflow-hidden",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: hero_default,
						alt: "Luxury villa at dusk with infinity pool",
						width: 1600,
						height: 1e3,
						className: "absolute inset-0 h-full w-full object-cover"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "absolute inset-0",
						style: { background: "var(--gradient-hero)" }
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft",
								children: "Sandton · Cape Town · Ballito"
							}),
							/* @__PURE__ */ jsxs("h1", {
								className: "mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-primary-foreground sm:text-6xl",
								children: [
									"Find Your ",
									/* @__PURE__ */ jsx("span", {
										className: "text-gradient-gold",
										children: "Supreme"
									}),
									" Living Space"
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-5 max-w-xl text-base text-primary-foreground/80",
								children: "Handpicked luxury homes and rentals, managed end-to-end by agents who close."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-card text-card-foreground rounded-xl shadow-lg border border-border grid gap-4 p-6 md:grid-cols-5 md:items-end",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs text-muted-foreground",
								children: "Location"
							}), /* @__PURE__ */ jsxs(Select, {
								value: location,
								onValueChange: setLocation,
								children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [/* @__PURE__ */ jsx(SelectItem, {
									value: ANY,
									children: "All locations"
								}), cities.map((c) => /* @__PURE__ */ jsx(SelectItem, {
									value: c,
									children: c
								}, c))] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs text-muted-foreground",
								children: "Property type"
							}), /* @__PURE__ */ jsxs(Select, {
								value: type,
								onValueChange: setType,
								children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
									/* @__PURE__ */ jsx(SelectItem, {
										value: ANY,
										children: "Sale & Rental"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "sale",
										children: "For Sale"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "rental",
										children: "Rental"
									})
								] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs text-muted-foreground",
								children: "Max price"
							}), /* @__PURE__ */ jsxs(Select, {
								value: maxPrice,
								onValueChange: setMaxPrice,
								children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
									/* @__PURE__ */ jsx(SelectItem, {
										value: ANY,
										children: "Any price"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "50000",
										children: "Up to R50 000 p/m"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "7000000",
										children: "Up to R7m"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "15000000",
										children: "Up to R15m"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "30000000",
										children: "Up to R30m"
									})
								] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs text-muted-foreground",
								children: "Bedrooms"
							}), /* @__PURE__ */ jsxs(Select, {
								value: beds,
								onValueChange: setBeds,
								children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
									/* @__PURE__ */ jsx(SelectItem, {
										value: ANY,
										children: "Any"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "2",
										children: "2+"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "3",
										children: "3+"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "4",
										children: "4+"
									}),
									/* @__PURE__ */ jsx(SelectItem, {
										value: "5",
										children: "5+"
									})
								] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs text-muted-foreground",
								children: "Keyword"
							}), /* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ jsx(Input, {
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Suburb or street",
									className: "pl-9"
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				id: "listings",
				className: "mx-auto max-w-7xl px-4 py-16 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-bold text-foreground sm:text-3xl",
							children: "Featured properties"
						}), /* @__PURE__ */ jsxs("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: [
								results.length,
								" ",
								results.length === 1 ? "listing" : "listings",
								" matching your search"
							]
						})] }), /* @__PURE__ */ jsx(Button, {
							variant: "ghost",
							onClick: () => {
								setLocation(ANY);
								setType(ANY);
								setMaxPrice(ANY);
								setBeds(ANY);
								setQuery("");
							},
							children: "Reset filters"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: results.map((property) => /* @__PURE__ */ jsx(PropertyCard, { property }, property.id))
					}),
					results.length === 0 && /* @__PURE__ */ jsx("p", {
						className: "mt-16 text-center text-sm text-muted-foreground",
						children: "No properties match those filters yet — try widening your search."
					})
				]
			}),
			/* @__PURE__ */ jsx("section", {
				id: "why-us",
				className: "border-y border-border bg-card",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3",
					children: [
						{
							icon: ShieldCheck,
							title: "Vetted listings",
							body: "Every mandate is verified, FICA-compliant and photographed to executive standard."
						},
						{
							icon: Handshake,
							title: "Deal-managed",
							body: "Your agent tracks each milestone from first viewing to key handover."
						},
						{
							icon: TrendingUp,
							title: "Market intelligence",
							body: "Pricing guided by live suburb data across Gauteng, the Cape and KZN."
						}
					].map(({ icon: Icon, title, body }) => /* @__PURE__ */ jsxs("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-soft",
							children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-gold" })
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "font-semibold text-foreground",
							children: title
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: body
						})] })]
					}, title))
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { HomePage as component };

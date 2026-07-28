import { t as Route } from "./properties._id-BfuYLltS.js";
import { t as Badge } from "./badge-D1Dupn2y.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { t as Button } from "./button-PJVP9td7.js";
import { t as Textarea } from "./textarea-kko37XEX.js";
import { r as zar } from "./format-B0r4opHy.js";
import { n as getProperty } from "./properties-DZN4ZJfg.js";
import { t as Label } from "./label-DBD1bRRP.js";
import { n as SiteHeader, t as SiteFooter } from "./site-header-Dz9gR0kv.js";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { ArrowLeft, Bath, BedDouble, Check, MapPin, Ruler } from "lucide-react";
//#region src/routes/properties.$id.tsx?tsr-split=component
function PropertyDetail() {
	const { id } = Route.useParams();
	const [property, setProperty] = useState(null);
	const [active, setActive] = useState(0);
	const [form, setForm] = useState({
		name: "",
		email: "",
		phone: "",
		message: ""
	});
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		getProperty(id).then((p) => {
			setProperty(p);
			setLoading(false);
		}).catch((e) => {
			console.error(e);
			setLoading(false);
		});
	}, [id]);
	const submit = (e) => {
		e.preventDefault();
		toast.success("Enquiry sent", { description: `Thanks ${form.name || "there"} — Jane Agent will call you back shortly.` });
		setForm({
			name: "",
			email: "",
			phone: "",
			message: ""
		});
	};
	if (loading) return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ jsx(SiteHeader, {}), /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
			children: "Loading property..."
		})]
	});
	if (!property) return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background",
		children: [/* @__PURE__ */ jsx(SiteHeader, {}), /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
			children: "Property not found."
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
				children: [
					/* @__PURE__ */ jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						className: "mb-6 -ml-2",
						children: /* @__PURE__ */ jsxs(Link, {
							to: "/",
							children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }), " Back to listings"]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
						children: /* @__PURE__ */ jsx("div", {
							className: "grid gap-4 md:grid-cols-4 md:grid-rows-2",
							children: property.media?.photoUrls?.length ? /* @__PURE__ */ jsxs("div", {
								className: "grid gap-4 md:grid-cols-2",
								children: [/* @__PURE__ */ jsx("img", {
									src: property.media.photoUrls[0],
									alt: "Main",
									className: "w-full h-96 object-cover rounded-2xl"
								}), /* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-2 gap-4",
									children: property.media.photoUrls.slice(1, 5).map((url, i) => /* @__PURE__ */ jsx("img", {
										src: url,
										alt: `Gallery ${i}`,
										className: "w-full h-44 object-cover rounded-2xl"
									}, i))
								})]
							}) : null
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-10 lg:grid-cols-[1.7fr_1fr]",
						children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", {
							className: "mt-8",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ jsx(Badge, {
										className: "bg-primary text-primary-foreground capitalize",
										children: property.listingType === "sale" ? "For Sale" : "To Let"
									}), property.status !== "available" && /* @__PURE__ */ jsx(Badge, {
										variant: "secondary",
										className: "capitalize",
										children: property.status.replace("_", " ")
									})]
								}),
								/* @__PURE__ */ jsx("h1", {
									className: "mt-4 text-3xl font-extrabold text-foreground sm:text-4xl",
									children: property.title
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-2 flex items-center gap-2 text-muted-foreground",
									children: [
										/* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
										" ",
										property.location?.streetAddress || property.address,
										", ",
										property.location?.city || property.city
									]
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-4 text-3xl font-bold text-foreground",
									children: [zar(property.listingPrice || property.rentAmount || 0), property.listingType === "rental" && /* @__PURE__ */ jsx("span", {
										className: "text-lg font-medium text-muted-foreground",
										children: " /month"
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-6 grid grid-cols-3 gap-4",
									children: [
										{
											icon: BedDouble,
											label: "Bedrooms",
											value: property.bedrooms
										},
										{
											icon: Bath,
											label: "Bathrooms",
											value: property.bathrooms
										},
										{
											icon: Ruler,
											label: "Floor/Erf area",
											value: `${property.sizeSqm || property.erfSizeSqm || 0} m²`
										}
									].map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxs("div", {
										className: "surface-card p-4",
										children: [
											/* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-gold" }),
											/* @__PURE__ */ jsx("p", {
												className: "mt-2 text-lg font-bold text-foreground",
												children: value
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-xs text-muted-foreground",
												children: label
											})
										]
									}, label))
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "mt-10 text-xl font-bold text-foreground",
									children: "About this property"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-3 leading-relaxed text-muted-foreground",
									children: property.description
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "mt-10 text-xl font-bold text-foreground",
									children: "Amenities & Features"
								}),
								/* @__PURE__ */ jsx("ul", {
									className: "mt-4 grid gap-3 sm:grid-cols-2",
									children: [
										...property.features?.interior || [],
										...property.features?.exterior || [],
										...property.features?.security || [],
										...property.features?.ecoAndUtility || [],
										...property.amenities || []
									].map((a) => /* @__PURE__ */ jsxs("li", {
										className: "flex items-center gap-2 text-sm text-foreground",
										children: [/* @__PURE__ */ jsx("span", {
											className: "flex h-5 w-5 items-center justify-center rounded-full bg-gold-soft",
											children: /* @__PURE__ */ jsx(Check, { className: "h-3 w-3 text-gold" })
										}), a]
									}, a))
								})
							]
						}) }), /* @__PURE__ */ jsx("aside", {
							className: "lg:sticky lg:top-24 lg:h-fit",
							children: /* @__PURE__ */ jsxs("form", {
								onSubmit: submit,
								className: "surface-card space-y-4 p-6",
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
										className: "text-lg font-bold text-foreground",
										children: "Inquire About This Property"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Jane Agent typically replies within an hour."
									})] }),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsx(Label, {
											htmlFor: "name",
											children: "Name"
										}), /* @__PURE__ */ jsx(Input, {
											id: "name",
											required: true,
											value: form.name,
											onChange: (e) => setForm({
												...form,
												name: e.target.value
											}),
											placeholder: "Your full name"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsx(Label, {
											htmlFor: "email",
											children: "Email"
										}), /* @__PURE__ */ jsx(Input, {
											id: "email",
											type: "email",
											required: true,
											value: form.email,
											onChange: (e) => setForm({
												...form,
												email: e.target.value
											}),
											placeholder: "you@example.co.za"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsx(Label, {
											htmlFor: "phone",
											children: "Phone"
										}), /* @__PURE__ */ jsx(Input, {
											id: "phone",
											required: true,
											value: form.phone,
											onChange: (e) => setForm({
												...form,
												phone: e.target.value
											}),
											placeholder: "+27 82 000 0000"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ jsx(Label, {
											htmlFor: "message",
											children: "Message"
										}), /* @__PURE__ */ jsx(Textarea, {
											id: "message",
											rows: 4,
											value: form.message,
											onChange: (e) => setForm({
												...form,
												message: e.target.value
											}),
											placeholder: `I'd like to arrange a viewing of ${property.suburb}...`
										})]
									}),
									/* @__PURE__ */ jsx(Button, {
										type: "submit",
										className: "w-full",
										children: "Send enquiry"
									})
								]
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { PropertyDetail as component };

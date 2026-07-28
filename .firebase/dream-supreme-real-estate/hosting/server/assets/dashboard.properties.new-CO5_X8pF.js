import { n as useAuth } from "./auth--ci1fvQE.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.js";
import { t as Button } from "./button-PJVP9td7.js";
import { t as Checkbox } from "./checkbox-kt6FvQcE.js";
import { t as Textarea } from "./textarea-kko37XEX.js";
import { t as createProperty } from "./properties-DZN4ZJfg.js";
import { t as Label } from "./label-DBD1bRRP.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.js";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Building, CheckCircle2, MapPin, Plus, Tags, Trash2, UploadCloud } from "lucide-react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
//#region src/types/schemas.ts
var propertySchema = z.object({
	referenceNumber: z.string().optional(),
	title: z.string().min(5, "Title must be at least 5 characters"),
	description: z.string().optional(),
	type: z.enum([
		"apartment",
		"house",
		"townhouse",
		"land",
		"farm",
		"commercial"
	]),
	listingType: z.enum(["sale", "rental"]),
	status: z.enum([
		"available",
		"under_offer",
		"rented",
		"sold",
		"off_market"
	]),
	onShow: z.boolean().optional(),
	badges: z.array(z.string()).default([]),
	location: z.object({
		province: z.string().min(1, "Province is required"),
		city: z.string().min(1, "City is required"),
		suburb: z.string().min(1, "Suburb is required"),
		streetAddress: z.string().min(1, "Street address is required"),
		unitOrComplexName: z.string().optional(),
		estateName: z.string().optional(),
		estateFeatures: z.array(z.string()).default([]),
		nearbyLandmarks: z.array(z.string()).default([]),
		crimeAndNeighborhoodInsights: z.string().optional(),
		schoolRatings: z.array(z.object({
			name: z.string(),
			distance: z.string(),
			rating: z.string().optional()
		})).default([]),
		coordinates: z.object({
			latitude: z.number(),
			longitude: z.number()
		}).optional()
	}),
	energyEfficiencyRating: z.string().optional(),
	availableFrom: z.string().optional(),
	bedrooms: z.number().int().nonnegative(),
	bathrooms: z.number().int().nonnegative(),
	garages: z.number().int().nonnegative().default(0),
	coveredParking: z.number().int().nonnegative().default(0),
	openParking: z.number().int().nonnegative().default(0),
	sizeSqm: z.number().positive().optional(),
	erfSizeSqm: z.number().positive().optional(),
	listingPrice: z.number().nonnegative().optional(),
	rentAmount: z.number().nonnegative().optional(),
	financials: z.object({
		depositAmount: z.number().nonnegative().optional(),
		ratesAndTaxes: z.number().nonnegative().optional(),
		levies: z.number().nonnegative().optional(),
		bodyCorporateLevy: z.number().nonnegative().optional()
	}).optional(),
	features: z.object({
		interior: z.array(z.string()).default([]),
		kitchen: z.array(z.string()).default([]),
		exterior: z.array(z.string()).default([]),
		outdoor: z.array(z.string()).default([]),
		security: z.array(z.string()).default([]),
		ecoAndUtility: z.array(z.string()).default([]),
		parking: z.array(z.string()).default([]),
		other: z.array(z.string()).default([]),
		petPolicy: z.enum([
			"Yes",
			"No",
			"Subject to Approval"
		]).default("Subject to Approval")
	}),
	media: z.object({
		thumbnailUrl: z.string().url().optional(),
		photoUrls: z.array(z.string().url()).default([]),
		matterportUrl: z.string().url().optional(),
		youtubeUrl: z.string().url().optional(),
		floorPlanUrl: z.string().url().optional(),
		virtualTourUrl: z.string().url().optional()
	}),
	agentId: z.string().min(1),
	virtualPhoneProxy: z.string().optional()
}).refine((data) => {
	if (data.listingType === "sale" && !data.listingPrice) return false;
	if (data.listingType === "rental" && !data.rentAmount) return false;
	return true;
}, {
	message: "Appropriate pricing must be set based on listing type",
	path: ["listingPrice"]
}).refine((data) => {
	return !!(data.sizeSqm || data.erfSizeSqm);
}, {
	message: "Either Floor Size or Erf Size must be provided",
	path: ["sizeSqm"]
});
//#endregion
//#region src/routes/dashboard.properties.new.tsx?tsr-split=component
var STEPS = [
	{
		id: "core",
		title: "Core Details",
		icon: Tags
	},
	{
		id: "location",
		title: "Location",
		icon: MapPin
	},
	{
		id: "specs",
		title: "Specs & Financials",
		icon: Building
	},
	{
		id: "features",
		title: "Features",
		icon: CheckCircle2
	},
	{
		id: "media",
		title: "Media",
		icon: UploadCloud
	}
];
function NewPropertyWizard() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [activeStep, setActiveStep] = useState(0);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const methods = useForm({
		resolver: zodResolver(propertySchema),
		defaultValues: {
			title: "",
			description: "",
			type: "house",
			listingType: "sale",
			status: "available",
			onShow: false,
			badges: [],
			location: {
				province: "",
				city: "",
				suburb: "",
				streetAddress: "",
				estateName: "",
				estateFeatures: [],
				nearbyLandmarks: [],
				crimeAndNeighborhoodInsights: "",
				schoolRatings: []
			},
			features: {
				interior: [],
				kitchen: [],
				exterior: [],
				outdoor: [],
				security: [],
				ecoAndUtility: [],
				parking: [],
				other: [],
				petPolicy: "Subject to Approval"
			},
			financials: {
				ratesAndTaxes: 0,
				levies: 0,
				bodyCorporateLevy: 0,
				depositAmount: 0
			},
			media: { photoUrls: [] },
			bedrooms: 0,
			bathrooms: 0,
			garages: 0,
			coveredParking: 0,
			openParking: 0,
			agentId: user?.uid || ""
		},
		mode: "onTouched"
	});
	const { register, handleSubmit, watch, setValue, formState: { errors }, trigger, control } = methods;
	const currentListingType = watch("listingType");
	const { fields: schoolFields, append: appendSchool, remove: removeSchool } = useFieldArray({
		control,
		name: "location.schoolRatings"
	});
	const nextStep = async () => {
		let fieldsToValidate = [];
		if (activeStep === 0) fieldsToValidate = [
			"title",
			"description",
			"type",
			"listingType",
			"listingPrice",
			"rentAmount"
		];
		else if (activeStep === 1) fieldsToValidate = [
			"location.province",
			"location.city",
			"location.suburb",
			"location.streetAddress"
		];
		else if (activeStep === 2) fieldsToValidate = [
			"bedrooms",
			"bathrooms",
			"sizeSqm",
			"erfSizeSqm"
		];
		if (!await trigger(fieldsToValidate)) {
			toast.error("Please fill in all required fields correctly.");
			return;
		}
		if (activeStep < STEPS.length - 1) setActiveStep((s) => s + 1);
	};
	const prevStep = () => {
		if (activeStep > 0) setActiveStep((s) => s - 1);
	};
	const onSubmit = async (data) => {
		if (!user || user.role !== "agent") {
			toast.error("Only agents can create listings.");
			return;
		}
		setIsSubmitting(true);
		try {
			await createProperty(data);
			toast.success("Listing published successfully!");
			navigate({ to: "/dashboard" });
		} catch (err) {
			console.error(err);
			toast.error(err.message || "Failed to publish listing.");
		} finally {
			setIsSubmitting(false);
		}
	};
	const StepIcon = STEPS[activeStep].icon;
	const FeatureCheckboxGroup = ({ label, name, options }) => {
		const current = watch(name) || [];
		return /* @__PURE__ */ jsxs("div", {
			className: "space-y-4 rounded-xl border border-border p-4 bg-background/50",
			children: [/* @__PURE__ */ jsx(Label, {
				className: "text-base font-semibold",
				children: label
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: options.map((feat) => /* @__PURE__ */ jsxs("label", {
					className: "flex items-center gap-2 text-sm text-foreground cursor-pointer",
					children: [/* @__PURE__ */ jsx(Checkbox, {
						checked: current.includes(feat),
						onCheckedChange: (checked) => {
							setValue(name, checked ? [...current, feat] : current.filter((f) => f !== feat));
						}
					}), feat]
				}, feat))
			})]
		});
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-5xl px-4 py-12",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-8 flex items-center justify-between",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					className: "text-3xl font-bold text-foreground",
					children: "New Property Listing"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-muted-foreground",
					children: "Publish a comprehensive mandate to the Dream Supreme portal."
				})] }), /* @__PURE__ */ jsx(Button, {
					variant: "outline",
					onClick: () => navigate({ to: "/dashboard" }),
					children: "Cancel"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mb-8",
				children: [/* @__PURE__ */ jsx("div", {
					className: "flex items-center justify-between",
					children: STEPS.map((step, index) => /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col items-center gap-2",
						children: [/* @__PURE__ */ jsx("div", {
							className: `flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${index <= activeStep ? "border-gold bg-gold-soft text-gold" : "border-muted bg-transparent text-muted-foreground"}`,
							children: /* @__PURE__ */ jsx(step.icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ jsx("span", {
							className: `text-xs font-semibold uppercase ${index <= activeStep ? "text-gold" : "text-muted-foreground"}`,
							children: step.title
						})]
					}, step.id))
				}), /* @__PURE__ */ jsx("div", {
					className: "relative mt-4 h-1 w-full rounded-full bg-muted",
					children: /* @__PURE__ */ jsx("div", {
						className: "absolute left-0 top-0 h-full rounded-full bg-gold transition-all duration-300",
						style: { width: `${activeStep / (STEPS.length - 1) * 100}%` }
					})
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "surface-card p-6 md:p-8",
				children: /* @__PURE__ */ jsx(FormProvider, {
					...methods,
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSubmit(onSubmit),
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: activeStep === 0 ? "block" : "hidden",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ jsx(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[0].title
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Listing Title" }),
												/* @__PURE__ */ jsx(Input, {
													...register("title"),
													placeholder: "e.g. Modern Eco-Villa in Sandton"
												}),
												errors.title && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.title.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Reference Number (Optional)" }), /* @__PURE__ */ jsx(Input, {
												...register("referenceNumber"),
												placeholder: "e.g. REF-2024-123"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2 md:col-span-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Description" }), /* @__PURE__ */ jsx(Textarea, {
												...register("description"),
												rows: 6,
												placeholder: "Write a compelling description covering lifestyle, design, and location advantages..."
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Property Type" }), /* @__PURE__ */ jsxs(Select, {
												onValueChange: (val) => setValue("type", val),
												defaultValue: "house",
												children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select type" }) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
													/* @__PURE__ */ jsx(SelectItem, {
														value: "house",
														children: "House"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "apartment",
														children: "Apartment"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "townhouse",
														children: "Townhouse"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "commercial",
														children: "Commercial"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "land",
														children: "Vacant Land"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "farm",
														children: "Farm"
													})
												] })]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Listing Purpose" }), /* @__PURE__ */ jsx(Tabs, {
												defaultValue: "sale",
												onValueChange: (val) => setValue("listingType", val),
												children: /* @__PURE__ */ jsxs(TabsList, {
													className: "w-full grid grid-cols-2",
													children: [/* @__PURE__ */ jsx(TabsTrigger, {
														value: "sale",
														children: "For Sale"
													}), /* @__PURE__ */ jsx(TabsTrigger, {
														value: "rental",
														children: "To Rent"
													})]
												})
											})]
										}),
										currentListingType === "sale" ? /* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Asking Price (ZAR)" }),
												/* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("listingPrice", { valueAsNumber: true })
												}),
												errors.listingPrice && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.listingPrice.message
												})
											]
										}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Rent Amount (ZAR / month)" }),
												/* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("rentAmount", { valueAsNumber: true })
												}),
												errors.rentAmount && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.rentAmount.message
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Available From Date" }), /* @__PURE__ */ jsx(Input, {
												type: "date",
												...register("availableFrom")
											})]
										})] }),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-4 md:col-span-2 border-t border-border pt-6",
											children: [/* @__PURE__ */ jsx(Label, { children: "Property Status & Badges" }), /* @__PURE__ */ jsxs("div", {
												className: "flex flex-wrap items-center gap-6",
												children: [
													/* @__PURE__ */ jsxs("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ jsx(Checkbox, { onCheckedChange: (checked) => setValue("onShow", checked) }), "On Show"]
													}),
													/* @__PURE__ */ jsxs("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ jsx(Checkbox, { onCheckedChange: (checked) => {
															const badges = watch("badges") || [];
															setValue("badges", checked ? [...badges, "New Listing"] : badges.filter((b) => b !== "New Listing"));
														} }), "New Listing"]
													}),
													/* @__PURE__ */ jsxs("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ jsx(Checkbox, { onCheckedChange: (checked) => {
															const badges = watch("badges") || [];
															setValue("badges", checked ? [...badges, "Reduced"] : badges.filter((b) => b !== "Reduced"));
														} }), "Reduced Price"]
													})
												]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: activeStep === 1 ? "block" : "hidden",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ jsx(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[1].title
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Province" }),
												/* @__PURE__ */ jsxs(Select, {
													onValueChange: (val) => setValue("location.province", val),
													children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select province" }) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Gauteng",
															children: "Gauteng"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Western Cape",
															children: "Western Cape"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "KwaZulu-Natal",
															children: "KwaZulu-Natal"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Eastern Cape",
															children: "Eastern Cape"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Free State",
															children: "Free State"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Mpumalanga",
															children: "Mpumalanga"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Limpopo",
															children: "Limpopo"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "North West",
															children: "North West"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Northern Cape",
															children: "Northern Cape"
														})
													] })]
												}),
												errors.location?.province && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.location.province.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "City" }),
												/* @__PURE__ */ jsx(Input, {
													...register("location.city"),
													placeholder: "e.g. Johannesburg"
												}),
												errors.location?.city && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.location.city.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Suburb" }),
												/* @__PURE__ */ jsx(Input, {
													...register("location.suburb"),
													placeholder: "e.g. Sandton"
												}),
												errors.location?.suburb && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.location.suburb.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Street Address" }),
												/* @__PURE__ */ jsx(Input, {
													...register("location.streetAddress"),
													placeholder: "e.g. 123 Main St"
												}),
												errors.location?.streetAddress && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.location.streetAddress.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Unit / Complex Name (Optional)" }), /* @__PURE__ */ jsx(Input, {
												...register("location.unitOrComplexName"),
												placeholder: "e.g. Summerhill Estate, Unit 4"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Estate Name (Optional)" }), /* @__PURE__ */ jsx(Input, {
												...register("location.estateName"),
												placeholder: "e.g. Waterfall Equestrian Estate"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-4 md:col-span-2 border-t border-border pt-6",
											children: [
												/* @__PURE__ */ jsx(Label, {
													className: "text-lg",
													children: "Neighborhood & Insights"
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ jsx(Label, { children: "Crime and Neighborhood Insights" }), /* @__PURE__ */ jsx(Textarea, {
														...register("location.crimeAndNeighborhoodInsights"),
														rows: 3,
														placeholder: "Describe the safety, community vibe, and neighborhood profile..."
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-4 mt-4 bg-background/50 p-4 border border-border rounded-xl",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ jsx(Label, {
															className: "text-base font-semibold",
															children: "Nearby Schools & Ratings"
														}), /* @__PURE__ */ jsxs(Button, {
															type: "button",
															variant: "outline",
															size: "sm",
															onClick: () => appendSchool({
																name: "",
																distance: "",
																rating: ""
															}),
															children: [/* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }), " Add School"]
														})]
													}), schoolFields.map((field, index) => /* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ jsx(Input, {
																...register(`location.schoolRatings.${index}.name`),
																placeholder: "School Name",
																className: "flex-1"
															}),
															/* @__PURE__ */ jsx(Input, {
																...register(`location.schoolRatings.${index}.distance`),
																placeholder: "Distance (e.g. 1.2km)",
																className: "w-32"
															}),
															/* @__PURE__ */ jsx(Input, {
																...register(`location.schoolRatings.${index}.rating`),
																placeholder: "Rating (e.g. 8/10)",
																className: "w-32"
															}),
															/* @__PURE__ */ jsx(Button, {
																type: "button",
																variant: "ghost",
																size: "icon",
																onClick: () => removeSchool(index),
																children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 text-red-500" })
															})
														]
													}, field.id))]
												})
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: activeStep === 2 ? "block" : "hidden",
								children: [
									/* @__PURE__ */ jsxs("h2", {
										className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
										children: [
											/* @__PURE__ */ jsx(StepIcon, { className: "h-5 w-5 text-gold" }),
											" ",
											STEPS[2].title
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "grid gap-6 md:grid-cols-3",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Bedrooms" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("bedrooms", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Bathrooms" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("bathrooms", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Garages" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("garages", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Covered Parking" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("coveredParking", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Open Parking" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("openParking", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Energy Efficiency Rating" }), /* @__PURE__ */ jsxs(Select, {
													onValueChange: (val) => setValue("energyEfficiencyRating", val),
													children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "e.g. A+" }) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
														/* @__PURE__ */ jsx(SelectItem, {
															value: "A+",
															children: "A+"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "A",
															children: "A"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "B",
															children: "B"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "C",
															children: "C"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "D",
															children: "D"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "F",
															children: "F"
														}),
														/* @__PURE__ */ jsx(SelectItem, {
															value: "Unrated",
															children: "Unrated"
														})
													] })]
												})]
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-2",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Floor Size (m²)" }),
												/* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("sizeSqm", { valueAsNumber: true })
												}),
												errors.sizeSqm && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.sizeSqm.message
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx(Label, { children: "Erf / Land Size (m²)" }), /* @__PURE__ */ jsx(Input, {
												type: "number",
												...register("erfSizeSqm", { valueAsNumber: true })
											})]
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Rates & Taxes" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("financials.ratesAndTaxes", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Levies" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("financials.levies", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Body Corporate" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("financials.bodyCorporateLevy", { valueAsNumber: true })
												})]
											}),
											currentListingType === "rental" && /* @__PURE__ */ jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ jsx(Label, { children: "Deposit Required" }), /* @__PURE__ */ jsx(Input, {
													type: "number",
													...register("financials.depositAmount", { valueAsNumber: true })
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: activeStep === 3 ? "block" : "hidden",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ jsx(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[3].title
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Interior Features",
											name: "features.interior",
											options: [
												"Built-in cupboards",
												"Air conditioning",
												"Fireplace",
												"Study",
												"Pantry",
												"Scullery",
												"Laundry",
												"Guest toilet",
												"Walk-in closet",
												"Home office",
												"Underfloor Heating"
											]
										}),
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Kitchen",
											name: "features.kitchen",
											options: [
												"Gas stove",
												"Electric stove",
												"Island",
												"Breakfast nook",
												"Granite countertops"
											]
										}),
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Outdoor & Leisure",
											name: "features.outdoor",
											options: [
												"Garden",
												"Pool",
												"Braai area",
												"Patio",
												"Balcony",
												"Courtyard",
												"Deck"
											]
										}),
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Security",
											name: "features.security",
											options: [
												"Alarm",
												"CCTV",
												"Electric fencing",
												"Security gates",
												"Guard house",
												"Access control",
												"Security estate",
												"24/7 Guard"
											]
										}),
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Eco & Utilities",
											name: "features.ecoAndUtility",
											options: [
												"Fibre internet",
												"Solar panels",
												"Solar geyser",
												"Inverter",
												"Generator",
												"Water tank",
												"Borehole"
											]
										}),
										/* @__PURE__ */ jsx(FeatureCheckboxGroup, {
											label: "Other",
											name: "features.other",
											options: [
												"Furnished",
												"Flatlet",
												"Staff quarters",
												"Domestic accommodation"
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-4 rounded-xl border border-border p-4 bg-background/50 md:col-span-2",
											children: [/* @__PURE__ */ jsx(Label, {
												className: "text-base font-semibold",
												children: "Pet Policy"
											}), /* @__PURE__ */ jsxs(Select, {
												onValueChange: (val) => setValue("features.petPolicy", val),
												defaultValue: "Subject to Approval",
												children: [/* @__PURE__ */ jsx(SelectTrigger, {
													className: "max-w-xs",
													children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Policy" })
												}), /* @__PURE__ */ jsxs(SelectContent, { children: [
													/* @__PURE__ */ jsx(SelectItem, {
														value: "Yes",
														children: "Pets Allowed (Yes)"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "No",
														children: "No Pets Allowed"
													}),
													/* @__PURE__ */ jsx(SelectItem, {
														value: "Subject to Approval",
														children: "Subject to Approval"
													})
												] })]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: activeStep === 4 ? "block" : "hidden",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ jsx(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[4].title
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid gap-6",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ jsx(Label, { children: "Primary Photo URL (Thumbnail)" }),
												/* @__PURE__ */ jsx(Input, {
													...register("media.thumbnailUrl"),
													placeholder: "https://..."
												}),
												errors.media?.thumbnailUrl && /* @__PURE__ */ jsx("p", {
													className: "text-xs text-red-500",
													children: errors.media.thumbnailUrl.message
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "grid md:grid-cols-2 gap-6 border-t border-border pt-6",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ jsx(Label, { children: "YouTube Video URL" }), /* @__PURE__ */ jsx(Input, {
														...register("media.youtubeUrl"),
														placeholder: "https://youtube.com/watch?v=..."
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ jsx(Label, { children: "Matterport / Virtual Tour URL" }), /* @__PURE__ */ jsx(Input, {
														...register("media.virtualTourUrl"),
														placeholder: "https://my.matterport.com/show/?m=..."
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ jsx(Label, { children: "Floor Plan Image URL" }), /* @__PURE__ */ jsx(Input, {
														...register("media.floorPlanUrl"),
														placeholder: "https://..."
													})]
												})
											]
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-4 flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 px-6 py-10",
											children: /* @__PURE__ */ jsxs("div", {
												className: "text-center",
												children: [
													/* @__PURE__ */ jsx(UploadCloud, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
													/* @__PURE__ */ jsx("p", {
														className: "mt-2 text-sm font-medium text-foreground",
														children: "Photo Gallery Upload"
													}),
													/* @__PURE__ */ jsx("p", {
														className: "text-xs text-muted-foreground",
														children: "Firebase Storage integration coming soon. For now, add URLs above."
													})
												]
											})
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-10 flex items-center justify-between border-t border-border pt-6",
								children: [/* @__PURE__ */ jsxs(Button, {
									type: "button",
									variant: "outline",
									onClick: prevStep,
									disabled: activeStep === 0 || isSubmitting,
									children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Back"]
								}), activeStep < STEPS.length - 1 ? /* @__PURE__ */ jsxs(Button, {
									type: "button",
									onClick: nextStep,
									children: ["Next Step ", /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })]
								}) : /* @__PURE__ */ jsxs(Button, {
									type: "submit",
									disabled: isSubmitting,
									className: "bg-gold text-white hover:bg-gold-soft hover:text-gold",
									children: [
										isSubmitting ? "Publishing..." : "Publish Mandate",
										" ",
										/* @__PURE__ */ jsx(CheckCircle2, { className: "ml-2 h-4 w-4" })
									]
								})]
							})
						]
					})
				})
			})
		]
	});
}
//#endregion
export { NewPropertyWizard as component };

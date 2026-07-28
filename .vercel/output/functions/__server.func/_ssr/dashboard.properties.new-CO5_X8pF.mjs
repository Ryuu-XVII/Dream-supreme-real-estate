import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { c as useAuth } from "./auth--ci1fvQE.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as ArrowRight, E as CloudUpload, O as CircleCheck, P as Building, V as ArrowLeft, g as MapPin, m as Plus, o as Trash2, s as Tags } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as createProperty } from "./properties-DZN4ZJfg.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { i as useForm, n as FormProvider, r as useFieldArray, t as u } from "../_libs/@hookform/resolvers+[...].mjs";
import { a as objectType, i as numberType, n as booleanType, o as stringType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard.properties.new-CO5_X8pF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var propertySchema = objectType({
	referenceNumber: stringType().optional(),
	title: stringType().min(5, "Title must be at least 5 characters"),
	description: stringType().optional(),
	type: enumType([
		"apartment",
		"house",
		"townhouse",
		"land",
		"farm",
		"commercial"
	]),
	listingType: enumType(["sale", "rental"]),
	status: enumType([
		"available",
		"under_offer",
		"rented",
		"sold",
		"off_market"
	]),
	onShow: booleanType().optional(),
	badges: arrayType(stringType()).default([]),
	location: objectType({
		province: stringType().min(1, "Province is required"),
		city: stringType().min(1, "City is required"),
		suburb: stringType().min(1, "Suburb is required"),
		streetAddress: stringType().min(1, "Street address is required"),
		unitOrComplexName: stringType().optional(),
		estateName: stringType().optional(),
		estateFeatures: arrayType(stringType()).default([]),
		nearbyLandmarks: arrayType(stringType()).default([]),
		crimeAndNeighborhoodInsights: stringType().optional(),
		schoolRatings: arrayType(objectType({
			name: stringType(),
			distance: stringType(),
			rating: stringType().optional()
		})).default([]),
		coordinates: objectType({
			latitude: numberType(),
			longitude: numberType()
		}).optional()
	}),
	energyEfficiencyRating: stringType().optional(),
	availableFrom: stringType().optional(),
	bedrooms: numberType().int().nonnegative(),
	bathrooms: numberType().int().nonnegative(),
	garages: numberType().int().nonnegative().default(0),
	coveredParking: numberType().int().nonnegative().default(0),
	openParking: numberType().int().nonnegative().default(0),
	sizeSqm: numberType().positive().optional(),
	erfSizeSqm: numberType().positive().optional(),
	listingPrice: numberType().nonnegative().optional(),
	rentAmount: numberType().nonnegative().optional(),
	financials: objectType({
		depositAmount: numberType().nonnegative().optional(),
		ratesAndTaxes: numberType().nonnegative().optional(),
		levies: numberType().nonnegative().optional(),
		bodyCorporateLevy: numberType().nonnegative().optional()
	}).optional(),
	features: objectType({
		interior: arrayType(stringType()).default([]),
		kitchen: arrayType(stringType()).default([]),
		exterior: arrayType(stringType()).default([]),
		outdoor: arrayType(stringType()).default([]),
		security: arrayType(stringType()).default([]),
		ecoAndUtility: arrayType(stringType()).default([]),
		parking: arrayType(stringType()).default([]),
		other: arrayType(stringType()).default([]),
		petPolicy: enumType([
			"Yes",
			"No",
			"Subject to Approval"
		]).default("Subject to Approval")
	}),
	media: objectType({
		thumbnailUrl: stringType().url().optional(),
		photoUrls: arrayType(stringType().url()).default([]),
		matterportUrl: stringType().url().optional(),
		youtubeUrl: stringType().url().optional(),
		floorPlanUrl: stringType().url().optional(),
		virtualTourUrl: stringType().url().optional()
	}),
	agentId: stringType().min(1),
	virtualPhoneProxy: stringType().optional()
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
		icon: CircleCheck
	},
	{
		id: "media",
		title: "Media",
		icon: CloudUpload
	}
];
function NewPropertyWizard() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [activeStep, setActiveStep] = (0, import_react.useState)(0);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const methods = useForm({
		resolver: u(propertySchema),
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
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 rounded-xl border border-border p-4 bg-background/50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				className: "text-base font-semibold",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
				children: options.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-sm text-foreground cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						checked: current.includes(feat),
						onCheckedChange: (checked) => {
							setValue(name, checked ? [...current, feat] : current.filter((f) => f !== feat));
						}
					}), feat]
				}, feat))
			})]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-bold text-foreground",
					children: "New Property Listing"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: "Publish a comprehensive mandate to the Dream Supreme portal."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => navigate({ to: "/dashboard" }),
					children: "Cancel"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between",
					children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${index <= activeStep ? "border-gold bg-gold-soft text-gold" : "border-muted bg-transparent text-muted-foreground"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(step.icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs font-semibold uppercase ${index <= activeStep ? "text-gold" : "text-muted-foreground"}`,
							children: step.title
						})]
					}, step.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative mt-4 h-1 w-full rounded-full bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute left-0 top-0 h-full rounded-full bg-gold transition-all duration-300",
						style: { width: `${activeStep / (STEPS.length - 1) * 100}%` }
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "surface-card p-6 md:p-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormProvider, {
					...methods,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit(onSubmit),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeStep === 0 ? "block" : "hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[0].title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Listing Title" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													...register("title"),
													placeholder: "e.g. Modern Eco-Villa in Sandton"
												}),
												errors.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.title.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Reference Number (Optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												...register("referenceNumber"),
												placeholder: "e.g. REF-2024-123"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												...register("description"),
												rows: 6,
												placeholder: "Write a compelling description covering lifestyle, design, and location advantages..."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Property Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												onValueChange: (val) => setValue("type", val),
												defaultValue: "house",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select type" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "house",
														children: "House"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "apartment",
														children: "Apartment"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "townhouse",
														children: "Townhouse"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "commercial",
														children: "Commercial"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "land",
														children: "Vacant Land"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "farm",
														children: "Farm"
													})
												] })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Listing Purpose" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
												defaultValue: "sale",
												onValueChange: (val) => setValue("listingType", val),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
													className: "w-full grid grid-cols-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
														value: "sale",
														children: "For Sale"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
														value: "rental",
														children: "To Rent"
													})]
												})
											})]
										}),
										currentListingType === "sale" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Asking Price (ZAR)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("listingPrice", { valueAsNumber: true })
												}),
												errors.listingPrice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.listingPrice.message
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rent Amount (ZAR / month)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("rentAmount", { valueAsNumber: true })
												}),
												errors.rentAmount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.rentAmount.message
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Available From Date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "date",
												...register("availableFrom")
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4 md:col-span-2 border-t border-border pt-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Property Status & Badges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-6",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, { onCheckedChange: (checked) => setValue("onShow", checked) }), "On Show"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, { onCheckedChange: (checked) => {
															const badges = watch("badges") || [];
															setValue("badges", checked ? [...badges, "New Listing"] : badges.filter((b) => b !== "New Listing"));
														} }), "New Listing"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "flex items-center gap-2 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, { onCheckedChange: (checked) => {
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeStep === 1 ? "block" : "hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[1].title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Province" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													onValueChange: (val) => setValue("location.province", val),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select province" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Gauteng",
															children: "Gauteng"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Western Cape",
															children: "Western Cape"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "KwaZulu-Natal",
															children: "KwaZulu-Natal"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Eastern Cape",
															children: "Eastern Cape"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Free State",
															children: "Free State"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Mpumalanga",
															children: "Mpumalanga"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Limpopo",
															children: "Limpopo"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "North West",
															children: "North West"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Northern Cape",
															children: "Northern Cape"
														})
													] })]
												}),
												errors.location?.province && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.location.province.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													...register("location.city"),
													placeholder: "e.g. Johannesburg"
												}),
												errors.location?.city && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.location.city.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Suburb" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													...register("location.suburb"),
													placeholder: "e.g. Sandton"
												}),
												errors.location?.suburb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.location.suburb.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Street Address" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													...register("location.streetAddress"),
													placeholder: "e.g. 123 Main St"
												}),
												errors.location?.streetAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.location.streetAddress.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Unit / Complex Name (Optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												...register("location.unitOrComplexName"),
												placeholder: "e.g. Summerhill Estate, Unit 4"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Estate Name (Optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												...register("location.estateName"),
												placeholder: "e.g. Waterfall Equestrian Estate"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4 md:col-span-2 border-t border-border pt-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													className: "text-lg",
													children: "Neighborhood & Insights"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Crime and Neighborhood Insights" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
														...register("location.crimeAndNeighborhoodInsights"),
														rows: 3,
														placeholder: "Describe the safety, community vibe, and neighborhood profile..."
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-4 mt-4 bg-background/50 p-4 border border-border rounded-xl",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
															className: "text-base font-semibold",
															children: "Nearby Schools & Ratings"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "button",
															variant: "outline",
															size: "sm",
															onClick: () => appendSchool({
																name: "",
																distance: "",
																rating: ""
															}),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Add School"]
														})]
													}), schoolFields.map((field, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																...register(`location.schoolRatings.${index}.name`),
																placeholder: "School Name",
																className: "flex-1"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																...register(`location.schoolRatings.${index}.distance`),
																placeholder: "Distance (e.g. 1.2km)",
																className: "w-32"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
																...register(`location.schoolRatings.${index}.rating`),
																placeholder: "Rating (e.g. 8/10)",
																className: "w-32"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																variant: "ghost",
																size: "icon",
																onClick: () => removeSchool(index),
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 text-red-500" })
															})
														]
													}, field.id))]
												})
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeStep === 2 ? "block" : "hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "h-5 w-5 text-gold" }),
											" ",
											STEPS[2].title
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 md:grid-cols-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bedrooms" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("bedrooms", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bathrooms" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("bathrooms", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Garages" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("garages", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Covered Parking" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("coveredParking", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Open Parking" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("openParking", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Energy Efficiency Rating" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													onValueChange: (val) => setValue("energyEfficiencyRating", val),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "e.g. A+" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "A+",
															children: "A+"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "A",
															children: "A"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "B",
															children: "B"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "C",
															children: "C"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "D",
															children: "D"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "F",
															children: "F"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: "Unrated",
															children: "Unrated"
														})
													] })]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Floor Size (m²)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("sizeSqm", { valueAsNumber: true })
												}),
												errors.sizeSqm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.sizeSqm.message
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Erf / Land Size (m²)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												...register("erfSizeSqm", { valueAsNumber: true })
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rates & Taxes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("financials.ratesAndTaxes", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Levies" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("financials.levies", { valueAsNumber: true })
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Body Corporate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("financials.bodyCorporateLevy", { valueAsNumber: true })
												})]
											}),
											currentListingType === "rental" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Deposit Required" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													...register("financials.depositAmount", { valueAsNumber: true })
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeStep === 3 ? "block" : "hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[3].title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCheckboxGroup, {
											label: "Other",
											name: "features.other",
											options: [
												"Furnished",
												"Flatlet",
												"Staff quarters",
												"Domestic accommodation"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4 rounded-xl border border-border p-4 bg-background/50 md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-base font-semibold",
												children: "Pet Policy"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
												onValueChange: (val) => setValue("features.petPolicy", val),
												defaultValue: "Subject to Approval",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
													className: "max-w-xs",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Select Policy" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Yes",
														children: "Pets Allowed (Yes)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "No",
														children: "No Pets Allowed"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: "Subject to Approval",
														children: "Subject to Approval"
													})
												] })]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeStep === 4 ? "block" : "hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "mb-6 flex items-center gap-2 text-xl font-bold text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { className: "h-5 w-5 text-gold" }),
										" ",
										STEPS[4].title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Primary Photo URL (Thumbnail)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													...register("media.thumbnailUrl"),
													placeholder: "https://..."
												}),
												errors.media?.thumbnailUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-red-500",
													children: errors.media.thumbnailUrl.message
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid md:grid-cols-2 gap-6 border-t border-border pt-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "YouTube Video URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														...register("media.youtubeUrl"),
														placeholder: "https://youtube.com/watch?v=..."
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Matterport / Virtual Tour URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														...register("media.virtualTourUrl"),
														placeholder: "https://my.matterport.com/show/?m=..."
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Floor Plan Image URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														...register("media.floorPlanUrl"),
														placeholder: "https://..."
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 px-6 py-10",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-center",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-sm font-medium text-foreground",
														children: "Photo Gallery Upload"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground",
														children: "Firebase Storage integration coming soon. For now, add URLs above."
													})
												]
											})
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex items-center justify-between border-t border-border pt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									onClick: prevStep,
									disabled: activeStep === 0 || isSubmitting,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Back"]
								}), activeStep < STEPS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									onClick: nextStep,
									children: ["Next Step ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									disabled: isSubmitting,
									className: "bg-gold text-white hover:bg-gold-soft hover:text-gold",
									children: [
										isSubmitting ? "Publishing..." : "Publish Mandate",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "ml-2 h-4 w-4" })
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

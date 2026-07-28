import { o as __toESM } from "../_runtime.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as Button } from "./button-PJVP9td7.mjs";
import "../_libs/firebase.mjs";
import { a as orderBy, c as updateDoc, d as doc, i as onSnapshot, l as where, n as getDoc, o as query, r as getDocs, t as addDoc, u as collection } from "../_libs/@firebase/firestore+[...].mjs";
import { a as db, c as useAuth, n as activityLogConverter, o as dealConverter } from "./auth--ci1fvQE.mjs";
import { N as CalendarClock, O as CircleCheck, S as GripVertical, g as MapPin, i as TriangleAlert, n as User, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { n as shortDate, r as zar, t as daysSince } from "./format-B0r4opHy.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard.deals-C5FJ4Lsf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Root.displayName;
async function listLogsForDeal(dealId) {
	return (await getDocs(query(collection(db, `deals/${dealId}/activityLog`).withConverter(activityLogConverter), orderBy("createdAt", "desc")))).docs.map((doc) => doc.data());
}
async function addActivityLog(dealId, text, authorId) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const docRef = await addDoc(collection(db, `deals/${dealId}/activityLog`).withConverter(activityLogConverter), {
		text,
		authorId,
		createdAt: now
	});
	await updateDoc(doc(db, "deals", dealId), {
		lastActivityAt: now,
		updatedAt: now
	});
	return docRef.id;
}
function DealSheet({ deal, onOpenChange }) {
	const { user } = useAuth();
	const [note, setNote] = (0, import_react.useState)("");
	const [activities, setActivities] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (deal.id) listLogsForDeal(deal.id).then(setActivities).catch(console.error);
	}, [deal.id]);
	const toggleMilestone = async (mKey) => {
		if (!user || !deal.id) return;
		const isDone = !!deal.milestones.find((m) => m.key === mKey)?.completedAt;
		const updatedMilestones = deal.milestones.map((m) => {
			if (m.key === mKey) return {
				...m,
				completedAt: isDone ? null : (/* @__PURE__ */ new Date()).toISOString(),
				completedBy: isDone ? null : user.uid
			};
			return m;
		});
		try {
			await updateDoc(doc(db, "deals", deal.id), {
				milestones: updatedMilestones,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
				lastActivityAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			if (!isDone) toast.success(`${mKey.replace(/_/g, " ")} completed`);
		} catch (error) {
			toast.error("Failed to update milestone");
		}
	};
	const logActivity = async () => {
		if (!note.trim() || !user || !deal.id) return;
		try {
			await addActivityLog(deal.id, note.trim(), user.name || user.uid);
			setNote("");
			toast.success("Note logged");
			listLogsForDeal(deal.id).then(setActivities);
		} catch (e) {
			toast.error("Failed to log activity");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: true,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "w-full overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					className: "w-fit bg-primary text-primary-foreground capitalize",
					children: [deal.dealType, " pipeline"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "text-left",
					children: deal.propertyAddressSnapshot
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, {
					className: "text-left",
					children: [
						deal.primaryContactNameSnapshot,
						" · ",
						zar(deal.value),
						" · target ",
						shortDate(deal.targetCloseDate)
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-8 px-4 pb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-3 mt-4 text-sm font-semibold text-foreground",
						children: "Milestone checklist"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: deal.milestones.map((m) => {
							const done = !!m.completedAt;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 rounded-lg border border-border p-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: done,
										onCheckedChange: () => toggleMilestone(m.key),
										id: `ms-${m.key}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: `ms-${m.key}`,
										className: `flex-1 text-sm capitalize ${done ? "text-muted-foreground line-through" : "text-foreground"}`,
										children: m.key.replace(/_/g, " ")
									}),
									m.key === deal.stage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "secondary",
										children: "Current"
									})
								]
							}, m.key);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-3 text-sm font-semibold text-foreground",
							children: "Activity log"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Log a call, viewing or update…",
							rows: 3
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "mt-2",
							onClick: logActivity,
							children: "Log activity"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-5 space-y-4 border-l border-border pl-5",
							children: activities.map((a, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -left-6.75 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-soft",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3 text-gold" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground",
										children: a.text
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-xs text-muted-foreground",
										children: [
											a.authorId,
											" · ",
											shortDate(a.createdAt)
										]
									})
								]
							}, idx))
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
									" ",
									deal.propertyAddressSnapshot
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-3.5 w-3.5" }),
									" ",
									deal.primaryContactNameSnapshot
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3.5 w-3.5" }),
									" Target close ",
									shortDate(deal.targetCloseDate)
								]
							})
						]
					})
				]
			})]
		})
	});
}
var MILESTONES_CONFIG = {
	sale: [
		"lead",
		"viewing_scheduled",
		"offer_made",
		"offer_accepted",
		"due_diligence",
		"financing_approved",
		"contract_signed",
		"deposit_received",
		"closing",
		"handover_complete"
	],
	rental: [
		"lead",
		"viewing_scheduled",
		"application_submitted",
		"application_approved",
		"lease_terms_agreed",
		"lease_signed",
		"deposit_collected",
		"move_in_complete"
	],
	handover: [
		"inspection_completed",
		"keys_handed_over",
		"utilities_transferred",
		"meter_readings_recorded",
		"inventory_report_signed",
		"confirmed_both_parties"
	]
};
function useDealsListener(agentId, dealType) {
	const [deals, setDeals] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!agentId) return;
		let q = query(collection(db, "deals").withConverter(dealConverter), where("agentId", "==", agentId));
		if (dealType) q = query(q, where("dealType", "==", dealType));
		const unsubscribe = onSnapshot(q, (snapshot) => {
			const fetchedDeals = snapshot.docs.map((doc) => doc.data());
			fetchedDeals.sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
			setDeals(fetchedDeals);
			setLoading(false);
		}, (err) => {
			console.error("Error fetching deals:", err);
			setError(err);
			setLoading(false);
		});
		return () => unsubscribe();
	}, [agentId, dealType]);
	return {
		deals,
		loading,
		error
	};
}
async function updateDealStage(dealId, newStageKey, userId) {
	const dealRef = doc(db, "deals", dealId).withConverter(dealConverter);
	const dealSnap = await getDoc(dealRef);
	if (!dealSnap.exists()) throw new Error("Deal not found");
	const deal = dealSnap.data();
	const now = (/* @__PURE__ */ new Date()).toISOString();
	await updateDoc(dealRef, {
		stage: newStageKey,
		milestones: deal.milestones.map((m) => {
			if (m.key === newStageKey && m.completedAt === null) return {
				...m,
				completedAt: now,
				completedBy: userId
			};
			return m;
		}),
		updatedAt: now,
		lastActivityAt: now
	});
}
var PIPELINE_TYPES = ["sale", "rental"];
function DealsPage() {
	const { user } = useAuth();
	const [pipeline, setPipeline] = (0, import_react.useState)("sale");
	const { deals, loading } = useDealsListener(user?.uid || "", pipeline);
	const [openDealId, setOpenDealId] = (0, import_react.useState)(null);
	const [dragId, setDragId] = (0, import_react.useState)(null);
	const [overStage, setOverStage] = (0, import_react.useState)(null);
	const openDeal = deals.find((d) => d.id === openDealId) ?? null;
	const pipelineValue = deals.reduce((sum, d) => sum + d.value, 0);
	const stalled = deals.filter((d) => daysSince(d.lastActivityAt) > 14).length;
	const drop = async (stage) => {
		setOverStage(null);
		if (!dragId || !user) return;
		const deal = deals.find((d) => d.id === dragId);
		setDragId(null);
		if (!deal || deal.stage === stage || !deal.id) return;
		try {
			await updateDealStage(deal.id, stage, user.uid);
			toast.success(`Moved to ${stage}`, { description: deal.propertyAddressSnapshot });
		} catch (error) {
			toast.error("Failed to move deal");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold text-foreground",
					children: "Deal pipeline"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						deals.length,
						" active ",
						pipeline,
						" deals · ",
						zar(pipelineValue),
						" in play",
						stalled > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-warning",
							children: [
								" · ",
								stalled,
								" stalled"
							]
						})
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					value: pipeline,
					onValueChange: (v) => setPipeline(v),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, { children: PIPELINE_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: t,
						className: "capitalize",
						children: t
					}, t)) })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-w-max gap-4",
					children: MILESTONES_CONFIG[pipeline].map((stage) => {
						const stageDeals = deals.filter((d) => d.stage === stage);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							onDragOver: (e) => {
								e.preventDefault();
								setOverStage(stage);
							},
							onDragLeave: () => setOverStage((s) => s === stage ? null : s),
							onDrop: () => drop(stage),
							className: `w-72 shrink-0 rounded-xl border p-3 transition-colors ${overStage === stage ? "border-gold bg-gold-soft/40" : "border-border bg-secondary/60"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "mb-3 flex items-center justify-between px-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-foreground capitalize",
									children: stage.replace(/_/g, " ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: stageDeals.length
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [stageDeals.map((deal) => {
									const isStalled = daysSince(deal.lastActivityAt) > 14;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
										draggable: true,
										onDragStart: () => deal.id && setDragId(deal.id),
										onDragEnd: () => setDragId(null),
										onClick: () => deal.id && setOpenDealId(deal.id),
										className: `surface-card cursor-pointer p-3 transition-shadow hover:shadow-(--shadow-lift) ${dragId === deal.id ? "opacity-50" : ""}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { className: "mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "truncate text-sm font-semibold text-foreground",
														children: deal.propertyAddressSnapshot
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-3 w-3" }),
															" ",
															deal.primaryContactNameSnapshot
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-2 text-sm font-bold text-foreground",
														children: zar(deal.value)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3 w-3" }),
															" ",
															shortDate(deal.targetCloseDate)
														]
													}),
													isStalled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "mt-2 inline-flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-medium text-warning",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3 w-3" }),
															" Stalled",
															" ",
															daysSince(deal.lastActivityAt),
															"d"
														]
													})
												]
											})]
										})
									}, deal.id);
								}), stageDeals.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-lg border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground",
									children: "Drop a deal here"
								})]
							})]
						}, stage);
					})
				})
			}),
			openDeal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DealSheet, {
				deal: openDeal,
				onOpenChange: (open) => !open && setOpenDealId(null)
			})
		]
	});
}
//#endregion
export { DealsPage as component };

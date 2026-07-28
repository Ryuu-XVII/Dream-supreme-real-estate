import { t as cn } from "./utils-C_uf36nf.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { t as Button } from "./button-PJVP9td7.js";
import { t as Label } from "./label-DBD1bRRP.js";
import { t as ProfileMenu } from "./profile-menu-DpBrj9nJ.js";
import * as React from "react";
import { useState } from "react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { Bell, Building2, Contact2, KanbanSquare, Plus, Search, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
//#region src/components/ui/dialog.tsx
var Dialog = DialogPrimitive.Root;
var DialogTrigger = DialogPrimitive.Trigger;
var DialogPortal = DialogPrimitive.Portal;
var DialogOverlay = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Overlay, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
var DialogContent = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DialogPortal, { children: [/* @__PURE__ */ jsx(DialogOverlay, {}), /* @__PURE__ */ jsxs(DialogPrimitive.Content, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ jsxs(DialogPrimitive.Close, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogPrimitive.Content.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Title, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogPrimitive.Title.displayName;
var DialogDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Description, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
//#endregion
//#region src/routes/dashboard.tsx?tsr-split=component
var NAV = [
	{
		to: "/dashboard/deals",
		label: "Deals",
		icon: KanbanSquare
	},
	{
		to: "/dashboard/properties",
		label: "Properties",
		icon: Building2
	},
	{
		to: "/dashboard/contacts",
		label: "Contacts",
		icon: Contact2
	}
];
function QuickCreate({ label, title }) {
	const [open, setOpen] = useState(false);
	return /* @__PURE__ */ jsxs(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				variant: label.includes("Deal") ? "default" : "secondary",
				children: [
					/* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
					" ",
					label
				]
			})
		}), /* @__PURE__ */ jsxs(DialogContent, { children: [
			/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: title }), /* @__PURE__ */ jsx(DialogDescription, { children: "Capture the essentials — you can enrich the record later." })] }),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "qc-title",
						children: label.includes("Deal") ? "Client name" : "Street address"
					}), /* @__PURE__ */ jsx(Input, {
						id: "qc-title",
						placeholder: label.includes("Deal") ? "e.g. Thabo Mokoena" : "e.g. 12 Maude Street"
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "qc-value",
						children: label.includes("Deal") ? "Deal value (ZAR)" : "Asking price (ZAR)"
					}), /* @__PURE__ */ jsx(Input, {
						id: "qc-value",
						type: "number",
						placeholder: "0"
					})]
				})]
			}),
			/* @__PURE__ */ jsx(DialogFooter, { children: /* @__PURE__ */ jsx(Button, {
				onClick: () => {
					setOpen(false);
					toast.success(`${title} saved`, { description: "Mock record created for this demo." });
				},
				children: "Save"
			}) })
		] })]
	});
}
function DashboardLayout() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen bg-background",
		children: [/* @__PURE__ */ jsxs("aside", {
			className: "hidden w-60 shrink-0 flex-col bg-sidebar p-4 text-sidebar-foreground md:flex",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "mb-8 flex items-center gap-2.5 px-2",
					children: [/* @__PURE__ */ jsx("span", {
						className: "flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-accent",
						children: /* @__PURE__ */ jsx(Building2, { className: "h-5 w-5 text-gold" })
					}), /* @__PURE__ */ jsxs("span", {
						className: "text-sm font-bold leading-tight",
						children: ["Dream Supreme", /* @__PURE__ */ jsx("span", {
							className: "block text-[11px] font-medium uppercase tracking-[0.16em] text-sidebar-foreground/60",
							children: "Workspace"
						})]
					})]
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "space-y-1",
					children: NAV.map(({ to, label, icon: Icon }) => /* @__PURE__ */ jsxs(Link, {
						to,
						className: `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${pathname.startsWith(to) ? "bg-sidebar-accent text-sidebar-primary" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"}`,
						children: [/* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" }), label]
					}, to))
				}),
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "mt-auto rounded-lg px-3 py-2 text-xs text-sidebar-foreground/60 hover:text-sidebar-foreground",
					children: "← View public site"
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ jsxs("header", {
					className: "sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-border bg-card px-4 py-3",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "relative min-w-45 flex-1",
							children: [/* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ jsx(Input, {
								placeholder: "Search deals, properties, contacts…",
								className: "pl-9"
							})]
						}),
						/* @__PURE__ */ jsx(QuickCreate, {
							label: "New Deal",
							title: "New deal"
						}),
						/* @__PURE__ */ jsx(Button, {
							asChild: true,
							size: "sm",
							variant: "secondary",
							children: /* @__PURE__ */ jsxs(Link, {
								to: "/dashboard/properties/new",
								children: [/* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }), " New Property"]
							})
						}),
						/* @__PURE__ */ jsxs(Button, {
							variant: "ghost",
							size: "icon",
							className: "relative",
							"aria-label": "Notifications",
							onClick: () => toast("3 unread notifications", { description: "2 stalled deals · 1 new enquiry" }),
							children: [/* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" }), /* @__PURE__ */ jsx("span", { className: "absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold" })]
						}),
						/* @__PURE__ */ jsx(ProfileMenu, {})
					]
				}),
				/* @__PURE__ */ jsx("nav", {
					className: "flex gap-1 border-b border-border bg-card px-4 py-2 md:hidden",
					children: NAV.map(({ to, label }) => /* @__PURE__ */ jsx(Link, {
						to,
						className: `rounded-md px-3 py-1.5 text-sm font-medium ${pathname.startsWith(to) ? "bg-secondary text-foreground" : "text-muted-foreground"}`,
						children: label
					}, to))
				}),
				/* @__PURE__ */ jsx("main", {
					className: "min-w-0 flex-1 p-4 sm:p-6",
					children: /* @__PURE__ */ jsx(Outlet, {})
				})
			]
		})]
	});
}
//#endregion
export { DashboardLayout as component };

import { n as useAuth } from "./auth--ci1fvQE.js";
import { n as AvatarFallback, t as Avatar } from "./avatar-CiQwCJNR.js";
import { t as Button } from "./button-PJVP9td7.js";
import { n as SiteHeader, t as SiteFooter } from "./site-header-Dz9gR0kv.js";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.js";
import { useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/profile.tsx?tsr-split=component
function getInitials(name) {
	if (!name) return "?";
	return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}
function ProfilePage() {
	const { user, loading, signOut } = useAuth();
	const navigate = useNavigate();
	useEffect(() => {
		if (!loading && !user) navigate({
			to: "/login",
			replace: true
		});
	}, [
		loading,
		user,
		navigate
	]);
	if (loading || !user) return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx("main", {
				className: "mx-auto w-full max-w-3xl flex-1 px-4 py-16 text-sm text-muted-foreground",
				children: "Loading profile…"
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-4",
					children: [/* @__PURE__ */ jsx(Avatar, {
						className: "h-16 w-16",
						children: /* @__PURE__ */ jsx(AvatarFallback, {
							className: "bg-primary text-lg text-primary-foreground",
							children: getInitials(user.name || user.email)
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-2xl font-extrabold tracking-tight text-foreground",
							children: user.name || "Agent"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-muted-foreground",
							children: user.email
						})]
					})]
				}), /* @__PURE__ */ jsxs(Card, {
					className: "mt-8",
					children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, { children: "Account details" }), /* @__PURE__ */ jsx(CardDescription, { children: "Your account is linked to Firebase." })] }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2 sm:col-span-2",
						children: [/* @__PURE__ */ jsx(Button, {
							asChild: true,
							type: "button",
							variant: "secondary",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/dashboard/deals",
								children: "Go to workspace"
							})
						}), /* @__PURE__ */ jsx(Button, {
							type: "button",
							variant: "ghost",
							className: "ml-auto",
							onClick: async () => {
								await signOut();
								navigate({ to: "/" });
							},
							children: "Sign out"
						})]
					}) })]
				})]
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { ProfilePage as component };

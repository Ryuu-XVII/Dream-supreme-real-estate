import { n as useAuth } from "./auth--ci1fvQE.js";
import { t as Input } from "./input-B8Q2ztVi.js";
import { n as TabsList, r as TabsTrigger, t as Tabs } from "./tabs-Cc1SNP8P.js";
import { t as Button } from "./button-PJVP9td7.js";
import { t as Label } from "./label-DBD1bRRP.js";
import { n as SiteHeader, t as SiteFooter } from "./site-header-Dz9gR0kv.js";
import { a as CardTitle, i as CardHeader, n as CardContent, r as CardDescription, t as Card } from "./card-CtX3ithx.js";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
//#region src/routes/login.tsx?tsr-split=component
function LoginPage() {
	const { signIn, signInWithGoogle } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [role, setRole] = useState("user");
	const handleEmailSignIn = async (e) => {
		e.preventDefault();
		if (!email.trim() || !password) return;
		setLoading(true);
		try {
			await signIn(email.trim(), password);
			toast.success("Signed in successfully");
			navigate({ to: "/dashboard" });
		} catch (error) {
			toast.error(error.message || "Failed to sign in");
		} finally {
			setLoading(false);
		}
	};
	const handleGoogleSignIn = async () => {
		setLoading(true);
		try {
			await signInWithGoogle(role);
			toast.success("Signed in with Google successfully");
			navigate({ to: "/dashboard" });
		} catch (error) {
			toast.error(error.message || "Failed to sign in with Google");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col bg-background",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, {}),
			/* @__PURE__ */ jsx("main", {
				className: "mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16",
				children: /* @__PURE__ */ jsxs(Tabs, {
					defaultValue: "user",
					onValueChange: (v) => setRole(v),
					className: "w-full",
					children: [/* @__PURE__ */ jsxs(TabsList, {
						className: "grid w-full grid-cols-2 mb-6",
						children: [/* @__PURE__ */ jsx(TabsTrigger, {
							value: "user",
							children: "Client"
						}), /* @__PURE__ */ jsx(TabsTrigger, {
							value: "agent",
							children: "Agent"
						})]
					}), /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
						className: "text-2xl",
						children: "Welcome back"
					}), /* @__PURE__ */ jsxs(CardDescription, { children: [
						"Log in to your Dream Supreme ",
						role === "agent" ? "agent workspace" : "account",
						"."
					] })] }), /* @__PURE__ */ jsxs(CardContent, { children: [
						/* @__PURE__ */ jsxs("form", {
							className: "space-y-4",
							onSubmit: handleEmailSignIn,
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsx(Label, {
										htmlFor: "email",
										children: "Email"
									}), /* @__PURE__ */ jsx(Input, {
										id: "email",
										type: "email",
										required: true,
										maxLength: 255,
										value: email,
										onChange: (e) => setEmail(e.target.value)
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsx(Label, {
										htmlFor: "password",
										children: "Password"
									}), /* @__PURE__ */ jsxs("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsx(Input, {
											id: "password",
											type: showPassword ? "text" : "password",
											required: true,
											maxLength: 72,
											value: password,
											onChange: (e) => setPassword(e.target.value),
											placeholder: "••••••••"
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
											onClick: () => setShowPassword(!showPassword),
											children: showPassword ? /* @__PURE__ */ jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4" })
										})]
									})]
								}),
								/* @__PURE__ */ jsx(Button, {
									type: "submit",
									className: "w-full",
									disabled: loading,
									children: loading ? "Logging in..." : "Log in"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative my-6",
							children: [/* @__PURE__ */ jsx("div", {
								className: "absolute inset-0 flex items-center",
								children: /* @__PURE__ */ jsx("span", { className: "w-full border-t" })
							}), /* @__PURE__ */ jsx("div", {
								className: "relative flex justify-center text-xs uppercase",
								children: /* @__PURE__ */ jsx("span", {
									className: "bg-card px-2 text-muted-foreground",
									children: "Or continue with"
								})
							})]
						}),
						/* @__PURE__ */ jsxs(Button, {
							type: "button",
							variant: "outline",
							className: "w-full",
							disabled: loading,
							onClick: handleGoogleSignIn,
							children: [/* @__PURE__ */ jsxs("svg", {
								className: "mr-2 h-4 w-4",
								viewBox: "0 0 24 24",
								children: [
									/* @__PURE__ */ jsx("path", {
										d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
										fill: "#4285F4"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
										fill: "#34A853"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
										fill: "#FBBC05"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
										fill: "#EA4335"
									}),
									/* @__PURE__ */ jsx("path", {
										d: "M1 1h22v22H1z",
										fill: "none"
									})
								]
							}), "Google"]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-6 text-center text-sm text-muted-foreground",
							children: [
								"No account yet?",
								" ",
								/* @__PURE__ */ jsx(Link, {
									to: "/register",
									className: "font-semibold text-foreground underline-offset-4 hover:underline",
									children: "Register"
								})
							]
						})
					] })] })]
				})
			}),
			/* @__PURE__ */ jsx(SiteFooter, {})
		]
	});
}
//#endregion
export { LoginPage as component };

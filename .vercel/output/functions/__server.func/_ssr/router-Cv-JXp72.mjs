import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { t as AuthProvider } from "./auth--ci1fvQE.mjs";
import { A as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$12 } from "./properties._id-BfuYLltS.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Cv-JXp72.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var styles_default = "/assets/styles-CDcANpPV.css";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Dream Supreme Properties | Premium SA Real Estate" },
			{
				name: "description",
				content: "Luxury homes for sale and rent across Sandton, Cape Town and Ballito, plus a full deal pipeline workspace for agents."
			},
			{
				property: "og:site_name",
				content: "Dream Supreme Properties"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-right",
			richColors: true
		})]
	});
}
var $$splitComponentImporter$8 = () => import("./routes-DORM3ecQ.mjs");
var Route$10 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({
		meta: [
			{ title: "Dream Supreme Properties | Luxury Homes in SA" },
			{
				name: "description",
				content: "Browse premium homes for sale and to let in Sandton, Camps Bay and Ballito. Find your supreme living space with Dream Supreme Properties."
			},
			{
				property: "og:title",
				content: "Dream Supreme Properties | Luxury Homes in SA"
			},
			{
				property: "og:description",
				content: "Premium South African property sales and rentals, curated by expert agents."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "/"
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}]
	})
});
var $$splitComponentImporter$7 = () => import("./dashboard-_esxY3wn.mjs");
var Route$9 = createFileRoute("/dashboard")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [
		{ title: "Agent Workspace | Dream Supreme Properties" },
		{
			name: "description",
			content: "Deal pipeline, property inventory and contacts for Dream Supreme agents."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] })
});
var $$splitComponentImporter$6 = () => import("./login-DIBKvcED.mjs");
var Route$8 = createFileRoute("/login")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [{ title: "Log in | Dream Supreme Properties" }, {
		name: "description",
		content: "Sign in to your Dream Supreme Properties account."
	}] })
});
var $$splitComponentImporter$5 = () => import("./profile-B3IQDPCa.mjs");
var Route$7 = createFileRoute("/profile")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./register-BLLIXBIB.mjs");
var Route$6 = createFileRoute("/register")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "Register | Dream Supreme Properties" }, {
		name: "description",
		content: "Create an account."
	}] })
});
var prop_1_default = "/assets/prop-1-Dq-0s0Nz.jpg";
var prop_2_default = "/assets/prop-2-IG-C6PSq.jpg";
var prop_3_default = "/assets/prop-3-B-1Igla1.jpg";
var prop_4_default = "/assets/prop-4-D6qTIiyZ.jpg";
var prop_5_default = "/assets/prop-5-vuQ2Ohnm.jpg";
var prop_6_default = "/assets/prop-6-2rlSAZDI.jpg";
var PROPERTIES = [
	{
		id: "sandton-skyline-penthouse",
		title: "Skyline Penthouse, Sandton Central",
		address: "12 Maude Street, Sandton Central",
		suburb: "Sandton Central",
		city: "Johannesburg",
		listingType: "Sale",
		status: "Available",
		price: 125e5,
		beds: 4,
		baths: 4,
		sqm: 420,
		image: prop_1_default,
		gallery: [
			prop_1_default,
			prop_4_default,
			prop_6_default
		],
		description: "A rare full-floor penthouse above Sandton Central with panoramic city views, private lift access and a wrap-around entertainment terrace. Finished with Italian joinery, gas fireplace and staff quarters.",
		amenities: [
			"Private lift access",
			"24/7 concierge & biometric security",
			"4 secure basement bays",
			"Rooftop pool & gym",
			"Backup power & water",
			"Fibre ready",
			"Gas fireplace",
			"Staff accommodation"
		],
		featured: true
	},
	{
		id: "camps-bay-ocean-villa",
		title: "Ocean Terrace Villa, Camps Bay",
		address: "8 Theresa Avenue, Camps Bay",
		suburb: "Camps Bay",
		city: "Cape Town",
		listingType: "Sale",
		status: "Under Offer",
		price: 249e5,
		beds: 5,
		baths: 5,
		sqm: 610,
		image: prop_2_default,
		gallery: [
			prop_2_default,
			prop_4_default,
			prop_3_default
		],
		description: "Architect-designed Atlantic Seaboard villa with uninterrupted ocean and mountain views, infinity pool and seamless indoor-outdoor living across three levels.",
		amenities: [
			"Infinity pool",
			"Sea & mountain views",
			"Home cinema",
			"Wine cellar",
			"Solar & inverter system",
			"Double garage",
			"Underfloor heating",
			"Landscaped garden"
		],
		featured: true
	},
	{
		id: "ballito-beach-house",
		title: "Palm Grove Beach House, Ballito",
		address: "22 Compensation Beach Road, Ballito",
		suburb: "Ballito",
		city: "KwaZulu-Natal",
		listingType: "Sale",
		status: "Available",
		price: 875e4,
		beds: 4,
		baths: 3,
		sqm: 380,
		image: prop_3_default,
		gallery: [
			prop_3_default,
			prop_4_default,
			prop_2_default
		],
		description: "Steps from the beach in a secure Ballito estate. Open-plan living opens onto a sun-drenched pool deck framed by mature palms.",
		amenities: [
			"Beach access",
			"Swimming pool",
			"Estate security",
			"Braai patio",
			"Borehole",
			"Pet friendly",
			"Air conditioning",
			"Guest cottage"
		],
		featured: true
	},
	{
		id: "morningside-family-home",
		title: "Garden Family Home, Morningside",
		address: "45 Rivonia Road, Morningside",
		suburb: "Morningside",
		city: "Johannesburg",
		listingType: "Sale",
		status: "Available",
		price: 645e4,
		beds: 4,
		baths: 3,
		sqm: 340,
		image: prop_4_default,
		gallery: [
			prop_4_default,
			prop_5_default,
			prop_1_default
		],
		description: "Warm north-facing family home with vaulted ceilings, a study and a private garden in a sought-after Morningside pocket.",
		amenities: [
			"North facing",
			"Study",
			"Fireplace",
			"Double garage",
			"Electric fence",
			"Irrigation system",
			"Solar geyser",
			"Play area"
		],
		featured: false
	},
	{
		id: "bryanston-townhouse-rental",
		title: "Modern Townhouse, Bryanston",
		address: "9 Ballyclare Drive, Bryanston",
		suburb: "Bryanston",
		city: "Johannesburg",
		listingType: "Rental",
		status: "Rented",
		price: 24500,
		beds: 3,
		baths: 2,
		sqm: 195,
		image: prop_5_default,
		gallery: [prop_5_default, prop_4_default],
		description: "Low-maintenance duplex in a boutique complex with communal gardens, ideal for professionals working in Sandton.",
		amenities: [
			"Complex security",
			"Communal garden",
			"Two carports",
			"Fibre included",
			"Pet friendly",
			"Prepaid electricity"
		],
		featured: false
	},
	{
		id: "de-waterkant-loft",
		title: "City Loft, De Waterkant",
		address: "31 Napier Street, De Waterkant",
		suburb: "De Waterkant",
		city: "Cape Town",
		listingType: "Rental",
		status: "Available",
		price: 32e3,
		beds: 2,
		baths: 2,
		sqm: 128,
		image: prop_6_default,
		gallery: [prop_6_default, prop_4_default],
		description: "Double-volume loft in the heart of De Waterkant with exposed brick, Table Mountain glimpses and secure parking.",
		amenities: [
			"Furnished option",
			"Secure parking",
			"Rooftop deck",
			"Walk to V&A Waterfront",
			"Air conditioning",
			"Backup power"
		],
		featured: true
	}
];
var iso = (daysAgo) => (/* @__PURE__ */ new Date(Date.now() - daysAgo * 864e5)).toISOString();
var future = (days) => new Date(Date.now() + days * 864e5).toISOString();
future(45), iso(2), iso(2), iso(6), future(70), iso(19), iso(19), future(30), iso(1), iso(1), future(90), iso(4), iso(4), future(14), iso(3), iso(3), future(7), iso(21), iso(21), future(21), iso(5), iso(5), future(3), iso(2), iso(2);
var BASE_URL = "";
var Route$5 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = [
		`<?xml version="1.0" encoding="UTF-8"?>`,
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
		...[{
			path: "/",
			changefreq: "daily",
			priority: "1.0"
		}, ...PROPERTIES.map((p) => ({
			path: `/properties/${p.id}`,
			changefreq: "weekly",
			priority: "0.8"
		}))].map((e) => [
			`  <url>`,
			`    <loc>${BASE_URL}${e.path}</loc>`,
			e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
			e.priority ? `    <priority>${e.priority}</priority>` : null,
			`  </url>`
		].filter(Boolean).join("\n")),
		`</urlset>`
	].join("\n");
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var Route$4 = createFileRoute("/dashboard/")({ beforeLoad: () => {
	throw redirect({ to: "/dashboard/deals" });
} });
var $$splitComponentImporter$3 = () => import("./dashboard.contacts-Bk6ZlEW3.mjs");
var Route$3 = createFileRoute("/dashboard/contacts")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./dashboard.deals-C5FJ4Lsf.mjs");
var Route$2 = createFileRoute("/dashboard/deals")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./dashboard.properties-C9CIjpcC.mjs");
var Route$1 = createFileRoute("/dashboard/properties")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./dashboard.properties.new-CO5_X8pF.mjs");
var Route = createFileRoute("/dashboard/properties/new")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var DashboardRoute = Route$9.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => Route$11
});
var LoginRoute = Route$8.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$11
});
var ProfileRoute = Route$7.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$11
});
var RegisterRoute = Route$6.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$11
});
var SitemapDotxmlRoute = Route$5.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$11
});
var DashboardIndexRoute = Route$4.update({
	id: "/",
	path: "/",
	getParentRoute: () => DashboardRoute
});
var DashboardContactsRoute = Route$3.update({
	id: "/contacts",
	path: "/contacts",
	getParentRoute: () => DashboardRoute
});
var DashboardDealsRoute = Route$2.update({
	id: "/deals",
	path: "/deals",
	getParentRoute: () => DashboardRoute
});
var DashboardPropertiesRoute = Route$1.update({
	id: "/properties",
	path: "/properties",
	getParentRoute: () => DashboardRoute
});
var PropertiesIdRoute = Route$12.update({
	id: "/properties/$id",
	path: "/properties/$id",
	getParentRoute: () => Route$11
});
var DashboardPropertiesRouteChildren = { DashboardPropertiesNewRoute: Route.update({
	id: "/new",
	path: "/new",
	getParentRoute: () => DashboardPropertiesRoute
}) };
var DashboardRouteChildren = {
	DashboardContactsRoute,
	DashboardDealsRoute,
	DashboardPropertiesRoute: DashboardPropertiesRoute._addFileChildren(DashboardPropertiesRouteChildren),
	DashboardIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	DashboardRoute: DashboardRoute._addFileChildren(DashboardRouteChildren),
	LoginRoute,
	ProfileRoute,
	RegisterRoute,
	SitemapDotxmlRoute,
	PropertiesIdRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };

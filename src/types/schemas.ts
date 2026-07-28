import { z } from "zod";

export const propertySchema = z.object({
  referenceNumber: z.string().optional(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().optional(),
  type: z.enum(["apartment", "house", "townhouse", "land", "farm", "commercial"]),
  listingType: z.enum(["sale", "rental"]),
  status: z.enum(["available", "under_offer", "rented", "sold", "off_market"]),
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
      rating: z.string().optional(),
    })).default([]),
    coordinates: z.object({
      latitude: z.number(),
      longitude: z.number()
    }).optional()
  }),

  // Advanced Insights
  energyEfficiencyRating: z.string().optional(),
  availableFrom: z.string().optional(), // ISO date

  // Core Metrics
  bedrooms: z.number().int().nonnegative(),
  bathrooms: z.number().int().nonnegative(),
  garages: z.number().int().nonnegative().default(0),
  coveredParking: z.number().int().nonnegative().default(0),
  openParking: z.number().int().nonnegative().default(0),
  sizeSqm: z.number().positive().optional(),
  erfSizeSqm: z.number().positive().optional(),

  // Pricing
  listingPrice: z.number().nonnegative().optional(),
  rentAmount: z.number().nonnegative().optional(),

  financials: z.object({
    depositAmount: z.number().nonnegative().optional(),
    ratesAndTaxes: z.number().nonnegative().optional(),
    levies: z.number().nonnegative().optional(),
    bodyCorporateLevy: z.number().nonnegative().optional(),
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
    petPolicy: z.enum(["Yes", "No", "Subject to Approval"]).default("Subject to Approval")
  }),

  media: z.object({
    thumbnailUrl: z.string().url().optional(),
    photoUrls: z.array(z.string().url()).default([]),
    matterportUrl: z.string().url().optional(),
    youtubeUrl: z.string().url().optional(),
    floorPlanUrl: z.string().url().optional(),
    virtualTourUrl: z.string().url().optional(),
  }),

  agentId: z.string().min(1),
  virtualPhoneProxy: z.string().optional()
}).refine(data => {
  if (data.listingType === 'sale' && !data.listingPrice) return false;
  if (data.listingType === 'rental' && !data.rentAmount) return false;
  return true;
}, {
  message: "Appropriate pricing must be set based on listing type",
  path: ["listingPrice"]
}).refine(data => {
  // Require at least floor size OR erf size
  return !!(data.sizeSqm || data.erfSizeSqm);
}, {
  message: "Either Floor Size or Erf Size must be provided",
  path: ["sizeSqm"]
});

export type PropertyFormData = z.infer<typeof propertySchema>;

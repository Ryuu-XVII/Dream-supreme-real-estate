import { useState, useEffect } from "react";
import type { SchoolRating } from "@/types/models";

export interface SuburbInsights {
  suburbName: string;
  averagePrice: number;
  priceGrowth1Yr: number;
  priceGrowth5Yr: number;
  demographics: {
    youngProfessionals: number; // percentage
    families: number; // percentage
    retirees: number; // percentage
  };
  nearbySchools: SchoolRating[];
}

// FUTURE PROOFING:
// In the future, swap out the implementation of this hook to call a real API
// like Lightstone Property API or PropStats to fetch live suburb data.
// For now, it returns static realistic mock data based on the suburb name.

export function useSuburbInsights(suburbName?: string) {
  const [data, setData] = useState<SuburbInsights | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!suburbName) return;
    
    setLoading(true);
    
    // Simulate network request
    const timer = setTimeout(() => {
      // Generate deterministic mock data based on suburb string length for variety
      const len = suburbName.length;
      
      setData({
        suburbName,
        averagePrice: 1500000 + (len * 250000),
        priceGrowth1Yr: 2.5 + (len % 5),
        priceGrowth5Yr: 15.0 + (len % 10),
        demographics: {
          youngProfessionals: 30 + (len % 20),
          families: 50 - (len % 10),
          retirees: 20 - (len % 5),
        },
        nearbySchools: [
          { name: `${suburbName} Primary School`, distance: "1.2 km", rating: "4.5/5" },
          { name: `${suburbName} High School`, distance: "2.5 km", rating: "4.2/5" },
          { name: "St. John's Academy", distance: "4.0 km", rating: "4.8/5" },
        ]
      });
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [suburbName]);

  return { data, loading };
}

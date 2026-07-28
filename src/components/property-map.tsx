import { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Link } from "@tanstack/react-router";
import type { Property } from "@/types/models";
import { zar } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

// Fix Leaflet's default icon path issues with Webpack/Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash;
}

export function PropertyMap({ properties }: { properties: Property[] }) {
  // Center roughly on Johannesburg/Sandton
  const defaultCenter: [number, number] = [-26.1076, 28.0567];
  
  // Calculate center based on properties if available
  const center = useMemo(() => {
    if (properties.length === 0) return defaultCenter;
    let sumLat = 0, sumLng = 0, count = 0;
    
    properties.forEach(p => {
      if (p.location?.coordinates) {
        sumLat += p.location.coordinates.latitude;
        sumLng += p.location.coordinates.longitude;
        count++;
      }
    });
    
    if (count > 0) {
      return [sumLat / count, sumLng / count] as [number, number];
    }
    return defaultCenter;
  }, [properties]);

  return (
    <div className="h-[600px] w-full rounded-2xl overflow-hidden shadow-lg border border-border relative z-0">
      <MapContainer 
        center={center} 
        zoom={12} 
        scrollWheelZoom={false} 
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map(property => {
          let lat = property.location?.coordinates?.latitude;
          let lng = property.location?.coordinates?.longitude;
          
          // If no coordinates, mock them around Sandton based on property ID
          if (!lat || !lng) {
            const hash = hashString(property.id || property.title);
            lat = -26.1076 + ((hash % 100) / 10000);
            lng = 28.0567 + (((hash >> 8) % 100) / 10000);
          }

          return (
            <Marker key={property.id} position={[lat, lng]}>
              <Popup className="property-popup p-0 m-0">
                <Link to="/properties/$id" params={{ id: property.id! }} className="block w-56 no-underline text-foreground">
                  <div className="aspect-video w-full rounded-t-md overflow-hidden bg-muted mb-2">
                    <img 
                      src={property.media?.thumbnailUrl || property.media?.photoUrls?.[0] || "/placeholder.jpg"} 
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 pb-3">
                    <div className="flex gap-1 mb-2">
                      <Badge variant="secondary" className="text-[10px] uppercase">{property.listingType}</Badge>
                      {property.status !== 'available' && (
                        <Badge variant="outline" className="text-[10px] uppercase">{property.status.replace("_", " ")}</Badge>
                      )}
                    </div>
                    <p className="font-bold text-lg mb-1">{zar(property.listingPrice || property.rentAmount || 0)}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{property.title}</p>
                  </div>
                </Link>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

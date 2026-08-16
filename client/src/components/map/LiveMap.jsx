import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  CircleMarker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Default Mangalam College location
const DEFAULT_CENTER = [9.57, 76.52];

// Move map when live bus location changes
const MapUpdater = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (
      position &&
      Array.isArray(position) &&
      position.length === 2 &&
      typeof position[0] === "number" &&
      typeof position[1] === "number"
    ) {
      map.setView(position, 15);
    }
  }, [position, map]);

  return null;
};

const LiveMap = ({ position, route }) => {
  const hasBusLocation =
    position &&
    Array.isArray(position) &&
    position.length === 2 &&
    typeof position[0] === "number" &&
    typeof position[1] === "number";

  // Convert route stops into Leaflet coordinates
  const routeStops =
    route?.stops
      ?.filter(
        (stop) =>
          typeof stop.latitude === "number" &&
          typeof stop.longitude === "number"
      )
      .map((stop) => [stop.latitude, stop.longitude]) || [];

  return (
    <MapContainer
      center={hasBusLocation ? position : DEFAULT_CENTER}
      zoom={15}
      scrollWheelZoom={true}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapUpdater position={position} />

      {/* Route path */}
      {routeStops.length >= 2 && (
        <Polyline
          positions={routeStops}
          pathOptions={{
            weight: 5,
            opacity: 0.7,
          }}
        />
      )}

      {/* Route stops */}
      {route?.stops?.map((stop, index) => {
        if (
          typeof stop.latitude !== "number" ||
          typeof stop.longitude !== "number"
        ) {
          return null;
        }

        return (
          <CircleMarker
            key={`${stop.name}-${index}`}
            center={[stop.latitude, stop.longitude]}
            radius={7}
            pathOptions={{
              fillOpacity: 1,
              weight: 2,
            }}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">
                  Stop {index + 1}
                </p>

                <p className="mt-1 text-gray-700">
                  {stop.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {stop.latitude.toFixed(6)},{" "}
                  {stop.longitude.toFixed(6)}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}

      {/* Live bus marker */}
      {hasBusLocation && (
        <Marker position={position}>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">🚌 Campus Bus</p>

              <p className="mt-1 text-gray-600">
                Live location
              </p>

              {route?.routeName && (
                <p className="mt-1 text-xs text-gray-600">
                  Route: {route.routeName}
                </p>
              )}

              <p className="mt-1 text-xs text-gray-500">
                Latitude: {position[0].toFixed(6)}
              </p>

              <p className="text-xs text-gray-500">
                Longitude: {position[1].toFixed(6)}
              </p>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
};

export default LiveMap;
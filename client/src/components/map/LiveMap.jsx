import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { busStops } from "../../data/busData";
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function LiveMap() {

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentIndex((prev) => {

        if (prev === busStops.length - 1)
          return 0;

        return prev + 1;

      });

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-xl">
      <MapContainer
        center={busStops[0].position}
        zoom={15}
        className="h-full w-full"
      >

        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={busStops[currentIndex].position}>
          <Popup>
            🚌 Campus Bus <br />
            {busStops[currentIndex].name}
          </Popup>
        </Marker>

      </MapContainer>

    </div>

  );
}

export default LiveMap;
"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/data/site";
export default function StoreMap() {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <iframe
      className="map-frame"
      title="Google Maps search for Nettur Opticals, Thalassery"
      src={`https://maps.google.com/maps?q=${encodeURIComponent("Nettur Opticals City Tower Thalassery Kerala 670101")}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  ) : (
    <div className="map-placeholder">
      <MapPin size={32} strokeWidth={1.2} />
      <h2>Find your way to Nettur.</h2>
      <p>{site.address}</p>
      <p>
        Load the map to connect to Google Maps. Google may receive your IP
        address and browser information.
      </p>
      <div className="button-row">
        <button className="button" onClick={() => setLoaded(true)}>
          Load interactive map
        </button>
        <a
          className="underlined"
          href={site.maps}
          target="_blank"
          rel="noreferrer"
        >
          Open directions
        </a>
      </div>
    </div>
  );
}

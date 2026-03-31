import React, { useState, useEffect } from "react";
import { ZoneCard } from "@/components/zones/ZoneCard";

export const Dashboard = () => {

  const [zones, setZones] = useState<any[]>([]);

  useEffect(() => {

    const ws = new WebSocket("wss://zoneflowserver2.onrender.com");

    ws.onopen = () => {
      console.log("WebSocket Connected");
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "zones_update") {
        const updatedZones = Object.values(data.zones);
        setZones(updatedZones);
      }
    };

    ws.onerror = (err) => {
      console.log("WebSocket Error:", err);
    };

    ws.onclose = () => {
      console.log("WebSocket Closed");
    };

    return () => ws.close();

  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {zones.map((zone) => (
        <ZoneCard key={zone.id} zone={zone} />
      ))}
    </div>
  );
};

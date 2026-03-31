import React from "react";

export const ZoneCard = ({ zone }: any) => {

  const toggleZone = async () => {

    await fetch("https://zoneflowserver2.onrender.com/control", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ zoneId: zone.id }),
    });

  };

  return (
    <div className="p-6 border rounded-xl shadow">

      <h3 className="text-lg font-bold">{zone.id}</h3>

      <p className="mt-2">
        Status:
        <span className={zone.status ? "text-green-600 ml-2" : "text-red-600 ml-2"}>
          {zone.status ? "ON" : "OFF"}
        </span>
      </p>

      <button
        onClick={toggleZone}
        className={`mt-4 px-4 py-2 rounded text-white ${
          zone.status ? "bg-green-600" : "bg-red-600"
        }`}
      >
        {zone.status ? "Turn OFF" : "Turn ON"}
      </button>

    </div>
  );
};

"use client";

import { useState, useEffect } from "react";
import { fetchActiveServices, getFallbackNormalizedServices } from "./servicesApi";

export function useDatabaseServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadServices = (force = false) => {
      fetchActiveServices({ force })
        .then((list) => {
          if (active) {
            setServices(list);
          }
        })
        .catch((err) => {
          console.warn("Failed to load services from database:", err);
          if (active) {
            setServices((prev) => (prev.length === 0 ? getFallbackNormalizedServices() : prev));
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    };

    loadServices(false);
    const handleRefresh = () => loadServices(true);
    window.addEventListener("clearora_services_updated", handleRefresh);

    return () => {
      active = false;
      window.removeEventListener("clearora_services_updated", handleRefresh);
    };
  }, []);

  return { services, loading };
}

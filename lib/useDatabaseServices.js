"use client";

import { useState, useEffect } from "react";
import { fetchActiveServices, getFallbackNormalizedServices } from "./servicesApi";

export function useDatabaseServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchActiveServices()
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
    return () => {
      active = false;
    };
  }, []);

  return { services, loading };
}

/**
 * Builds a clean address_details string for quote and booking submissions
 * from optional street address, city, and postal code inputs.
 */
export function buildAddressDetails(streetAddress = "", city = "", postalCode = "") {
  const cleanStreet = String(streetAddress || "").trim();
  const cleanCity = String(city || "").trim();
  const validCity = cleanCity && cleanCity.toLowerCase() !== "cities" ? cleanCity : "";
  const cleanPostal = String(postalCode || "").trim();

  if (cleanStreet && validCity) {
    return cleanStreet.toLowerCase().includes(validCity.toLowerCase())
      ? cleanStreet
      : `${cleanStreet}, ${validCity}`;
  }
  if (cleanStreet) {
    return cleanStreet;
  }
  if (validCity && cleanPostal) {
    return validCity.toLowerCase() === cleanPostal.toLowerCase()
      ? validCity
      : `${validCity} (${cleanPostal})`;
  }
  return validCity || cleanPostal || "";
}

/**
 * Formats a database Address record for readable display in Admin tables.
 */
export function formatAddressParts(address) {
  if (!address) {
    return { propertyType: "", formattedAddress: "" };
  }

  const propertyType = String(address.property_type || "").trim();
  const details = String(address.address_details || "").trim();
  const postal = String(address.postal_code || "").trim();

  let formattedAddress = "";
  if (details && postal) {
    formattedAddress = details.toLowerCase().includes(postal.toLowerCase())
      ? details
      : `${details}, ${postal}`;
  } else {
    formattedAddress = details || postal;
  }

  return { propertyType, formattedAddress };
}

/**
 * Deduplicates and formats an array of Address records for display in Admin Customer lists.
 */
export function formatUniqueAddresses(addresses) {
  if (!Array.isArray(addresses) || addresses.length === 0) return [];
  const seen = new Set();
  const result = [];
  for (const addr of addresses) {
    const parts = formatAddressParts(addr);
    if (!parts.formattedAddress) continue;
    const key = `${parts.propertyType.toLowerCase()}|${parts.formattedAddress.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(parts);
    }
  }
  return result;
}

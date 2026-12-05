/**
 * Helper functions for Afghanistan province data
 */
import { AFGHANISTAN_PROVINCES } from './afghanistanProvinces';

/**
 * Format area selection as a human-readable label
 * @param {Object} areaObj - { provinceId, districtId, areaId }
 * @param {string} lang - 'en' | 'fa'
 * @returns {string} Formatted label like "Shahr-e-Naw, Kabul" or "شهر نو، کابل"
 */
export function formatAreaLabel(areaObj, lang = 'en') {
  if (!areaObj || !areaObj.provinceId) return '';

  const province = AFGHANISTAN_PROVINCES.find((p) => p.id === areaObj.provinceId);
  if (!province) return '';

  const provinceName = lang === 'fa' ? province.name.prs : province.name.en;

  if (!areaObj.districtId) {
    return provinceName;
  }

  const district = province.districts.find((d) => d.id === areaObj.districtId);
  if (!district) return provinceName;

  if (!areaObj.areaId) {
    const districtName = lang === 'fa' ? district.name.prs : district.name.en;
    return `${districtName}، ${provinceName}`;
  }

  const area = district.areas.find((a) => a.id === areaObj.areaId);
  if (!area) {
    const districtName = lang === 'fa' ? district.name.prs : district.name.en;
    return `${districtName}، ${provinceName}`;
  }

  const areaName = lang === 'fa' ? area.name.prs : area.name.en;
  return `${areaName}، ${provinceName}`;
}

/**
 * Migrate old area format to new format
 * @param {string|Object} oldArea - old area string or object
 * @returns {Object|null} New area object { provinceId, districtId, areaId }
 */
export function migrateOldArea(oldArea) {
  if (typeof oldArea !== 'string') return null;

  // Simple mapping for most common legacy areas
  const legacyMap = {
    'Shahr-e-Naw': { provinceId: 'kabul', districtId: 'kabul-district-4', areaId: 'shahr-e-naw' },
    'شهر نو': { provinceId: 'kabul', districtId: 'kabul-district-4', areaId: 'shahr-e-naw' },
    'Herat': { provinceId: 'herat', districtId: 'herat-city', areaId: 'qala-e-naw' },
    'Mazar-i-Sharif': { provinceId: 'mazar', districtId: 'mazar-city', areaId: 'shahre-mazar' },
    'Kandahar': { provinceId: 'kandahar', districtId: 'kandahar-city', areaId: 'mirwais-mina' },
  };

  return legacyMap[oldArea] || { provinceId: 'kabul', districtId: 'kabul-district-4', areaId: 'shahr-e-naw' };
}

/**
 * Find nearest area based on GPS coordinates
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Object} Area object { provinceId, districtId, areaId }
 */
export function findNearestArea(lat, lng) {
  // Approximate coordinates for major cities
  const LOCATION_MAP = [
    { provinceId: 'kabul', districtId: 'kabul-district-4', areaId: 'shahr-e-naw', lat: 34.5260, lng: 69.1781 },
    { provinceId: 'herat', districtId: 'herat-city', areaId: 'qala-e-naw', lat: 34.3482, lng: 62.2041 },
    { provinceId: 'kandahar', districtId: 'kandahar-city', areaId: 'mirwais-mina', lat: 31.6289, lng: 65.7372 },
    { provinceId: 'mazar', districtId: 'mazar-city', areaId: 'shahre-mazar', lat: 36.7069, lng: 67.1100 },
    { provinceId: 'nangarhar', districtId: 'jalalabad', areaId: 'nahia-1', lat: 34.4415, lng: 70.4361 },
  ];

  let best = LOCATION_MAP[0];
  let minDist = Infinity;

  for (const loc of LOCATION_MAP) {
    const d = Math.sqrt((lat - loc.lat) ** 2 + (lng - loc.lng) ** 2);
    if (d < minDist) {
      minDist = d;
      best = loc;
    }
  }

  return {
    provinceId: best.provinceId,
    districtId: best.districtId,
    areaId: best.areaId,
  };
}

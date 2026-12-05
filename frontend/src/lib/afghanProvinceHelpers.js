/**
 * Helper functions for Afghanistan province data (Official Open Admin Data)
 */
import { AFGHANISTAN_PROVINCES } from './afghanistanProvincesOfficial';

/**
 * Format area selection as a human-readable label
 * @param {Object} areaObj - { provinceId, districtId }
 * @param {string} lang - 'en' | 'fa'
 * @returns {string} Formatted label like "Kabul City, Kabul" or "شهر کابل، کابل"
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

  const districtName = lang === 'fa' ? district.name.prs : district.name.en;
  return `${districtName}، ${provinceName}`;
}

/**
 * Migrate old area format to new format
 * @param {string|Object} oldArea - old area string or object
 * @returns {Object|null} New area object { provinceId, districtId }
 */
export function migrateOldArea(oldArea) {
  if (typeof oldArea !== 'string') return null;

  // Simple mapping for most common legacy areas
  const legacyMap = {
    'Shahr-e-Naw': { provinceId: 'AF01', districtId: 'AF0101' },
    'شهر نو': { provinceId: 'AF01', districtId: 'AF0101' },
    'Herat': { provinceId: 'AF32', districtId: 'AF3201' },
    'Mazar-i-Sharif': { provinceId: 'AF21', districtId: 'AF2101' },
    'Kandahar': { provinceId: 'AF27', districtId: 'AF2701' },
  };

  return legacyMap[oldArea] || { provinceId: 'AF01', districtId: 'AF0101' };
}

/**
 * Find nearest area based on GPS coordinates
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Object} Area object { provinceId, districtId }
 */
export function findNearestArea(lat, lng) {
  // Approximate coordinates for major provincial capitals
  const LOCATION_MAP = [
    { provinceId: 'AF01', districtId: 'AF0101', lat: 34.555, lng: 69.335 }, // Kabul
    { provinceId: 'AF32', districtId: 'AF3201', lat: 34.197, lng: 62.131 }, // Herat
    { provinceId: 'AF27', districtId: 'AF2701', lat: 31.045, lng: 65.71 },  // Kandahar
    { provinceId: 'AF21', districtId: 'AF2101', lat: 36.67, lng: 67.078 },  // Balkh/Mazar
    { provinceId: 'AF06', districtId: 'AF0601', lat: 34.274, lng: 70.476 }, // Nangarhar/Jalalabad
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
  };
}

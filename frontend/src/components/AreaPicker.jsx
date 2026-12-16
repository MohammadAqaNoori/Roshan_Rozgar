/**
 * AreaPicker — three-step Province → District → Area selector
 * for all 34 provinces of Afghanistan
 *
 * Props:
 *   lang        'en' | 'fa'
 *   value       current area object  { provinceId, districtId, areaId }
 *   onChange    (areaObj) => void
 */
import { useState, useMemo } from 'react';
import { Icon } from '../lib/icons';
import { tr, toPersiDigits } from '../lib/i18n';
import { AFGHANISTAN_PROVINCES } from '../lib/afghanistanProvincesOfficial';

export function AreaPicker({ lang, value, onChange }) {
  const isFa = lang === 'fa';
  const s    = (key, vars) => tr(lang, key, vars);
  const num  = (n) => isFa ? toPersiDigits(n) : String(n);

  // Track which province, district, and place are selected for navigation
  const [activeProvince, setActiveProvince] = useState(null);
  const [activeDistrict, setActiveDistrict] = useState(null);

  const [query, setQuery] = useState('');
  const [showProvinces, setShowProvinces] = useState(false);

  // ── helpers ────────────────────────────────────────────────────────────────
  const provinceName = (p) => isFa ? p.name.prs : p.name.en;
  const districtName = (d) => isFa ? d.name.prs : d.name.en;
  const placeName    = (a) => isFa ? a.name.prs : a.name.en;

  const isSelectedPlace = (provinceId, districtId, placeId) =>
    value?.provinceId === provinceId &&
    value?.districtId === districtId &&
    value?.placeId === placeId;

  // ── search filter ──────────────────────────────────────────────────────────
  const q = query.trim().toLowerCase();

  const filteredProvinces = useMemo(() => {
    if (!q) return AFGHANISTAN_PROVINCES;
    return AFGHANISTAN_PROVINCES.filter((p) => {
      return (
        p.name.en.toLowerCase().includes(q) ||
        p.name.prs.includes(q)
      );
    });
  }, [q]);

  // ── select handlers ────────────────────────────────────────────────────────
  const pickProvince = (province) => {
    setActiveProvince(province);
    setActiveDistrict(null);
    setQuery('');
  };

  const pickDistrict = (district) => {
    setActiveDistrict(district);
    setQuery('');
  };

  const pickPlace = (place) => {
    // Place is the final selection
    if (activeProvince && activeDistrict) {
      onChange({
        provinceId: activeProvince.id,
        districtId: activeDistrict.id,
        placeId: place.id,
      });
    }
  };

  const goBackToProvinces = () => {
    setActiveProvince(null);
    setActiveDistrict(null);
    setQuery('');
    setShowProvinces(false);
  };

  const goBackToDistricts = () => {
    setActiveDistrict(null);
    setQuery('');
  };

  // ── render ─────────────────────────────────────────────────────────────────
  return (
    <div className="area-picker">

      {/* ── Search box (only on province view) ───────────────────────────── */}
      {!activeProvince && (
        <div className="searchbar" style={{ marginTop: 14 }}>
          <Icon name="search" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowProvinces(true);
            }}
            onFocus={() => setShowProvinces(true)}
            placeholder={s('search-province')}
            aria-label={s('search-province')}
            dir={isFa ? 'rtl' : 'ltr'}
          />
          {query && (
            <button
              className="icon-btn"
              style={{ width: 36, height: 36 }}
              onClick={() => {
                setQuery('');
                setShowProvinces(false);
              }}
              aria-label="Clear search"
            >
              <Icon name="x" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* ── Step 1: Province selection ────────────────────────────────────── */}
      {!activeProvince && showProvinces && (
        <div style={{ marginTop: 18 }}>
          <p className="eyebrow" style={{ marginBottom: 10 }}>
            {s('select-province')}
          </p>
          <p className="xs muted" style={{ marginBottom: 12 }}>
            {s('all-34-provinces')}
          </p>

          <div className="province-list">
            {filteredProvinces.map((province) => {
              const isProvinceSel = value?.provinceId === province.id;
              return (
                <button
                  key={province.id}
                  className={`province-list-item${isProvinceSel ? ' province-list-item-sel' : ''}`}
                  aria-pressed={isProvinceSel}
                  onClick={() => pickProvince(province)}
                >
                  {provinceName(province)}
                </button>
              );
            })}

            {filteredProvinces.length === 0 && (
              <p className="muted small" style={{ padding: 12 }}>
                {isFa ? 'نتیجه‌ای یافت نشد.' : 'No results found.'}
              </p>
            )}
          </div>
        </div>
      )}

      {/* ── Step 2: District selection ─────────────────────────────────────── */}
      {activeProvince && !activeDistrict && (
        <div style={{ marginTop: 18 }}>
          <button
            className="btn btn-outline btn-sm"
            style={{ marginBottom: 14 }}
            onClick={goBackToProvinces}
          >
            <Icon name="arrowL" className="flip" aria-hidden="true" />
            {s('back-to-provinces')}
          </button>

          <p className="eyebrow" style={{ marginBottom: 10 }}>
            {provinceName(activeProvince)}
          </p>
          <p className="xs muted" style={{ marginBottom: 12 }}>
            {s('select-district')}
          </p>

          <div className="province-list">
            {activeProvince.districts.map((district) => {
              const sel = value?.provinceId === activeProvince.id && value?.districtId === district.id;
              return (
                <button
                  key={district.id}
                  className={`province-list-item${sel ? ' province-list-item-sel' : ''}`}
                  aria-pressed={sel}
                  onClick={() => pickDistrict(district)}
                >
                  {districtName(district)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Step 3: Place/Neighborhood selection ──────────────────────────── */}
      {activeProvince && activeDistrict && (
        <div style={{ marginTop: 18 }}>
          <button
            className="btn btn-outline btn-sm"
            style={{ marginBottom: 14 }}
            onClick={goBackToDistricts}
          >
            <Icon name="arrowL" className="flip" aria-hidden="true" />
            {s('back-to-districts') || (isFa ? 'بازگشت به ولسوالی‌ها' : 'Back to Districts')}
          </button>

          <p className="eyebrow" style={{ marginBottom: 10 }}>
            {districtName(activeDistrict)}
          </p>
          <p className="xs muted" style={{ marginBottom: 12 }}>
            {isFa ? 'محل خود را انتخاب کنید' : 'Select your place'}
          </p>

          <div className="province-list">
            {activeDistrict.places && activeDistrict.places.map((place) => {
              const sel = isSelectedPlace(activeProvince.id, activeDistrict.id, place.id);
              return (
                <button
                  key={place.id}
                  className={`province-list-item${sel ? ' province-list-item-sel' : ''}`}
                  aria-pressed={sel}
                  onClick={() => pickPlace(place)}
                >
                  {placeName(place)}
                </button>
              );
            })}
            {(!activeDistrict.places || activeDistrict.places.length === 0) && (
              <p className="muted small" style={{ padding: 12 }}>
                {isFa ? 'هیچ محلی موجود نیست' : 'No places available'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


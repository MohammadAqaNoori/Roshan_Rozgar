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
import { AFGHANISTAN_PROVINCES } from '../lib/afghanistanProvinces';

export function AreaPicker({ lang, value, onChange }) {
  const isFa = lang === 'fa';
  const s    = (key, vars) => tr(lang, key, vars);
  const num  = (n) => isFa ? toPersiDigits(n) : String(n);

  // Track which province and district are selected for navigation
  const [activeProvince, setActiveProvince] = useState(() => {
    if (value?.provinceId) {
      return AFGHANISTAN_PROVINCES.find((p) => p.id === value.provinceId) ?? null;
    }
    return null;
  });

  const [activeDistrict, setActiveDistrict] = useState(() => {
    if (value?.provinceId && value?.districtId && activeProvince) {
      return activeProvince.districts.find((d) => d.id === value.districtId) ?? null;
    }
    return null;
  });

  const [query, setQuery] = useState('');

  // ── helpers ────────────────────────────────────────────────────────────────
  const provinceName = (p) => isFa ? p.name.prs : p.name.en;
  const districtName = (d) => isFa ? d.name.prs : d.name.en;
  const areaName     = (a) => isFa ? a.name.prs : a.name.en;

  const isSelectedArea = (provinceId, districtId, areaId) =>
    value?.provinceId === provinceId &&
    value?.districtId === districtId &&
    value?.areaId === areaId;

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
  };

  const pickArea = (area) => {
    if (activeProvince && activeDistrict) {
      onChange({
        provinceId: activeProvince.id,
        districtId: activeDistrict.id,
        areaId: area.id,
      });
    }
  };

  const goBackToProvinces = () => {
    setActiveProvince(null);
    setActiveDistrict(null);
    setQuery('');
  };

  const goBackToDistricts = () => {
    setActiveDistrict(null);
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s('search-province')}
            aria-label={s('search-province')}
            dir={isFa ? 'rtl' : 'ltr'}
          />
          {query && (
            <button
              className="icon-btn"
              style={{ width: 36, height: 36 }}
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <Icon name="x" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* ── Step 1: Province selection ────────────────────────────────────── */}
      {!activeProvince && (
        <div style={{ marginTop: 18 }}>
          <p className="eyebrow" style={{ marginBottom: 10 }}>
            {s('select-province')}
          </p>
          <p className="xs muted" style={{ marginBottom: 12 }}>
            {s('all-34-provinces')}
          </p>

          <div className="area-grid area-grid-districts">
            {filteredProvinces.map((province) => {
              const isProvinceSel = value?.provinceId === province.id;
              return (
                <button
                  key={province.id}
                  className={`area-card${isProvinceSel ? ' area-card-sel' : ''}`}
                  aria-pressed={isProvinceSel}
                  onClick={() => pickProvince(province)}
                >
                  <span className="area-card-name">{provinceName(province)}</span>
                  <span className="area-card-sub">
                    {num(province.districts.length)} {s('districts')}
                  </span>
                </button>
              );
            })}

            {filteredProvinces.length === 0 && (
              <p className="muted small" style={{ gridColumn: '1/-1', padding: 12 }}>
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

          <div className="area-grid">
            {activeProvince.districts.map((district) => {
              const isDistrictSel = value?.districtId === district.id;
              return (
                <button
                  key={district.id}
                  className={`area-card${isDistrictSel ? ' area-card-sel' : ''}`}
                  aria-pressed={isDistrictSel}
                  onClick={() => pickDistrict(district)}
                >
                  <span className="area-card-name">{districtName(district)}</span>
                  <span className="area-card-sub">
                    {num(district.areas.length)} {s('areas')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Step 3: Area selection ─────────────────────────────────────────── */}
      {activeProvince && activeDistrict && (
        <div style={{ marginTop: 18 }}>
          <button
            className="btn btn-outline btn-sm"
            style={{ marginBottom: 14 }}
            onClick={goBackToDistricts}
          >
            <Icon name="arrowL" className="flip" aria-hidden="true" />
            {districtName(activeDistrict)} — {s('back-to-districts')}
          </button>

          <p className="eyebrow" style={{ marginBottom: 10 }}>
            {provinceName(activeProvince)} › {districtName(activeDistrict)}
          </p>
          <p className="xs muted" style={{ marginBottom: 12 }}>
            {s('select-area')}
          </p>

          <div className="area-grid">
            {activeDistrict.areas.map((area) => {
              const sel = isSelectedArea(activeProvince.id, activeDistrict.id, area.id);
              return (
                <button
                  key={area.id}
                  className={`area-card${sel ? ' area-card-sel' : ''}`}
                  aria-pressed={sel}
                  onClick={() => pickArea(area)}
                >
                  <span className="area-card-name">{areaName(area)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


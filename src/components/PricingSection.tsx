import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Minus, Plus } from 'lucide-react';
import type { SiteContent } from '../data/content';
import type { BookingServiceKey } from '../utils/booking';
import {
  ADDON_PRICES,
  APARTMENT_PRICES,
  AREA_RATES_PER_M2,
  calculateApartmentEstimate,
  calculateAreaEstimate,
  calculateFurnitureEstimate,
  formatAmd,
  formatAmdRange,
  FURNITURE_ITEMS,
  type AddonId,
  type ApartmentTier,
  type AreaTier,
  type FurnitureItemId,
  type PricingCategory,
  type RoomCount,
} from '../utils/pricing';

interface PricingSectionProps {
  content: SiteContent['pricingSection'];
  onApplyEstimate: (serviceKey: BookingServiceKey, summaryNote: string) => void;
}

const ROOM_COUNTS: RoomCount[] = [1, 2, 3, 4];
const ADDONS: AddonId[] = ['oven', 'fridge', 'microwave'];
const AREA_TIERS: AreaTier[] = ['maintenance', 'general', 'renovation'];

export function PricingSection({ content, onApplyEstimate }: PricingSectionProps) {
  const [category, setCategory] = useState<PricingCategory>('apartment');

  // Apartment estimator state
  const [aptTier, setAptTier] = useState<ApartmentTier>('maintenance');
  const [rooms, setRooms] = useState<RoomCount>(2);
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>([]);
  const [extraBath, setExtraBath] = useState(false);
  const [showMaintDetails, setShowMaintDetails] = useState(false);
  const [showGenDetails, setShowGenDetails] = useState(false);

  // Area estimator state
  const [areaTier, setAreaTier] = useState<AreaTier>('renovation');
  const [areaM2, setAreaM2] = useState<number>(100);

  // Furniture estimator state
  const [furnitureQty, setFurnitureQty] = useState<Partial<Record<FurnitureItemId, number>>>({
    sofa_3: 1,
  });

  const toggleAddon = (id: AddonId) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const adjustFurniture = (id: FurnitureItemId, delta: number) => {
    setFurnitureQty((prev) => {
      const next = Math.max(0, Math.min(20, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const aptTotal = calculateApartmentEstimate(aptTier, rooms, selectedAddons);
  const areaTotal = calculateAreaEstimate(areaTier, areaM2);
  const furnitureEstimate = calculateFurnitureEstimate(furnitureQty);

  const handleApplyApartment = () => {
    const tierName =
      aptTier === 'maintenance'
        ? content.apartment.maintenanceTitle
        : content.apartment.generalTitle;
    const parts = [`${tierName} — ${content.apartment.roomLabels[rooms]}`];
    if (aptTier === 'maintenance' && selectedAddons.length > 0) {
      parts.push(selectedAddons.map((id) => content.apartment.addonLabels[id]).join(', '));
    }
    if (extraBath) {
      parts.push(content.estimator.extraBathroomToggle);
    }
    parts.push(`${content.estimator.estimatedTotal}: ${formatAmd(aptTotal)}`);
    onApplyEstimate('home', parts.join(' · '));
  };

  const handleApplyArea = () => {
    const tierInfo = content.area.tiers[areaTier];
    const prefix = areaTier === 'renovation' ? `${content.area.fromPrefix} ` : '';
    const note = `${tierInfo.title} — ${areaM2} м² · ${content.estimator.estimatedTotal}: ${prefix}${formatAmd(areaTotal)}`;
    onApplyEstimate(areaTier === 'renovation' ? 'renovation' : 'home', note);
  };

  const handleApplyFurniture = () => {
    const selectedLines = FURNITURE_ITEMS.filter((item) => (furnitureQty[item.id] ?? 0) > 0).map(
      (item) => `${content.furniture.items[item.id].title} × ${furnitureQty[item.id]}`,
    );
    const totalStr =
      furnitureEstimate.itemCount > 0
        ? formatAmdRange(furnitureEstimate.totalMin, furnitureEstimate.totalMax)
        : content.furniture.minOrderLabel;
    const note =
      selectedLines.length > 0
        ? `${selectedLines.join(', ')} · ${content.estimator.estimatedTotal}: ${totalStr}`
        : content.furniture.title;
    onApplyEstimate('sofa', note);
  };

  const tabs: { id: PricingCategory; label: string }[] = [
    { id: 'apartment', label: content.tabs.apartment },
    { id: 'area', label: content.tabs.area },
    { id: 'furniture', label: content.tabs.furniture },
  ];

  return (
    <section id="pricing" className="scroll-mt-[72px] bg-[#F8F8F5] border-t border-[#DFE1D7] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-[#4B5836] font-medium mb-3">{content.kicker}</p>
            <h2
              className="font-display font-medium text-[#181B15] tracking-[-0.02em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)' }}
            >
              {content.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#4A5043]">{content.subheading}</p>
          </div>
        </div>

        {/* Category segmented control */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAECE3] border border-[#DFE1D7]"
          role="tablist"
          aria-label={content.kicker}
        >
          {tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-md transition-colors duration-150 ease-settle whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B5836] ${
                  active
                    ? 'bg-white text-[#181B15] shadow-xs'
                    : 'text-[#4A5043] hover:text-[#181B15]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel 1: Apartments */}
        {category === 'apartment' && (
          <div role="tabpanel" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Price tables column */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Maintenance card */}
              <div className="bg-white border border-[#DFE1D7] rounded-lg p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] text-[#666C5F] font-medium">01.</p>
                  <h3 className="mt-1.5 font-display text-[26px] font-medium text-[#181B15] leading-tight">
                    {content.apartment.maintenanceTitle}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#666C5F] leading-relaxed">
                    {content.apartment.maintenanceSub}
                  </p>

                  <div className="mt-6 divide-y divide-[#DFE1D7]">
                    {ROOM_COUNTS.map((r) => (
                      <div key={r} className="py-3 flex items-center justify-between gap-4">
                        <span className="text-[14px] text-[#181B15]">
                          {content.apartment.roomLabels[r]}
                        </span>
                        <span className="text-[15px] font-semibold text-[#181B15] tabular-nums whitespace-nowrap">
                          {formatAmd(APARTMENT_PRICES.maintenance[r])}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-expanded={showMaintDetails}
                    onClick={() => setShowMaintDetails((prev) => !prev)}
                    className="mt-5 w-full flex items-center justify-between text-[13px] font-medium text-[#4B5836] hover:text-[#2B3422] py-2 cursor-pointer"
                  >
                    <span>{content.apartment.maintenanceIncludedLabel}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        showMaintDetails ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {showMaintDetails && (
                    <p className="pb-2 text-[13px] leading-relaxed text-[#4A5043]">
                      {content.apartment.maintenanceIncludedText}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAptTier('maintenance');
                    onApplyEstimate(
                      'home',
                      `${content.apartment.maintenanceTitle} — ${content.apartment.roomLabels[rooms]}`,
                    );
                  }}
                  className="mt-6 w-full py-3 px-4 text-[13px] font-medium text-[#181B15] bg-[#F0F1EA] hover:bg-[#E4E7DC] rounded-md transition-colors cursor-pointer"
                >
                  {content.apartment.bookMaintenance}
                </button>
              </div>

              {/* Deep cleaning card */}
              <div className="bg-white border border-[#4B5836]/45 rounded-lg p-6 md:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] text-[#4B5836] font-medium">02.</p>
                  <h3 className="mt-1.5 font-display text-[26px] font-medium text-[#181B15] leading-tight">
                    {content.apartment.generalTitle}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#666C5F] leading-relaxed">
                    {content.apartment.generalSub}
                  </p>

                  <div className="mt-6 divide-y divide-[#DFE1D7]">
                    {ROOM_COUNTS.map((r) => (
                      <div key={r} className="py-3 flex items-center justify-between gap-4">
                        <span className="text-[14px] text-[#181B15]">
                          {content.apartment.roomLabels[r]}
                        </span>
                        <span className="text-[15px] font-semibold text-[#181B15] tabular-nums whitespace-nowrap">
                          {formatAmd(APARTMENT_PRICES.general[r])}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 text-[12px] leading-relaxed text-[#666C5F]">
                    {content.apartment.generalPhotoNote}
                  </p>

                  <button
                    type="button"
                    aria-expanded={showGenDetails}
                    onClick={() => setShowGenDetails((prev) => !prev)}
                    className="mt-4 w-full flex items-center justify-between text-[13px] font-medium text-[#4B5836] hover:text-[#2B3422] py-2 cursor-pointer"
                  >
                    <span>{content.apartment.generalIncludedLabel}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        showGenDetails ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {showGenDetails && (
                    <p className="pb-2 text-[13px] leading-relaxed text-[#4A5043]">
                      {content.apartment.generalIncludedText}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAptTier('general');
                    onApplyEstimate(
                      'home',
                      `${content.apartment.generalTitle} — ${content.apartment.roomLabels[rooms]}`,
                    );
                  }}
                  className="mt-6 w-full py-3 px-4 text-[13px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors cursor-pointer"
                >
                  {content.apartment.bookGeneral}
                </button>
              </div>
            </div>

            {/* Live Estimator panel */}
            <aside className="lg:col-span-4 bg-[#F0F1EA] rounded-lg p-6 md:p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-[16px] font-semibold text-[#181B15]">
                  {content.estimator.title}
                </h3>

                <div className="mt-5">
                  <p className="text-[12px] font-medium text-[#666C5F] mb-2">
                    {content.estimator.typeLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-white border border-[#DFE1D7]">
                    <button
                      type="button"
                      onClick={() => setAptTier('maintenance')}
                      className={`py-2 px-2 text-[12px] font-medium leading-tight rounded transition-colors cursor-pointer ${
                        aptTier === 'maintenance'
                          ? 'bg-[#4B5836] text-white'
                          : 'text-[#4A5043] hover:text-[#181B15]'
                      }`}
                    >
                      {content.apartment.maintenanceTitle}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAptTier('general')}
                      className={`py-2 px-2 text-[12px] font-medium leading-tight rounded transition-colors cursor-pointer ${
                        aptTier === 'general'
                          ? 'bg-[#4B5836] text-white'
                          : 'text-[#4A5043] hover:text-[#181B15]'
                      }`}
                    >
                      {content.apartment.generalTitle}
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-[12px] font-medium text-[#666C5F] mb-2">
                    {content.estimator.roomsLabel}
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {ROOM_COUNTS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRooms(r)}
                        aria-pressed={rooms === r}
                        className={`py-2.5 text-[14px] font-medium tabular-nums rounded-md border transition-colors cursor-pointer ${
                          rooms === r
                            ? 'bg-[#4B5836] text-white border-[#4B5836]'
                            : 'bg-white text-[#181B15] border-[#DFE1D7] hover:border-[#4B5836]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {aptTier === 'maintenance' && (
                  <div className="mt-5">
                    <p className="text-[12px] font-medium text-[#666C5F] mb-2">
                      {content.apartment.maintenanceAddonsLabel}
                    </p>
                    <div className="space-y-2">
                      {ADDONS.map((id) => {
                        const checked = selectedAddons.includes(id);
                        return (
                          <label
                            key={id}
                            className="flex items-center justify-between gap-3 py-2 cursor-pointer text-[13px] text-[#181B15]"
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAddon(id)}
                                className="w-4 h-4 accent-[#4B5836] rounded cursor-pointer"
                              />
                              <span>{content.apartment.addonLabels[id]}</span>
                            </span>
                            <span className="tabular-nums text-[#666C5F] whitespace-nowrap">
                              +{formatAmd(ADDON_PRICES[id])}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <label className="mt-4 pt-4 border-t border-[#DFE1D7] flex items-start gap-2.5 cursor-pointer text-[13px] text-[#4A5043]">
                  <input
                    type="checkbox"
                    checked={extraBath}
                    onChange={(e) => setExtraBath(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#4B5836] rounded cursor-pointer"
                  />
                  <span>{content.estimator.extraBathroomToggle}</span>
                </label>

                <div className="mt-6 pt-5 border-t border-[#DFE1D7]">
                  <p className="text-[12px] text-[#666C5F]">{content.estimator.estimatedTotal}</p>
                  <p
                    data-testid="apartment-estimate-total"
                    className="mt-1.5 font-sans text-[32px] font-semibold tracking-tight text-[#181B15] tabular-nums leading-none"
                  >
                    {formatAmd(aptTotal)}
                  </p>
                  {extraBath && (
                    <p className="mt-2 text-[12px] text-[#666C5F]">
                      {content.estimator.extraBathroomNote}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyApartment}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-[13px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors cursor-pointer"
              >
                <span>{content.estimator.applyToBooking}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </aside>
          </div>
        )}

        {/* Tab Panel 2: Area / Large Houses & Post-Renovation */}
        {category === 'area' && (
          <div role="tabpanel" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-[#DFE1D7] rounded-lg p-6 md:p-8">
              <h3 className="font-display text-[28px] font-medium text-[#181B15] leading-tight">
                {content.area.title}
              </h3>
              <p className="mt-2 text-[14px] text-[#666C5F]">{content.area.subtitle}</p>

              <div className="mt-7 divide-y divide-[#DFE1D7]">
                {AREA_TIERS.map((tier) => {
                  const active = areaTier === tier;
                  const info = content.area.tiers[tier];
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setAreaTier(tier)}
                      className={`w-full py-5 px-4 -mx-4 flex items-center justify-between gap-6 text-left rounded-md transition-colors cursor-pointer ${
                        active ? 'bg-[#F3F5EF]' : 'hover:bg-[#F8F8F5]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            active ? 'border-[#4B5836] bg-[#4B5836]' : 'border-[#BFC4B4]'
                          }`}
                          aria-hidden="true"
                        >
                          {active && <Check className="w-2.5 h-2.5 text-white" />}
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-[#181B15]">{info.title}</p>
                          <p className="mt-0.5 text-[13px] text-[#666C5F]">{info.subtitle}</p>
                          {info.note && (
                            <p className="mt-1 text-[12px] text-[#4B5836] font-medium">
                              {info.note}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="text-[16px] font-semibold text-[#181B15] tabular-nums whitespace-nowrap shrink-0">
                        {tier === 'renovation' ? `${content.area.fromPrefix} ` : ''}
                        {formatAmd(AREA_RATES_PER_M2[tier])} {content.area.unit}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 pt-5 border-t border-[#DFE1D7] text-[13px] text-[#666C5F]">
                {content.area.renovationNote}
              </p>
            </div>

            <aside className="lg:col-span-5 bg-[#F0F1EA] rounded-lg p-6 md:p-8">
              <h3 className="text-[16px] font-semibold text-[#181B15]">
                {content.estimator.title}
              </h3>

              <div className="mt-6">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label htmlFor="area-m2-input" className="text-[13px] font-medium text-[#4A5043]">
                    {content.area.areaInputLabel}
                  </label>
                  <input
                    id="area-m2-input"
                    type="number"
                    min={10}
                    max={2000}
                    value={areaM2}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) setAreaM2(Math.max(10, Math.min(2000, val)));
                    }}
                    className="w-24 px-3 py-1.5 text-right text-[15px] font-semibold tabular-nums bg-white border border-[#DFE1D7] rounded-md text-[#181B15] focus-visible:outline-2 focus-visible:outline-[#4B5836]"
                  />
                </div>
                <input
                  type="range"
                  aria-label={content.area.areaInputLabel}
                  min={20}
                  max={500}
                  step={5}
                  value={Math.min(500, areaM2)}
                  onChange={(e) => setAreaM2(Number(e.target.value))}
                  className="w-full mt-2 accent-[#4B5836] cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#666C5F] tabular-nums">
                  <span>20 m²</span>
                  <span>250 m²</span>
                  <span>500+ m²</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#DFE1D7]">
                <p className="text-[12px] text-[#666C5F]">
                  {content.area.tiers[areaTier].title} · {areaM2} m²
                </p>
                <p
                  data-testid="area-estimate-total"
                  className="mt-1.5 font-sans text-[32px] font-semibold tracking-tight text-[#181B15] tabular-nums leading-none"
                >
                  {areaTier === 'renovation' ? `${content.area.fromPrefix} ` : ''}
                  {formatAmd(areaTotal)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleApplyArea}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-[14px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors cursor-pointer"
              >
                <span>{content.area.bookArea}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </aside>
          </div>
        )}

        {/* Tab Panel 3: Furniture Dry Cleaning */}
        {category === 'furniture' && (
          <div role="tabpanel" className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-white border border-[#DFE1D7] rounded-lg p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#DFE1D7]">
                <div>
                  <h3 className="font-display text-[28px] font-medium text-[#181B15] leading-tight">
                    {content.furniture.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-[#666C5F]">{content.furniture.subtitle}</p>
                </div>
                <p className="text-[13px] font-medium text-[#4B5836]">
                  {content.furniture.minOrderLabel}
                </p>
              </div>

              <div className="divide-y divide-[#DFE1D7]">
                {FURNITURE_ITEMS.map((item) => {
                  const labels = content.furniture.items[item.id];
                  const qty = furnitureQty[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] font-medium text-[#181B15]">{labels.title}</p>
                        <p className="text-[12px] text-[#666C5F]">{labels.subtitle}</p>
                      </div>

                      <div className="flex items-center gap-5 shrink-0">
                        <span className="text-[14px] font-semibold text-[#181B15] tabular-nums whitespace-nowrap">
                          {formatAmdRange(item.min, item.max)}
                        </span>

                        <div className="inline-flex items-center border border-[#DFE1D7] rounded-md bg-[#F8F8F5]">
                          <button
                            type="button"
                            aria-label={`Remove ${labels.title}`}
                            onClick={() => adjustFurniture(item.id, -1)}
                            disabled={qty === 0}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#181B15] hover:bg-[#EAECE3] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span
                            className="w-8 text-center text-[14px] font-semibold tabular-nums text-[#181B15]"
                            aria-live="polite"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add ${labels.title}`}
                            onClick={() => adjustFurniture(item.id, 1)}
                            className="w-9 h-9 inline-flex items-center justify-center text-[#181B15] hover:bg-[#EAECE3] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#F0F1EA] rounded-lg p-6 md:p-7">
                <h3 className="text-[16px] font-semibold text-[#181B15]">
                  {content.estimator.title}
                </h3>

                <div className="mt-5 pt-4 border-t border-[#DFE1D7]">
                  <p className="text-[12px] text-[#666C5F]">{content.estimator.estimatedTotal}</p>
                  <p
                    data-testid="furniture-estimate-total"
                    className="mt-1.5 font-sans text-[28px] font-semibold tracking-tight text-[#181B15] tabular-nums leading-tight"
                  >
                    {furnitureEstimate.itemCount > 0
                      ? formatAmdRange(furnitureEstimate.totalMin, furnitureEstimate.totalMax)
                      : '0 ֏'}
                  </p>
                  <p className="mt-2 text-[12px] text-[#666C5F]">
                    {furnitureEstimate.itemCount === 0
                      ? content.estimator.selectItemsHint
                      : furnitureEstimate.belowMinimum
                        ? content.estimator.minAppliedNote
                        : content.estimator.rangeNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleApplyFurniture}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-[13px] font-medium text-white bg-[#4B5836] hover:bg-[#3D482D] rounded-md transition-colors cursor-pointer"
                >
                  <span>{content.furniture.bookFurniture}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="px-1 space-y-5">
                <div>
                  <h4 className="text-[14px] font-semibold text-[#181B15]">
                    {content.furniture.includedTitle}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#4A5043]">
                    {content.furniture.included.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 mt-0.5 text-[#4B5836] shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DFE1D7]">
                  <h4 className="text-[14px] font-semibold text-[#181B15]">
                    {content.furniture.notesTitle}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-[#666C5F]">
                    {content.furniture.notes.map((line) => (
                      <li key={line}>— {line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Pricing rules row */}
        <div className="mt-14 pt-10 border-t border-[#DFE1D7] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h3 className="text-[15px] font-semibold text-[#181B15]">{content.rules.roomsTitle}</h3>
            <p className="mt-2 text-[14px] leading-[1.68] text-[#4A5043]">
              {content.rules.roomsDesc}
            </p>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[#181B15]">{content.rules.adjustTitle}</h3>
            <p className="mt-2 text-[14px] leading-[1.68] text-[#4A5043]">
              {content.rules.adjustDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

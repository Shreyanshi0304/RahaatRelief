import { useMemo, useState } from 'react';
import {
  BOOKABLE_SERVICES,
  calculateMarketBookingQuote,
  formatInr,
  PINCODE_DIRECTORY,
  STATE_SUPPLY_DEMAND,
} from '../data/indianDatasets';

interface RegionalDensityViewProps {
  pincode: string;
  onChangePincode: (pincode: string) => void;
}

export function RegionalDensityView({
  pincode,
  onChangePincode,
}: RegionalDensityViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(BOOKABLE_SERVICES[0].id);
  const [hours, setHours] = useState(2);

  const selectedService = useMemo(
    () => BOOKABLE_SERVICES.find((s) => s.id === selectedServiceId) ?? BOOKABLE_SERVICES[0],
    [selectedServiceId]
  );

  const quote = useMemo(
    () =>
      calculateMarketBookingQuote({
        pincode,
        tradeId: selectedService.tradeId,
        durationHours: hours,
        isExpressSlot: false,
        platformFeePct: selectedService.recommendedFeePct,
      }),
    [pincode, selectedService, hours]
  );

  return (
    <div className="space-y-10">
      {/* 1. Uber-Style Simple Fare Estimator */}
      <section className="bg-[#F5F8FF] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-950">Check Price Before You Book</h1>
          <p className="text-sm text-slate-600">
            Pick your area, service, and hours. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="est-pin" className="block text-xs font-semibold text-slate-600">
              Your Area
            </label>
            <select
              id="est-pin"
              value={pincode}
              onChange={(e) => onChangePincode(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-950 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {PINCODE_DIRECTORY.map((p) => (
                <option key={p.pincode} value={p.pincode}>
                  {p.district}, {p.state} ({p.pincode})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="est-svc" className="block text-xs font-semibold text-slate-600">
              Service Needed
            </label>
            <select
              id="est-svc"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-semibold text-slate-950 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {BOOKABLE_SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600">Hours</span>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setHours(h)}
                  className={`py-2.5 text-xs font-semibold rounded-xl border tabular-nums transition-colors ${
                    hours === h
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {h}h
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Plain 4-Item Answer Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-white rounded-2xl p-4">
            <p className="text-xs text-slate-500">Your Total</p>
            <p className="text-2xl font-bold text-slate-950 tabular-nums mt-1">
              {formatInr(quote.grossBookingInr)}
            </p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {formatInr(quote.effectiveHourlyInr)}/hr · {quote.areaType}
              {quote.nearArmyHq ? ' · Near Army HQ' : ''}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4">
            <p className="text-xs text-slate-500">Volunteer Gets</p>
            <p className="text-2xl font-bold text-blue-600 tabular-nums mt-1">
              {formatInr(quote.netVolunteerInr)}
            </p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {(100 - quote.platformFeePct).toFixed(0)}% goes to them
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4">
            <p className="text-xs text-slate-500">Service Fee</p>
            <p className="text-2xl font-bold text-slate-950 tabular-nums mt-1">
              {formatInr(quote.platformFeeInr)}
            </p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {quote.platformFeePct.toFixed(1)}% platform fee
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4">
            <p className="text-xs text-slate-500">Volunteers Nearby</p>
            <p className="text-2xl font-bold text-slate-950 tabular-nums mt-1">
              {quote.estimatedClusterPool}
            </p>
            <p className="text-xs text-slate-500 mt-0.5 truncate">In {quote.stateName}</p>
          </div>
        </div>
      </section>

      {/* 2. Jammu & Nearby Area Rates + Other States */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-950">
            Jammu, Katra &amp; Nearby Area Rates
          </h2>
          <p className="text-xs text-slate-500">
            Click any area to check its price above
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Area</th>
                  <th className="py-3.5 px-5">Zone</th>
                  <th className="py-3.5 px-5 text-right">{selectedService.title} Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {PINCODE_DIRECTORY.filter((p) => p.state === 'Jammu & Kashmir').map((area) => {
                  const areaQuote = calculateMarketBookingQuote({
                    pincode: area.pincode,
                    tradeId: selectedService.tradeId,
                    durationHours: 1,
                    isExpressSlot: false,
                    platformFeePct: selectedService.recommendedFeePct,
                  });
                  const isSelected = area.pincode === pincode;
                  const cleanName = area.officeName
                    .replace(' S.O', '')
                    .replace(' H.O', '')
                    .replace(' G.P.O', '');

                  return (
                    <tr
                      key={area.pincode}
                      onClick={() => onChangePincode(area.pincode)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-semibold text-slate-950 whitespace-nowrap">
                        {cleanName}{' '}
                        <span className="font-mono text-xs font-normal text-slate-400">
                          {area.pincode}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-600 whitespace-nowrap">
                        {area.areaType}
                        {area.nearArmyHq ? ' · Near Army HQ' : ''}
                      </td>
                      <td className="py-3.5 px-5 text-right font-semibold text-blue-600 tabular-nums whitespace-nowrap">
                        {formatInr(areaQuote.effectiveHourlyInr)}/hr
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-950 pt-4">Other States We Serve</h3>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">State</th>
                  <th className="py-3.5 px-5">Main Cities</th>
                  <th className="py-3.5 px-5 text-right">Starting Hourly Rate</th>
                  <th className="py-3.5 px-5 text-right">Registered Veterans</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {STATE_SUPPLY_DEMAND.map((row) => {
                  const hourlyStart = Math.round(row.avgTaskPayoutInr / 4 / 10) * 10;
                  return (
                    <tr key={row.state} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-semibold text-slate-950 whitespace-nowrap">
                        {row.state}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">
                        {row.keyCantonments.slice(0, 3).join(', ')}
                      </td>
                      <td className="py-3.5 px-5 text-right font-semibold text-blue-600 tabular-nums whitespace-nowrap">
                        {formatInr(hourlyStart)}/hr
                      </td>
                      <td className="py-3.5 px-5 text-right text-slate-700 tabular-nums whitespace-nowrap">
                        {row.esmPopulation.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Rates adjust automatically for your area — rural areas include travel, and locations near Army Headquarters carry higher priority demand.
        </p>
      </section>
    </div>
  );
}

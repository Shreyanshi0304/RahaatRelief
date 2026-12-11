import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldCheck, X } from 'lucide-react';
import { MicroTask, TaskStatus, VeteranProfile } from '../types';
import {
  BOOKABLE_SERVICES,
  calculateMarketBookingQuote,
  formatInr,
  getDistanceBetweenPincodes,
  getPincodeInfo,
  PINCODE_DIRECTORY,
  TRADE_MAPPINGS,
} from '../data/indianDatasets';
import { AvatarImage } from './AvatarImage';

interface BookingViewProps {
  pincode: string;
  onChangePincode: (pincode: string) => void;
  veterans: VeteranProfile[];
  drawerOpenTrigger?: number;
  onCreateBooking: (task: MicroTask, autoAssignedVeteranId?: string) => void;
  onGoToBookings: () => void;
}

const DURATION_OPTIONS = [1, 2, 3, 4];

const ARRIVAL_SLOTS = [
  { id: 'express', label: 'In 45 mins', isExpress: true },
  { id: 'today-eve', label: 'Today 4 PM', isExpress: false },
  { id: 'tomorrow-morn', label: 'Tomorrow 9 AM', isExpress: false },
];

export function BookingView({
  pincode,
  onChangePincode,
  veterans,
  drawerOpenTrigger = 0,
  onCreateBooking,
  onGoToBookings,
}: BookingViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(BOOKABLE_SERVICES[0].id);
  const [selectedSlotId, setSelectedSlotId] = useState(ARRIVAL_SLOTS[0].id);
  const [durationHours, setDurationHours] = useState(2);
  const [selectedVetId, setSelectedVetId] = useState<string>('auto');
  const [showVetPicker, setShowVetPicker] = useState(false);
  const [posterName, setPosterName] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCardImgs, setFailedCardImgs] = useState<Record<string, boolean>>({});

  const [confirmedBooking, setConfirmedBooking] = useState<{
    taskId: string;
    serviceTitle: string;
    slotLabel: string;
    pincode: string;
    otpCode: string;
  } | null>(null);

  useEffect(() => {
    if (drawerOpenTrigger > 0) {
      setDrawerOpen(true);
    }
  }, [drawerOpenTrigger]);

  const selectedService = useMemo(
    () => BOOKABLE_SERVICES.find((s) => s.id === selectedServiceId) ?? BOOKABLE_SERVICES[0],
    [selectedServiceId]
  );

  const selectedTrade = useMemo(
    () => TRADE_MAPPINGS.find((t) => t.id === selectedService.tradeId) ?? TRADE_MAPPINGS[0],
    [selectedService]
  );

  const selectedSlot = useMemo(
    () => ARRIVAL_SLOTS.find((s) => s.id === selectedSlotId) ?? ARRIVAL_SLOTS[0],
    [selectedSlotId]
  );

  const pincodeInfo = useMemo(() => getPincodeInfo(pincode), [pincode]);

  const quote = useMemo(
    () =>
      calculateMarketBookingQuote({
        pincode,
        tradeId: selectedService.tradeId,
        durationHours,
        isExpressSlot: selectedSlot.isExpress,
        platformFeePct: selectedService.recommendedFeePct,
      }),
    [pincode, selectedService, durationHours, selectedSlot.isExpress]
  );

  const rankedVolunteers = useMemo(() => {
    return veterans
      .map((vet) => {
        const dist = getDistanceBetweenPincodes(vet.pincode, pincode);
        const exactTrade = vet.ncoCode === selectedTrade.ncoCode;
        return { vet, dist, exactTrade };
      })
      .sort((a, b) => {
        if (a.exactTrade !== b.exactTrade) return a.exactTrade ? -1 : 1;
        return (a.dist ?? 9999) - (b.dist ?? 9999);
      });
  }, [veterans, pincode, selectedTrade.ncoCode]);

  const assignedVolunteer = useMemo(() => {
    if (selectedVetId === 'auto') return rankedVolunteers[0]?.vet;
    return veterans.find((v) => v.id === selectedVetId) ?? rankedVolunteers[0]?.vet;
  }, [selectedVetId, rankedVolunteers, veterans]);

  const openBookingForService = (svcId: string) => {
    setSelectedServiceId(svcId);
    const svc = BOOKABLE_SERVICES.find((s) => s.id === svcId);
    if (svc) {
      setDurationHours(Math.min(4, svc.defaultDurationHours));
    }
    setConfirmedBooking(null);
    setDrawerOpen(true);
  };

  const handleConfirmBooking = () => {
    const idNum = Math.floor(1100 + Math.random() * 8800);
    const taskId = `BK-${idNum}`;
    const otpCode = String(Math.floor(1000 + Math.random() * 8999));

    const localityName =
      pincodeInfo?.officeName
        .replace(' S.O', '')
        .replace(' H.O', '')
        .replace(' G.P.O', '') ?? 'Local Area';

    const newTask: MicroTask = {
      id: taskId,
      title: `${selectedService.title} (${durationHours}h)`,
      description: selectedService.shortDesc,
      sector: selectedService.sector,
      posterName: posterName.trim() || 'Resident Booking',
      posterType: 'RWA / Society',
      pincode,
      locality: localityName,
      district: pincodeInfo?.district ?? 'City',
      state: pincodeInfo?.state ?? quote.stateName,
      requiredNcoCode: selectedTrade.ncoCode,
      requiredTradeLabel: selectedTrade.corpsOrTrade.split(' — ')[0],
      durationHours,
      grossAmountInr: quote.grossBookingInr,
      platformFeePct: quote.platformFeePct,
      urbanCompanyBenchmarkInr: quote.commercialBenchmarkInr,
      plfsHourlyFloorInr: quote.plfsHourlyFloorInr,
      scheduledWindow: selectedSlot.label,
      status: assignedVolunteer ? TaskStatus.CLAIMED : TaskStatus.OPEN,
      assignedVeteranId: assignedVolunteer?.id,
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newTask, assignedVolunteer?.id);
    setConfirmedBooking({
      taskId,
      serviceTitle: selectedService.title,
      slotLabel: selectedSlot.label,
      pincode,
      otpCode,
    });
    setDrawerOpen(false);
  };

  return (
    <div className="space-y-12">
      {/* Simple OTP Confirmation */}
      {confirmedBooking && (
        <div className="bg-slate-950 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
            <div>
              <p className="text-sm font-semibold">
                {confirmedBooking.serviceTitle} booked · Share code{' '}
                <span className="font-mono text-blue-300">{confirmedBooking.otpCode}</span>
              </p>
              <p className="text-xs text-slate-400">
                {confirmedBooking.slotLabel} · PIN {confirmedBooking.pincode}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToBookings}
            className="px-4 py-2 text-xs font-semibold text-slate-950 bg-white hover:bg-blue-50 rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            My Bookings
          </button>
        </div>
      )}

      {/* 1. Simple Booking Hero */}
      <section className="bg-blue-600 rounded-3xl p-6 sm:p-10 lg:p-12 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Book trusted forces help near you.
            </h1>

            {/* Clean Where / What / When Box */}
            <div className="bg-white rounded-2xl p-3 space-y-2.5 max-w-md shadow-lg shadow-blue-900/20 text-slate-950">
              <div className="flex items-center gap-2.5 px-3 py-2.5 bg-slate-50 rounded-xl">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <select
                  aria-label="Your area pincode"
                  value={pincode}
                  onChange={(e) => onChangePincode(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-950 focus:outline-none"
                >
                  {PINCODE_DIRECTORY.map((p) => (
                    <option key={p.pincode} value={p.pincode}>
                      {p.pincode} ·{' '}
                      {p.officeName
                        .replace(' S.O', '')
                        .replace(' H.O', '')
                        .replace(' G.P.O', '')}
                      , {p.state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Choose service"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="px-3 py-2.5 bg-slate-50 rounded-xl text-sm font-semibold text-slate-950 focus:outline-none"
                >
                  {BOOKABLE_SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1.5 px-3 py-2.5 bg-slate-50 rounded-xl">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <select
                    aria-label="Choose arrival time"
                    value={selectedSlotId}
                    onChange={(e) => setSelectedSlotId(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-slate-950 focus:outline-none"
                  >
                    {ARRIVAL_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-between whitespace-nowrap"
              >
                <span>See Price &amp; Book</span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  {formatInr(quote.effectiveHourlyInr)}/hr
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-blue-700">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_raahat_community_1796194514835.jpg"
                  alt="Retired uniformed forces specialist assisting an Indian household"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white text-sm font-semibold">
                  Raahat Relief
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. All 6 Services — Clean Photographic Grid */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950">All Services</h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {BOOKABLE_SERVICES.map((svc) => {
            const svcQuote = calculateMarketBookingQuote({
              pincode,
              tradeId: svc.tradeId,
              durationHours: 1,
              isExpressSlot: false,
              platformFeePct: svc.recommendedFeePct,
            });
            const imgFailed = failedCardImgs[svc.id];

            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => openBookingForService(svc.id)}
                className="group text-left space-y-2.5 focus:outline-none"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-blue-50">
                  {svc.imageUrl && !imgFailed ? (
                    <img
                      src={svc.imageUrl}
                      alt={svc.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCardImgs((prev) => ({ ...prev, [svc.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-blue-700 text-sm font-semibold px-4 text-center">
                      {svc.title}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 px-0.5">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-950 group-hover:text-blue-600 transition-colors truncate">
                    {svc.title}
                  </h3>
                  <span className="text-sm font-semibold text-blue-600 tabular-nums shrink-0">
                    {formatInr(svcQuote.effectiveHourlyInr)}/hr
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Plain-English Slide-Over Booking Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm your booking"
            className="relative z-10 w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col justify-between"
          >
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-lg font-bold text-slate-950">Confirm Booking</h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="drawer-svc" className="block text-xs font-semibold text-slate-600">
                    Service
                  </label>
                  <select
                    id="drawer-svc"
                    value={selectedServiceId}
                    onChange={(e) => openBookingForService(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-medium text-slate-950 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {BOOKABLE_SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="drawer-pin" className="block text-xs font-semibold text-slate-600">
                    Area (Pincode)
                  </label>
                  <select
                    id="drawer-pin"
                    value={pincode}
                    onChange={(e) => onChangePincode(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-medium text-slate-950 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {PINCODE_DIRECTORY.map((p) => (
                      <option key={p.pincode} value={p.pincode}>
                        {p.pincode} · {p.officeName.replace(' S.O', '').replace(' H.O', '')}, {p.state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-slate-600">When</span>
                  <div className="grid grid-cols-3 gap-2">
                    {ARRIVAL_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-colors ${
                          selectedSlotId === slot.id
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-slate-600">How many hours</span>
                  <div className="grid grid-cols-4 gap-2">
                    {DURATION_OPTIONS.map((hrs) => (
                      <button
                        key={hrs}
                        type="button"
                        onClick={() => setDurationHours(hrs)}
                        className={`py-2 text-xs font-semibold rounded-xl border tabular-nums transition-colors ${
                          durationHours === hrs
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {hrs} hr
                      </button>
                    ))}
                  </div>
                </div>

                {assignedVolunteer && (
                  <div className="border border-slate-200 rounded-xl p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AvatarImage
                          src={assignedVolunteer.avatarUrl}
                          name={assignedVolunteer.name}
                          sizeClass="w-9 h-9"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-950 truncate">
                            {assignedVolunteer.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {assignedVolunteer.branch.replace(' (CRPF / BSF / CISF)', '')} ·{' '}
                            {assignedVolunteer.rating.toFixed(1)}★
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowVetPicker((v) => !v)}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 shrink-0"
                      >
                        {showVetPicker ? 'Done' : 'Change'}
                      </button>
                    </div>

                    {showVetPicker && (
                      <div className="pt-2 border-t border-slate-100 space-y-1">
                        {rankedVolunteers.slice(0, 4).map(({ vet, dist }) => (
                          <button
                            key={vet.id}
                            type="button"
                            onClick={() => {
                              setSelectedVetId(vet.id);
                              setShowVetPicker(false);
                            }}
                            className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between ${
                              assignedVolunteer.id === vet.id
                                ? 'bg-blue-50 text-blue-700 font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="truncate">{vet.name}</span>
                            <span className="tabular-nums text-slate-500 shrink-0">
                              {dist !== null ? `${dist} km` : vet.city}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="drawer-name" className="block text-xs font-semibold text-slate-600">
                    Your Name
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    value={posterName}
                    onChange={(e) => setPosterName(e.target.value)}
                    placeholder="e.g. House 42 / RWA Gate"
                    className="w-full px-3 py-2 text-sm text-slate-950 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Crystal-Clear Fare Box */}
                <div className="bg-[#F5F8FF] rounded-2xl p-4 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Area pricing</span>
                    <span className="font-medium text-slate-900">
                      {quote.areaType}
                      {quote.areaType === 'Rural' ? ' (+travel)' : ''}
                      {quote.nearArmyHq ? ' · Near Army HQ' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Volunteer receives ({(100 - quote.platformFeePct).toFixed(0)}%)</span>
                    <span className="font-semibold text-blue-600 tabular-nums">
                      {formatInr(quote.netVolunteerInr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Platform fee ({quote.platformFeePct.toFixed(1)}%)</span>
                    <span className="tabular-nums">{formatInr(quote.platformFeeInr)}</span>
                  </div>
                  <div className="flex justify-between text-slate-950 font-bold text-sm pt-2 border-t border-blue-100">
                    <span>Total ({durationHours} hr)</span>
                    <span className="tabular-nums">{formatInr(quote.grossBookingInr)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0">
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="w-full py-3.5 px-5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Confirm Booking · {formatInr(quote.grossBookingInr)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

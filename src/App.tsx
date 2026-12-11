import { useMemo, useState } from 'react';
import { MapPin, Menu, X } from 'lucide-react';
import { ActiveView, MicroTask, TaskStatus, VeteranProfile } from './types';
import {
  calculateMarketBookingQuote,
  computeCommissionBreakdown,
  INITIAL_TASKS,
  PINCODE_DIRECTORY,
  VETERAN_PROFILES,
} from './data/indianDatasets';
import { BookingView } from './components/BookingView';
import { MarketplaceView } from './components/MarketplaceView';
import { VeteranRosterView } from './components/VeteranRosterView';
import { RegionalDensityView } from './components/RegionalDensityView';

const NAV_LINKS: { id: ActiveView; label: string }[] = [
  { id: 'book', label: 'Book' },
  { id: 'marketplace', label: 'My Bookings' },
  { id: 'veterans', label: 'Volunteers' },
  { id: 'data', label: 'Cities & Rates' },
];

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('book');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tasks, setTasks] = useState<MicroTask[]>(INITIAL_TASKS);
  const [veterans, setVeterans] = useState<VeteranProfile[]>(VETERAN_PROFILES);
  const [activeVeteranId, setActiveVeteranId] = useState<string>(VETERAN_PROFILES[0].id);
  const [selectedPincode, setSelectedPincode] = useState<string>('180004');
  const [bookingDrawerTrigger, setBookingDrawerTrigger] = useState(0);

  const locationSummary = useMemo(
    () =>
      calculateMarketBookingQuote({
        pincode: selectedPincode,
        tradeId: 'tr-amc',
        durationHours: 1,
        isExpressSlot: false,
        platformFeePct: 9.0,
      }),
    [selectedPincode]
  );

  const activeVeteran = useMemo(
    () => veterans.find((v) => v.id === activeVeteranId) ?? veterans[0],
    [veterans, activeVeteranId]
  );

  const handleClaimTask = (taskId: string, veteranId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId && task.status === TaskStatus.OPEN
          ? { ...task, status: TaskStatus.CLAIMED, assignedVeteranId: veteranId }
          : task
      )
    );
  };

  const handleSettleTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target || target.status !== TaskStatus.CLAIMED) return;

    const { netVeteranPayoutInr } = computeCommissionBreakdown(
      target.grossAmountInr,
      target.platformFeePct
    );

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: TaskStatus.SETTLED } : task
      )
    );

    if (target.assignedVeteranId) {
      setVeterans((prev) =>
        prev.map((vet) =>
          vet.id === target.assignedVeteranId
            ? {
                ...vet,
                completedTasks: vet.completedTasks + 1,
                totalEarnedInr: vet.totalEarnedInr + netVeteranPayoutInr,
              }
            : vet
        )
      );
    }
  };

  const handleCreateBooking = (newTask: MicroTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const handlePrimaryCta = () => {
    if (activeView !== 'book') {
      setActiveView('book');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setBookingDrawerTrigger((n) => n + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-950">
      {/* Clean Top Bar in Royal Blue */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('book');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-2xl font-bold tracking-tight text-blue-600 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Raahat Relief
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveView(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-sm font-semibold transition-colors whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-950 rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveView(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Global Location Bar Above App Content */}
      <div className="bg-[#F5F8FF] border-b border-blue-100/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            <label htmlFor="global-location-select" className="font-medium text-slate-600 whitespace-nowrap">
              Location:
            </label>
            <select
              id="global-location-select"
              value={selectedPincode}
              onChange={(e) => setSelectedPincode(e.target.value)}
              className="bg-white border border-blue-200 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {PINCODE_DIRECTORY.map((p) => (
                <option key={p.pincode} value={p.pincode}>
                  {p.officeName
                    .replace(' S.O', '')
                    .replace(' H.O', '')
                    .replace(' G.P.O', '')}
                  , {p.state} ({p.pincode})
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-600 tabular-nums">
            <span className="font-semibold text-blue-600">
              {locationSummary.estimatedClusterPool} volunteers
            </span>{' '}
            nearby · {locationSummary.areaType}
            {locationSummary.nearArmyHq ? ' · Near Army HQ' : ''}
          </p>
        </div>
      </div>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {activeView === 'book' && (
          <BookingView
            pincode={selectedPincode}
            onChangePincode={setSelectedPincode}
            veterans={veterans}
            drawerOpenTrigger={bookingDrawerTrigger}
            onCreateBooking={handleCreateBooking}
            onGoToBookings={() => {
              setActiveView('marketplace');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'marketplace' && (
          <MarketplaceView
            tasks={tasks}
            activeVeteran={activeVeteran}
            veterans={veterans}
            onSelectVeteran={setActiveVeteranId}
            onClaimTask={handleClaimTask}
            onSettleTask={handleSettleTask}
            onOpenPostTask={handlePrimaryCta}
          />
        )}

        {activeView === 'veterans' && (
          <VeteranRosterView
            veterans={veterans}
            activeVeteranId={activeVeteranId}
            onSelectVeteran={setActiveVeteranId}
            onGoToMarketplace={() => {
              setActiveView('marketplace');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'data' && (
          <RegionalDensityView
            pincode={selectedPincode}
            onChangePincode={setSelectedPincode}
          />
        )}
      </main>

      <footer className="border-t border-slate-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p className="font-bold text-sm text-blue-600" style={{ fontFamily: 'var(--font-display)' }}>
            Raahat Relief
          </p>
          <p>90–92% paid to veterans · 8–10% platform fee</p>
        </div>
      </footer>
    </div>
  );
}

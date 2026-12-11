import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Plus } from 'lucide-react';
import { MicroTask, TaskStatus, VeteranProfile } from '../types';
import {
  computeCommissionBreakdown,
  computeVeteranTaskMatch,
  formatInr,
} from '../data/indianDatasets';
import { AvatarImage } from './AvatarImage';

interface MarketplaceViewProps {
  tasks: MicroTask[];
  activeVeteran: VeteranProfile;
  veterans: VeteranProfile[];
  onSelectVeteran: (id: string) => void;
  onClaimTask: (taskId: string, veteranId: string) => void;
  onSettleTask: (taskId: string) => void;
  onOpenPostTask: () => void;
}

type BookingTab = 'all' | 'upcoming' | 'completed';

export function MarketplaceView({
  tasks,
  veterans,
  onClaimTask,
  onSettleTask,
  onOpenPostTask,
}: MarketplaceViewProps) {
  const [tab, setTab] = useState<BookingTab>('all');

  const visibleBookings = useMemo(() => {
    return tasks.filter((t) => {
      if (tab === 'upcoming') return t.status !== TaskStatus.SETTLED;
      if (tab === 'completed') return t.status === TaskStatus.SETTLED;
      return true;
    });
  }, [tasks, tab]);

  const findBestVolunteer = (task: MicroTask): VeteranProfile => {
    const ranked = [...veterans].sort(
      (a, b) => computeVeteranTaskMatch(b, task).score - computeVeteranTaskMatch(a, task).score
    );
    return ranked[0] ?? veterans[0];
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Simple Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-950">My Bookings</h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                ['all', 'All'],
                ['upcoming', 'Upcoming'],
                ['completed', 'Completed'],
              ] as [BookingTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  tab === id
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenPostTask}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New</span>
          </button>
        </div>
      </div>

      {/* Simple Booking Cards */}
      {visibleBookings.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-900">No bookings here yet</p>
          <button
            type="button"
            onClick={onOpenPostTask}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl"
          >
            Book a Volunteer
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleBookings.map((task) => {
            const breakdown = computeCommissionBreakdown(task.grossAmountInr, task.platformFeePct);
            const assignedVet = task.assignedVeteranId
              ? veterans.find((v) => v.id === task.assignedVeteranId)
              : undefined;
            const suggestedVet = !assignedVet ? findBestVolunteer(task) : undefined;

            const statusLabel =
              task.status === TaskStatus.OPEN
                ? 'Waiting for volunteer'
                : task.status === TaskStatus.CLAIMED
                ? 'Volunteer confirmed'
                : 'Completed';

            const statusColor =
              task.status === TaskStatus.OPEN
                ? 'text-blue-600'
                : task.status === TaskStatus.CLAIMED
                ? 'text-amber-700'
                : 'text-slate-500';

            return (
              <div
                key={task.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className={`font-semibold ${statusColor}`}>{statusLabel}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-500 tabular-nums">{task.durationHours} hr</span>
                  </div>

                  <h2 className="text-base font-bold text-slate-950">{task.title}</h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {task.scheduledWindow}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {task.locality}, {task.district} ({task.pincode})
                    </span>
                  </div>

                  {assignedVet && (
                    <div className="flex items-center gap-2 pt-1">
                      <AvatarImage
                        src={assignedVet.avatarUrl}
                        name={assignedVet.name}
                        sizeClass="w-7 h-7"
                      />
                      <span className="text-xs font-medium text-slate-700">
                        {assignedVet.name}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                  <div className="sm:text-right">
                    <p className="text-lg font-bold text-slate-950 tabular-nums">
                      {formatInr(breakdown.grossAmountInr)}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {formatInr(breakdown.netVeteranPayoutInr)} to volunteer
                    </p>
                  </div>

                  {task.status === TaskStatus.OPEN && suggestedVet && (
                    <button
                      type="button"
                      onClick={() => onClaimTask(task.id, suggestedVet.id)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Assign Volunteer
                    </button>
                  )}

                  {task.status === TaskStatus.CLAIMED && (
                    <button
                      type="button"
                      onClick={() => onSettleTask(task.id)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors whitespace-nowrap"
                    >
                      Mark Done &amp; Pay
                    </button>
                  )}

                  {task.status === TaskStatus.SETTLED && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4" />
                      Paid
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

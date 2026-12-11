import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceBranch, VeteranProfile } from '../types';
import { AvatarImage } from './AvatarImage';

interface VeteranRosterViewProps {
  veterans: VeteranProfile[];
  activeVeteranId: string;
  onSelectVeteran: (id: string) => void;
  onGoToMarketplace: () => void;
}

const BRANCH_FILTERS: ('All' | ServiceBranch)[] = [
  'All',
  ServiceBranch.ARMY,
  ServiceBranch.NAVY,
  ServiceBranch.AIR_FORCE,
  ServiceBranch.COAST_GUARD,
  ServiceBranch.CAPF,
];

export function VeteranRosterView({
  veterans,
  activeVeteranId,
  onSelectVeteran,
  onGoToMarketplace,
}: VeteranRosterViewProps) {
  const [branchFilter, setBranchFilter] = useState<'All' | ServiceBranch>('All');

  const filteredVeterans = useMemo(() => {
    if (branchFilter === 'All') return veterans;
    return veterans.filter((v) => v.branch === branchFilter);
  }, [veterans, branchFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">Verified Volunteers</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Retired personnel from India&apos;s defence &amp; security forces ready to help near you.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto self-start">
          {BRANCH_FILTERS.map((branch) => {
            const label =
              branch === 'All'
                ? 'All'
                : branch === ServiceBranch.CAPF
                ? 'CAPF'
                : branch.replace('Indian ', '');
            return (
              <button
                key={branch}
                type="button"
                onClick={() => setBranchFilter(branch)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  branchFilter === branch
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredVeterans.map((vet) => {
          const isSelected = vet.id === activeVeteranId;
          return (
            <div
              key={vet.id}
              className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-5 transition-colors ${
                isSelected ? 'border-blue-600 bg-[#F5F8FF]' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <AvatarImage src={vet.avatarUrl} name={vet.name} sizeClass="w-14 h-14" />
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-semibold text-blue-600 truncate">
                    {vet.branch.replace(' (CRPF / BSF / CISF)', '')}
                  </p>
                  <h2 className="text-base font-bold text-slate-950 truncate">{vet.name}</h2>
                  <p className="text-xs text-slate-500 truncate">
                    {vet.city} · {vet.yearsOfService} yrs experience
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <span className="font-semibold text-slate-700 tabular-nums">
                  {vet.rating.toFixed(1)} ★ · {vet.completedTasks} jobs done
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onSelectVeteran(vet.id);
                    onGoToMarketplace();
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>View Jobs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

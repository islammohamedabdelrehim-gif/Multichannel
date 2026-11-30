import { useMemo, useState } from 'react';
import { LogOut, Search } from 'lucide-react';
import { ALL_CHANNELS, TOP_JOURNEYS, UNIFIED_SUMMARY, type ChannelId } from '../data/channels';
import { VodafoneEmblem } from './VodafoneEmblem';

interface ExecutiveDashboardProps {
  username: string;
  onSignOut: () => void;
}

type FilterChannel = 'all' | ChannelId;

export function ExecutiveDashboard({ username, onSignOut }: ExecutiveDashboardProps) {
  const [filter, setFilter] = useState<FilterChannel>('all');
  const [query, setQuery] = useState('');

  const activeChannel = ALL_CHANNELS.find((c) => c.id === filter) ?? null;

  const filteredJourneys = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOP_JOURNEYS.filter((journey) => {
      const matchesChannel = filter === 'all' || journey.primaryChannel === filter;
      const matchesQuery =
        !q ||
        journey.name.toLowerCase().includes(q) ||
        journey.channelLabel.toLowerCase().includes(q) ||
        journey.id.toLowerCase().includes(q);
      return matchesChannel && matchesQuery;
    });
  }, [filter, query]);

  const kpis = [
    {
      label: 'Total Contacts',
      value: UNIFIED_SUMMARY.contacts,
      sub: 'Across 8 connected channels',
    },
    {
      label: 'Active Journeys',
      value: UNIFIED_SUMMARY.journeys,
      sub: 'Unified omnichannel graph',
    },
    {
      label: 'Transactional NPS',
      value: UNIFIED_SUMMARY.tnps,
      sub: 'Weighted executive score',
      accent: true,
    },
    {
      label: 'First-Contact Resolution',
      value: UNIFIED_SUMMARY.resolutionRate,
      sub: '30-day rolling benchmark',
    },
  ];

  const filterTabs: FilterChannel[] = [
    'all',
    'app',
    'ussd',
    'tobi-chat',
    'retail',
    'ivr',
    'tobi-voice',
    'live-call',
    'live-chat',
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F4F5F7]">
      {/* Subtle architectural top hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#E60000]/45 to-transparent"
      />

      {/* Top Navigation Bar */}
      <header className="border-b border-[#1E2028] bg-[#0D0E12]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-6 lg:px-12">
          <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <VodafoneEmblem size={28} />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-white">
              Multichannel Reporting
            </span>
          </div>

          <nav
            aria-label="Channel filter"
            className="hidden xl:flex items-center gap-1 rounded-lg border border-[#23252E] bg-[#131418] p-1"
          >
            {filterTabs.map((tab) => {
              const label =
                tab === 'all'
                  ? 'All'
                  : ALL_CHANNELS.find((c) => c.id === tab)?.shortName ?? tab;
              const isActive = filter === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#22252F] text-white'
                      : 'text-[#8A8F9E] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#23252E] bg-[#131418] px-3.5 text-[12.5px] font-medium text-[#D1D5DB] transition-colors duration-150 hover:border-[#343846] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-[#8A8F9E]" strokeWidth={1.75} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Executive Workspace */}
      <main className="mx-auto max-w-[1360px] px-6 py-10 lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12.5px] text-[#7E8494]">
              Vodafone Egypt · CX &amp; Strategic Programs · {username}
            </p>
            <h1 className="mt-1.5 text-[1.75rem] font-semibold tracking-[-0.03em] text-white">
              {activeChannel ? `${activeChannel.name} Journeys` : 'Multichannel Executive Overview'}
            </h1>
          </div>

          {/* Compact channel selector on screens below xl */}
          <div className="flex xl:hidden items-center gap-1 overflow-x-auto rounded-lg border border-[#23252E] bg-[#131418] p-1">
            {filterTabs.map((tab) => {
              const label =
                tab === 'all' ? 'All' : ALL_CHANNELS.find((c) => c.id === tab)?.shortName ?? tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-2.5 py-1.5 text-[12px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab ? 'bg-[#22252F] text-white' : 'text-[#8A8F9E]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* KPI Row */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="relative rounded-xl border border-[#23252E] bg-[#131418] p-5"
            >
              {kpi.accent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#E60000]/65 to-transparent"
                />
              )}
              <div className="text-[12.5px] font-medium text-[#8A8F9E]">{kpi.label}</div>
              <div className="mt-2 text-[2rem] font-semibold tracking-[-0.03em] text-white tabular-nums">
                {kpi.value}
              </div>
              <div className="mt-1.5 text-[12px] text-[#6E7485]">{kpi.sub}</div>
            </div>
          ))}
        </section>

        {/* Connected Channels Strip */}
        <section className="mt-8 rounded-xl border border-[#23252E] bg-[#131418] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Connected Channels
            </h2>
            <span className="text-[12.5px] text-[#7E8494]">8 channels connected</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ALL_CHANNELS.map((channel) => {
              const isSelected = filter === channel.id;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setFilter(isSelected ? 'all' : channel.id)}
                  className={`rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#E60000]/65 bg-[#18151A] text-white'
                      : 'border-[#23252E] bg-[#0E1014] text-[#D8DCE6] hover:border-[#323644] hover:text-white'
                  }`}
                >
                  <div className="text-[13px] font-medium whitespace-nowrap truncate">
                    {channel.name}
                  </div>
                  <div className="mt-1 text-[11.5px] text-[#7E8494]">
                    {isSelected ? 'Filtered' : 'Connected'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Journey Performance Table */}
        <section className="mt-8 rounded-xl border border-[#23252E] bg-[#131418]">
          <div className="flex flex-col gap-4 border-b border-[#1E2028] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
                Connected Customer Journeys
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#7E8494]">
                Showing {filteredJourneys.length} priority journeys
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#686E7E]"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search journeys..."
                className="h-9 w-full rounded-lg border border-[#23252E] bg-[#0C0D10] pl-9 pr-3 text-[13px] text-white placeholder:text-[#555B6A] focus:border-[#E60000]/75 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1E2028] text-[12px] font-medium text-[#7E8494]">
                  <th className="py-3 pl-5 pr-4">Journey</th>
                  <th className="px-4 py-3">Channel</th>
                  <th className="px-4 py-3 text-right">Contacts</th>
                  <th className="px-4 py-3 text-right">Completion</th>
                  <th className="px-4 py-3 text-right">tNPS</th>
                  <th className="py-3 pl-4 pr-5 text-right">MoM Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1C23] text-[13.5px]">
                {filteredJourneys.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[13px] text-[#7E8494]">
                      No journeys match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredJourneys.map((journey) => (
                    <tr
                      key={journey.id}
                      className="h-[44px] transition-colors duration-100 hover:bg-white/[0.02]"
                    >
                      <td className="py-3 pl-5 pr-4 font-medium text-[#ECEEF2]">
                        <span>{journey.name}</span>
                        <span className="ml-2.5 font-mono text-[11px] text-[#686E7E]">
                          {journey.id}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#9BA1B0]">{journey.channelLabel}</td>
                      <td className="px-4 py-3 text-right font-mono text-[13px] text-[#D8DCE6] tabular-nums">
                        {journey.contacts}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[13px] text-[#D8DCE6] tabular-nums">
                        {journey.completionRate}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[13px] font-medium text-white tabular-nums">
                        {journey.tnps}
                      </td>
                      <td
                        className={`py-3 pl-4 pr-5 text-right font-mono text-[12.5px] tabular-nums ${
                          journey.positive ? 'text-emerald-400' : 'text-[#FF6B6B]'
                        }`}
                      >
                        {journey.delta}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

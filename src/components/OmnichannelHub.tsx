import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  AudioLines,
  Bot,
  Hash,
  Headphones,
  MessageSquare,
  Mic,
  PhoneCall,
  RefreshCw,
  Smartphone,
  Store,
} from 'lucide-react';
import {
  INTELLIGENCE_ENGINES,
  LEFT_CHANNELS,
  RIGHT_CHANNELS,
  type ChannelId,
  type ChannelTouchpoint,
  type IntelligenceEngine,
  type IntelligenceEngineId,
} from '../data/channels';
import { VodafoneEmblem } from './VodafoneEmblem';

interface OmnichannelHubProps {
  onOpenLogin: () => void;
}

type NodeId = ChannelId | IntelligenceEngineId;

const CHANNEL_ICONS: Record<ChannelId, typeof Smartphone> = {
  app: Smartphone,
  ussd: Hash,
  'tobi-chat': Bot,
  retail: Store,
  ivr: PhoneCall,
  'tobi-voice': Mic,
  'live-call': Headphones,
  'live-chat': MessageSquare,
};

const ENGINE_ICONS: Record<IntelligenceEngineId, typeof AudioLines> = {
  'speech-analytics': AudioLines,
  'tnps-voc': Activity,
  'fcr-repetition': RefreshCw,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function OmnichannelHub({ onOpenLogin }: OmnichannelHubProps) {
  const [hoveredNode, setHoveredNode] = useState<NodeId | null>(null);
  const [hubHovered, setHubHovered] = useState(false);

  const renderChannelNode = (channel: ChannelTouchpoint, index: number) => {
    const Icon = CHANNEL_ICONS[channel.id];
    const isDirectHover = hoveredNode === channel.id;
    const isDimmed = hoveredNode !== null && !isDirectHover;
    const isLeft = channel.side === 'left';

    return (
      <motion.div
        key={channel.id}
        initial={{ opacity: 0, x: isLeft ? -16 : 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.68,
          delay: 0.14 + index * 0.06,
          ease: EASE,
        }}
        onMouseEnter={() => setHoveredNode(channel.id)}
        onMouseLeave={() => setHoveredNode(null)}
        className={`group relative flex h-[58px] w-full items-center rounded-xl border px-3.5 sm:px-4 transition-all duration-200 select-none ${
          isLeft ? 'justify-start gap-3' : 'justify-start lg:justify-end gap-3'
        } ${
          isDirectHover
            ? 'border-[#E60000]/65 bg-[#19151B] text-white shadow-[0_12px_32px_-12px_rgba(230,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)]'
            : isDimmed
              ? 'border-[#1C1E26] bg-[#101116]/60 text-[#666C7C]'
              : hubHovered
                ? 'border-[#303442] bg-[#15171F]/95 text-[#ECEEF4] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                : 'border-[#23252E] bg-[#131418]/90 text-[#DCE0EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] hover:border-[#343846] hover:text-white'
        }`}
      >
        {/* Subtle inner crimson wash on hover */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200 ${
            isDirectHover ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: isLeft
              ? 'linear-gradient(90deg, rgba(230,0,0,0.06), rgba(230,0,0,0.12))'
              : 'linear-gradient(270deg, rgba(230,0,0,0.06), rgba(230,0,0,0.12))',
          }}
        />

        {/* Crisp 32x32 dark-glass rounded-square icon badge */}
        <span
          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
            isLeft ? '' : 'lg:order-2'
          } ${
            isDirectHover
              ? 'border-[#E60000]/60 bg-[#E60000]/15 text-white shadow-[0_0_16px_-3px_rgba(230,0,0,0.6)]'
              : isDimmed
                ? 'border-[#21242E] bg-[#14161C]/70 text-[#6E7485]'
                : hubHovered
                  ? 'border-[#343846] bg-[#1B1E28] text-white'
                  : 'border-[#2A2D38] bg-[#171921]/95 text-[#CBD5E1] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
          }`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.9} />
        </span>

        <span
          className={`relative truncate text-[14.5px] font-medium tracking-[-0.012em] whitespace-nowrap ${
            isLeft ? '' : 'lg:order-1'
          }`}
        >
          {channel.name}
        </span>

        {/* Inner edge connection port anchor (desktop only) */}
        <span
          aria-hidden="true"
          className={`hidden lg:block absolute top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full border transition-all duration-200 ${
            isLeft ? '-right-[4px]' : '-left-[4px]'
          } ${
            isDirectHover
              ? 'border-[#E60000] bg-[#E60000] shadow-[0_0_10px_rgba(230,0,0,0.75)]'
              : hubHovered
                ? 'border-[#E60000]/70 bg-[#1E1418]'
                : 'border-[#323644] bg-[#131418]'
          }`}
        />
      </motion.div>
    );
  };

  const renderIntelligenceCard = (engine: IntelligenceEngine, index: number) => {
    const Icon = ENGINE_ICONS[engine.id];
    const isDirectHover = hoveredNode === engine.id;
    const isDimmed = hoveredNode !== null && !isDirectHover;

    return (
      <motion.div
        key={engine.id}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.68,
          delay: 0.28 + index * 0.07,
          ease: EASE,
        }}
        onMouseEnter={() => setHoveredNode(engine.id)}
        onMouseLeave={() => setHoveredNode(null)}
        className={`group relative flex h-[60px] w-full items-center justify-center gap-3 rounded-xl border px-4 transition-all duration-200 select-none ${
          isDirectHover
            ? 'border-[#E60000]/65 bg-[#19151B] text-white shadow-[0_12px_32px_-12px_rgba(230,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)]'
            : isDimmed
              ? 'border-[#1C1E26] bg-[#101116]/60 text-[#666C7C]'
              : hubHovered
                ? 'border-[#303442] bg-[#15171F]/95 text-[#ECEEF4] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                : 'border-[#23252E] bg-[#131418]/90 text-[#DCE0EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] hover:border-[#343846] hover:text-white'
        }`}
      >
        {/* Subtle upward crimson sheen on hover */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200 ${
            isDirectHover ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'linear-gradient(0deg, rgba(230,0,0,0.05), rgba(230,0,0,0.12))',
          }}
        />

        {/* Top-edge connection port anchor feeding upward into center hub */}
        <span
          aria-hidden="true"
          className={`hidden sm:block absolute left-1/2 -top-[4px] h-[7px] w-[7px] -translate-x-1/2 rounded-full border transition-all duration-200 ${
            isDirectHover
              ? 'border-[#E60000] bg-[#E60000] shadow-[0_0_10px_rgba(230,0,0,0.75)]'
              : hubHovered
                ? 'border-[#E60000]/70 bg-[#1E1418]'
                : 'border-[#323644] bg-[#131418]'
          }`}
        />

        {/* Crisp 32x32 dark-glass rounded-square icon badge */}
        <span
          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
            isDirectHover
              ? 'border-[#E60000]/60 bg-[#E60000]/15 text-white shadow-[0_0_16px_-3px_rgba(230,0,0,0.6)]'
              : isDimmed
                ? 'border-[#21242E] bg-[#14161C]/70 text-[#6E7485]'
                : hubHovered
                  ? 'border-[#343846] bg-[#1B1E28] text-white'
                  : 'border-[#2A2D38] bg-[#171921]/95 text-[#CBD5E1] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
          }`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.9} />
        </span>

        <span className="relative truncate text-[14px] font-medium tracking-[-0.012em] whitespace-nowrap">
          {engine.name}
        </span>
      </motion.div>
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-[1340px] flex-col items-center justify-center">
      {/* Main Horizontal Symmetric Network: 4 Left Channels -> Large Center Hub <- 4 Right Channels */}
      <div className="w-full">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[240px_1fr_412px_1fr_240px] lg:gap-0">
          {/* LEFT WING: 4 Substantial Channel Boxes */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:flex-col lg:gap-[20px]">
            {LEFT_CHANNELS.map((channel, index) => renderChannelNode(channel, index))}
          </div>

          {/* LEFT SIGNAL PATHS SVG (inward left -> right, exact 292px height, midpoint 146) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.24, ease: EASE }}
            className="relative hidden h-[292px] w-full lg:block"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 210 292"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <filter id="pulseBloomLeft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="pulseLeftToCenterRed" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E60000" stopOpacity="0.04" />
                  <stop offset="52%" stopColor="#E60000" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="pulseLeftToCenterWhite" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.0" />
                  <stop offset="56%" stopColor="#DCE2EE" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#E60000" stopOpacity="0.88" />
                </linearGradient>
              </defs>

              {LEFT_CHANNELS.map((channel, index) => {
                const pathD = `M 0 ${channel.yCenter} C 92 ${channel.yCenter}, 116 146, 210 146`;
                const isDirectHover = hoveredNode === channel.id;
                const isDimmed = hoveredNode !== null && !isDirectHover;

                return (
                  <g key={channel.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isDirectHover || hubHovered ? '#E60000' : '#272A36'}
                      strokeOpacity={isDirectHover ? 0.92 : hubHovered ? 0.48 : isDimmed ? 0.28 : 0.9}
                      strokeWidth={isDirectHover ? 1.75 : 1.2}
                      vectorEffect="non-scaling-stroke"
                      className="transition-all duration-200"
                    />
                    {!isDimmed && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke={
                          isDirectHover || index % 2 === 0
                            ? 'url(#pulseLeftToCenterRed)'
                            : 'url(#pulseLeftToCenterWhite)'
                        }
                        strokeWidth={isDirectHover ? 2.1 : 1.55}
                        strokeDasharray="34 166"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        filter="url(#pulseBloomLeft)"
                        className="animate-signal-flow"
                        style={{
                          animationDelay: `${index * -1.05}s`,
                          animationDuration: isDirectHover ? '2.6s' : '4.4s',
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Left hub entry collector dot */}
              <circle
                cx="209"
                cy="146"
                r="3.4"
                fill="#E60000"
                fillOpacity={hubHovered ? 1 : 0.88}
              />
            </svg>
          </motion.div>

          {/* CENTERPIECE INTERACTIVE HUB: Multichannel Reporting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.06, ease: EASE }}
            className="relative z-10 flex justify-center"
          >
            {/* Soft, Restrained Crimson Ambient Glow Behind Center Hub Card */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-8 rounded-[48px] transition-opacity duration-500 ${
                hubHovered ? 'opacity-100' : 'opacity-80'
              }`}
              style={{
                background:
                  'radial-gradient(ellipse 68% 64% at 50% 48%, rgba(230, 0, 0, 0.19) 0%, rgba(230, 0, 0, 0.06) 46%, transparent 74%)',
                filter: 'blur(26px)',
              }}
            />

            <button
              type="button"
              onClick={onOpenLogin}
              onMouseEnter={() => setHubHovered(true)}
              onMouseLeave={() => setHubHovered(false)}
              className="group relative flex w-full max-w-[420px] flex-col items-center rounded-[32px] border border-[#2B2E3B] bg-[#131418]/94 px-8 py-10 sm:px-10 sm:py-11 text-center backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#E60000]/65 hover:shadow-[0_32px_96px_-20px_rgba(0,0,0,0.92),0_0_72px_-18px_rgba(230,0,0,0.38),0_0_0_1px_rgba(230,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60000] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0B0D] shadow-[0_28px_84px_-20px_rgba(0,0,0,0.88),0_0_56px_-22px_rgba(230,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.06)] cursor-pointer"
            >
              {/* Luminous precision top crimson hairline highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#E60000]/80 to-transparent transition-opacity duration-300 group-hover:via-[#E60000]"
              />

              {/* Subtle bottom edge hairline sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-20 -bottom-px h-px bg-gradient-to-r from-transparent via-[#E60000]/35 to-transparent transition-opacity duration-300 group-hover:via-[#E60000]/65"
              />

              {/* Subtle inner radial crimson sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[32px] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(280px circle at 50% 20%, rgba(230, 0, 0, 0.11), transparent 72%)',
                }}
              />

              {/* Commanding 78px Official Circular Vodafone Logo */}
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[100px] w-[100px] rounded-full border border-[#E60000]/24 transition-all duration-300 group-hover:scale-105 group-hover:border-[#E60000]/48"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#E60000]/22 blur-xl transition-opacity duration-300 group-hover:bg-[#E60000]/32"
                />
                <VodafoneEmblem
                  size={78}
                  className="shadow-[0_0_40px_-6px_rgba(230,0,0,0.62)] transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Large Bold Hub Title */}
              <h1 className="relative mt-6 bg-gradient-to-b from-white via-white to-[#BDC3D1] bg-clip-text text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.034em] text-transparent sm:text-[2.08rem] [text-wrap:balance]">
                Multichannel Reporting
              </h1>

              {/* Hub Subtitle */}
              <p className="relative mt-2.5 text-[15px] leading-relaxed tracking-[-0.01em] text-[#9298A8]">
                Every channel. One connected journey.
              </p>

              {/* Larger Crisp Interactive Sign-In Pill */}
              <div className="relative mt-7 inline-flex items-center gap-2 rounded-full border border-[#2B2F3C] bg-[#0D0E12]/92 px-5 py-2.5 text-[13.5px] font-medium text-[#D8DCE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-200 group-hover:border-[#E60000]/60 group-hover:bg-[#E60000]/14 group-hover:text-white group-hover:shadow-[0_0_24px_-6px_rgba(230,0,0,0.45)]">
                <span>Click to Sign In</span>
                <ArrowRight
                  className="h-4 w-4 text-[#E60000] transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </div>
            </button>
          </motion.div>

          {/* RIGHT SIGNAL PATHS SVG (inward right -> left, exact 292px height, midpoint 146) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.24, ease: EASE }}
            className="relative hidden h-[292px] w-full lg:block"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 210 292"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <filter id="pulseBloomRight" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="pulseRightToCenterRed" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#E60000" stopOpacity="0.04" />
                  <stop offset="52%" stopColor="#E60000" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="pulseRightToCenterWhite" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.0" />
                  <stop offset="56%" stopColor="#DCE2EE" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#E60000" stopOpacity="0.88" />
                </linearGradient>
              </defs>

              {RIGHT_CHANNELS.map((channel, index) => {
                const pathD = `M 210 ${channel.yCenter} C 118 ${channel.yCenter}, 94 146, 0 146`;
                const isDirectHover = hoveredNode === channel.id;
                const isDimmed = hoveredNode !== null && !isDirectHover;

                return (
                  <g key={channel.id}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isDirectHover || hubHovered ? '#E60000' : '#272A36'}
                      strokeOpacity={isDirectHover ? 0.92 : hubHovered ? 0.48 : isDimmed ? 0.28 : 0.9}
                      strokeWidth={isDirectHover ? 1.75 : 1.2}
                      vectorEffect="non-scaling-stroke"
                      className="transition-all duration-200"
                    />
                    {!isDimmed && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke={
                          isDirectHover || index % 2 === 1
                            ? 'url(#pulseRightToCenterRed)'
                            : 'url(#pulseRightToCenterWhite)'
                        }
                        strokeWidth={isDirectHover ? 2.1 : 1.55}
                        strokeDasharray="34 166"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        filter="url(#pulseBloomRight)"
                        className="animate-signal-flow"
                        style={{
                          animationDelay: `${(index + 0.5) * -1.05}s`,
                          animationDuration: isDirectHover ? '2.6s' : '4.4s',
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Right hub entry collector dot */}
              <circle
                cx="1"
                cy="146"
                r="3.4"
                fill="#E60000"
                fillOpacity={hubHovered ? 1 : 0.88}
              />
            </svg>
          </motion.div>

          {/* RIGHT WING: 4 Substantial Channel Boxes */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:flex-col lg:gap-[20px]">
            {RIGHT_CHANNELS.map((channel, index) => renderChannelNode(channel, index))}
          </div>
        </div>
      </div>

      {/* BOTTOM INTELLIGENCE & DATA LAYER: Curved Upward Luminous Signals -> 3 Engine Cards */}
      <div className="mt-5 flex w-full max-w-[660px] flex-col items-center lg:mt-0">
        {/* Upward Curved Luminous Paths SVG (flowing upward into bottom edge of center hub) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
          className="relative hidden h-[76px] w-full sm:block"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 660 76"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <filter id="pulseBloomUp" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="pulseUpToCenterRed" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#E60000" stopOpacity="0.06" />
                <stop offset="52%" stopColor="#E60000" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="pulseUpToCenterWhite" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.0" />
                <stop offset="56%" stopColor="#DCE2EE" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#E60000" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            {INTELLIGENCE_ENGINES.map((engine, index) => {
              const pathD =
                engine.xCenter === 330
                  ? 'M 330 76 C 330 50, 330 26, 330 0'
                  : `M ${engine.xCenter} 76 C ${engine.xCenter} 30, 330 48, 330 0`;
              const isDirectHover = hoveredNode === engine.id;
              const isDimmed = hoveredNode !== null && !isDirectHover;

              return (
                <g key={engine.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isDirectHover || hubHovered ? '#E60000' : '#272A36'}
                    strokeOpacity={isDirectHover ? 0.92 : hubHovered ? 0.48 : isDimmed ? 0.28 : 0.9}
                    strokeWidth={isDirectHover ? 1.75 : 1.2}
                    vectorEffect="non-scaling-stroke"
                    className="transition-all duration-200"
                  />
                  {!isDimmed && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke={
                        isDirectHover || index === 1
                          ? 'url(#pulseUpToCenterRed)'
                          : 'url(#pulseUpToCenterWhite)'
                      }
                      strokeWidth={isDirectHover ? 2.1 : 1.55}
                      strokeDasharray="34 166"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      filter="url(#pulseBloomUp)"
                      className="animate-signal-flow"
                      style={{
                        animationDelay: `${index * -1.35}s`,
                        animationDuration: isDirectHover ? '2.6s' : '4.4s',
                      }}
                    />
                  )}
                </g>
              );
            })}

            {/* Bottom hub entry collector dot touching center hub bottom edge */}
            <circle
              cx="330"
              cy="1"
              r="3.4"
              fill="#E60000"
              fillOpacity={hubHovered ? 1 : 0.88}
            />
          </svg>
        </motion.div>

        {/* 3 Intelligence Engine Cards Horizontal Row */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {INTELLIGENCE_ENGINES.map((engine, index) => renderIntelligenceCard(engine, index))}
        </div>
      </div>
    </div>
  );
}

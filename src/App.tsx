import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { OmnichannelHub } from './components/OmnichannelHub';
import { SignInCard } from './components/SignInCard';
import { VodafoneEmblem } from './components/VodafoneEmblem';

type ExperienceStage = 'opening' | 'hub' | 'login';

const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<ExperienceStage>(() =>
    prefersReducedMotion ? 'hub' : 'opening'
  );
  const [replayCount, setReplayCount] = useState(0);
  const [authenticatedUser, setAuthenticatedUser] = useState<string | null>(null);

  // Stage 1 -> Stage 2 unhurried cinematic transition (~2.5s hold + smooth cross-dissolve by 2.8s)
  useEffect(() => {
    if (stage !== 'opening') return;

    const timer = window.setTimeout(
      () => {
        setStage('hub');
      },
      prefersReducedMotion ? 0 : 2500
    );

    return () => window.clearTimeout(timer);
  }, [stage, replayCount, prefersReducedMotion]);

  const handleReplay = () => {
    setReplayCount((prev) => prev + 1);
    setStage(prefersReducedMotion ? 'hub' : 'opening');
  };

  if (authenticatedUser) {
    return (
      <ExecutiveDashboard
        username={authenticatedUser}
        onSignOut={() => {
          setAuthenticatedUser(null);
          setStage('hub');
        }}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#0A0B0D] text-[#F4F5F7]">
      {/* Architectural Grid & Micro-Dot Canvas Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 obsidian-grid opacity-80"
        style={{
          maskImage: 'radial-gradient(ellipse 78% 72% at 50% 48%, black 22%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 72% at 50% 48%, black 22%, transparent 92%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 obsidian-dots opacity-55"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 64% at 50% 48%, black 15%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 68% 64% at 50% 48%, black 15%, transparent 82%)',
        }}
      />

      {/* Restrained Deep Crimson Ambient Radial Glow Centered Behind Focal Point */}
      <motion.div
        key={`ambient-glow-${replayCount}`}
        aria-hidden="true"
        initial={{ opacity: 0.25, scale: 0.84 }}
        animate={{
          opacity: stage === 'opening' ? 0.92 : stage === 'hub' ? 1 : 0.82,
          scale: stage === 'opening' ? 0.94 : 1,
        }}
        transition={{ duration: 1.6, ease: CINEMATIC_EASE }}
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(660px circle at 50% 48%, rgba(230, 0, 0, 0.11), rgba(230, 0, 0, 0.032) 42%, transparent 72%)',
        }}
      />

      {/* Precision Top Edge Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#E60000]/40 to-transparent"
      />

      {/* Main 3-Stage Full-Screen Interactive Canvas */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-6 py-8 sm:px-10 lg:px-14 lg:py-10">
        {/* Centered Stage Viewport */}
        <div className="my-auto flex w-full flex-1 items-center justify-center py-4">
          <AnimatePresence mode="wait">
            {stage === 'opening' && (
              /* STAGE 1 — Slow, Deliberate Brand Opening (0.0s – 2.8s) */
              <motion.section
                key={`stage-opening-${replayCount}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
                aria-label="Vodafone Egypt Multichannel Reporting Opening"
                className="relative flex flex-col items-center justify-center"
              >
                {/* Slow, Calm Expanding Crimson Halo Ring */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.88, opacity: 0 }}
                  animate={{
                    scale: [0.88, 1.85, 2.75],
                    opacity: [0, 0.58, 0],
                  }}
                  transition={{
                    duration: 2.45,
                    times: [0, 0.42, 1],
                    ease: CINEMATIC_EASE,
                  }}
                  className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#E60000]/75"
                />

                {/* Soft Layered Atmospheric Crimson Glow */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{
                    scale: [0.72, 1.38, 1.56],
                    opacity: [0, 0.65, 0.3],
                  }}
                  transition={{
                    duration: 2.4,
                    ease: CINEMATIC_EASE,
                  }}
                  className="pointer-events-none absolute h-72 w-72 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(230,0,0,0.34) 0%, rgba(230,0,0,0.11) 46%, transparent 72%)',
                    filter: 'blur(26px)',
                  }}
                />

                {/* Inner Tasteful Crimson Rim Aura */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.78, opacity: 0 }}
                  animate={{ scale: 1.06, opacity: 0.72 }}
                  transition={{ duration: 1.7, ease: CINEMATIC_EASE }}
                  className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#E60000]/20 blur-xl"
                />

                {/* Commanding 132px Centered Vodafone Emblem */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.74 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.6,
                    ease: CINEMATIC_EASE,
                  }}
                  className="relative flex items-center justify-center"
                >
                  <VodafoneEmblem
                    size={132}
                    className="shadow-[0_0_68px_-8px_rgba(230,0,0,0.68)]"
                  />
                </motion.div>
              </motion.section>
            )}

            {stage === 'hub' && (
              /* STAGE 2 — Symmetric Omnichannel Hub (Centerpiece View, Login Hidden) */
              <motion.section
                key={`stage-hub-${replayCount}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.52, ease: CINEMATIC_EASE }}
                aria-label="Multichannel Reporting Hub"
                className="w-full"
              >
                <OmnichannelHub onOpenLogin={() => setStage('login')} />
              </motion.section>
            )}

            {stage === 'login' && (
              /* STAGE 3 — Executive Access Login Revealed Smoothly */
              <motion.section
                key="stage-login"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.48, ease: CINEMATIC_EASE }}
                aria-label="Executive Access Sign-In"
                className="flex w-full flex-col items-center justify-center"
              >
                <SignInCard onAuthenticate={(user) => setAuthenticatedUser(user)} />

                {/* Subtle Back to Channels Navigation */}
                <button
                  type="button"
                  onClick={() => setStage('hub')}
                  className="group mt-5 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#8A8F9E] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60000]/70 cursor-pointer"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                    strokeWidth={1.85}
                  />
                  <span>Back to Channels</span>
                </button>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Governance Footer + Subtle Replay Button */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 'opening' ? 0 : 1 }}
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="mt-6 flex items-center justify-between gap-4 pt-2"
        >
          <div className="flex items-center gap-2.5 text-[13px] tracking-[-0.005em] text-[#6E7485]">
            <span
              aria-hidden="true"
              className="h-3 w-[1.5px] rounded-full bg-[#E60000]/75"
            />
            <span>Vodafone Egypt · CX &amp; Strategic Programs</span>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay opening animation from Stage 1"
            title="Replay opening animation"
            className="group inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#23252E]/80 bg-[#131418]/75 px-2.5 text-[11.5px] font-medium text-[#7E8494] backdrop-blur-md transition-all duration-150 hover:border-[#343846] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60000]/70 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw
              className="h-3 w-3 transition-transform duration-200 group-hover:-rotate-45"
              strokeWidth={1.85}
            />
            <span>Replay</span>
          </button>
        </motion.footer>
      </main>
    </div>
  );
}

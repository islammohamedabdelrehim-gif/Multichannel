import { type FormEvent, useState } from 'react';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock, User } from 'lucide-react';
import { VodafoneEmblem } from './VodafoneEmblem';

interface SignInCardProps {
  onAuthenticate: (username: string) => void;
}

export function SignInCard({ onAuthenticate }: SignInCardProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUser = username.trim();

    if (!trimmedUser || !password) {
      setError('Enter your corporate username and password to continue.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      onAuthenticate(trimmedUser);
    }, 480);
  };

  return (
    <div className="relative w-full max-w-[448px] rounded-2xl border border-[#23252E] bg-[#131418]/92 p-8 sm:p-10 backdrop-blur-xl shadow-[0_28px_80px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.05)]">
      {/* Precision surgical crimson hairline highlight along top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#E60000]/65 to-transparent"
      />

      {/* Minimal Vodafone Circular Emblem — top-left */}
      <div className="flex items-center justify-between">
        <VodafoneEmblem
          size={52}
          className="shadow-[0_0_28px_-6px_rgba(230,0,0,0.52)]"
        />
      </div>

      {/* Heading & Helper Text */}
      <div className="mt-7">
        <h2 className="text-[1.5rem] font-semibold tracking-[-0.028em] text-white leading-tight">
          Executive Access
        </h2>
        <p className="mt-1.5 text-[14px] text-[#8A8F9E] leading-relaxed">
          Sign in with your corporate credentials
        </p>
      </div>

      {/* Credentials Form */}
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        {/* Username Field */}
        <div>
          <label
            htmlFor="corporate-username"
            className="mb-2 block text-[12.5px] font-medium text-[#B8BDCB]"
          >
            Username
          </label>
          <div className="group relative flex items-center">
            <User
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#686E7E] transition-colors duration-150 group-focus-within:text-[#D1D5DB]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="corporate-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError(null);
              }}
              placeholder="name@vodafone.com"
              className="h-12 w-full rounded-xl border border-[#23252E] bg-[#0C0D10] pl-10 pr-4 text-[14px] text-white placeholder:text-[#555B6A] transition-all duration-150 hover:border-[#323542] focus:border-[#E60000]/80 focus:outline-none focus:ring-[3px] focus:ring-[#E60000]/15"
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="corporate-password"
            className="mb-2 block text-[12.5px] font-medium text-[#B8BDCB]"
          >
            Password
          </label>
          <div className="group relative flex items-center">
            <Lock
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#686E7E] transition-colors duration-150 group-focus-within:text-[#D1D5DB]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="corporate-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter your password"
              className="h-12 w-full rounded-xl border border-[#23252E] bg-[#0C0D10] pl-10 pr-12 text-[14px] text-white placeholder:text-[#555B6A] transition-all duration-150 hover:border-[#323542] focus:border-[#E60000]/80 focus:outline-none focus:ring-[3px] focus:ring-[#E60000]/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-1.5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#686E7E] transition-colors duration-150 hover:bg-white/[0.04] hover:text-[#D1D5DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E60000]/70"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Inline Validation Message */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-[#E60000]/30 bg-[#E60000]/8 px-3 py-2.5 text-[12.5px] text-[#FF8A8A]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#E60000]" strokeWidth={2} />
            <span>{error}</span>
          </div>
        )}

        {/* Primary CTA Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E60000] px-5 text-[14.5px] font-medium tracking-[-0.01em] text-white transition-all duration-150 hover:bg-[#D10000] active:scale-[0.995] active:bg-[#BC0000] disabled:cursor-not-allowed disabled:opacity-75 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_30px_-12px_rgba(230,0,0,0.62)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_14px_36px_-10px_rgba(230,0,0,0.72)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#131418] cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
              <span>Verifying Access</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </>
          )}
        </button>
      </form>

      {/* Subtle Bottom Note */}
      <div className="mt-8 border-t border-[#1F212A] pt-5 text-center">
        <p className="text-[12px] tracking-[0.005em] text-[#6B7182]">
          Internal Analytics Platform · Offline Executive Build
        </p>
      </div>
    </div>
  );
}

interface VodafoneEmblemProps {
  size?: number;
  className?: string;
}

export function VodafoneEmblem({ size = 48, className = '' }: VodafoneEmblemProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label="Vodafone Egypt emblem"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 80 80"
        className="h-full w-full"
        role="img"
        aria-hidden="true"
      >
        <path
          d="M40 80c22.09 0 40-17.91 40-40S62.09 0 40 0 0 17.91 0 40s17.91 40 40 40z"
          fill="#E60000"
          fillRule="evenodd"
        />
        <path
          d="M40.32 62.304c-10.99.037-22.427-9.344-22.475-24.407-.034-9.96 5.34-19.55 12.21-25.236 6.7-5.548 15.878-9.107 24.203-9.135 1.073-.003 2.193.085 2.88.32-7.28 1.51-13.074 8.282-13.048 15.967 0 .254.022.525.048.652 12.18 2.966 17.71 10.316 17.743 20.484.035 10.17-7.994 21.31-21.56 21.356z"
          fill="#FFFFFF"
          fillRule="evenodd"
        />
      </svg>
    </div>
  );
}

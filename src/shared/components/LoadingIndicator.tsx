type LoadingIndicatorProps = {
  label?: string;
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
};

const sizeClasses = {
  sm: 'h-4 w-4 border-2',
  md: 'h-5 w-5 border-[3px]',
};

const toneClasses = {
  light: 'border-white/35 border-t-white',
  dark: 'border-stone-300 border-t-stone-950',
};

export function LoadingIndicator({ label = 'Đang xử lý', size = 'sm', tone = 'light' }: LoadingIndicatorProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className={`inline-block rounded-full ${sizeClasses[size]} ${toneClasses[tone]} animate-spin`}
      />
      <span>{label}</span>
    </span>
  );
}

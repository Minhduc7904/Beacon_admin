type PermissionToggleSwitchProps = {
  checked: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

export function PermissionToggleSwitch({
  checked,
  disabled = false,
  isLoading = false,
  label,
  onChange,
}: PermissionToggleSwitchProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      aria-checked={checked}
      aria-label={label}
      className={[
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition duration-200',
        'cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-stone-200',
        'disabled:cursor-not-allowed disabled:opacity-60',
        checked ? 'bg-stone-950' : 'bg-stone-200 hover:bg-stone-300',
      ].join(' ')}
      disabled={isDisabled}
      onClick={() => onChange(!checked)}
      role="switch"
      type="button"
    >
      <span
        className={[
          'grid h-5 w-5 place-items-center rounded-full bg-white transition duration-200',
          checked ? 'translate-x-5' : 'translate-x-0',
        ].join(' ')}
      >
        {isLoading ? (
          <span className="h-3 w-3 animate-spin rounded-full border border-stone-300 border-t-stone-900" />
        ) : null}
      </span>
    </button>
  );
}

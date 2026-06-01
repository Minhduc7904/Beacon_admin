type PostDeleteReasonInputProps = {
  disabled?: boolean;
  onChange: (value: string) => void;
  value: string;
};

export function PostDeleteReasonInput({ disabled = false, onChange, value }: PostDeleteReasonInputProps) {
  return (
    <input
      className="h-9 min-w-48 rounded-lg border border-stone-200 bg-white px-3 text-sm outline-none transition focus:border-stone-900 focus:ring-4 focus:ring-stone-200/70 disabled:cursor-not-allowed disabled:bg-stone-100"
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Lý do xóa"
      value={value}
    />
  );
}

interface NumberPropertyInputProps {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export function NumberPropertyInput({
  id,
  label,
  value,
  min = 0,
  max = 200,
  onChange,
}: NumberPropertyInputProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-xs text-gray-300"
      >
        {label}
      </label>

      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(event) => {
          if (event.target.value === "") return;

          const nextValue = Number(event.target.value);

          if (
            Number.isFinite(nextValue) &&
            nextValue >= min &&
            nextValue <= max
          ) {
            onChange(nextValue);
          }
        }}
        className="h-10 w-full rounded-lg border border-canvas-editor-border bg-white/5 px-3 text-sm text-white outline-none focus:border-indigo-500"
      />
    </div>
  );
}

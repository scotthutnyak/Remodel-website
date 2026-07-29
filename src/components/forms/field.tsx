export const inputClass =
  "w-full rounded-sm border border-stone-300 bg-white px-3.5 py-2.5 text-ink placeholder:text-ink/40 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass";

export function Field({
  label,
  htmlFor,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink mb-1.5">
        {label}
        {required && <span className="text-brass"> *</span>}
      </label>
      {children}
    </div>
  );
}

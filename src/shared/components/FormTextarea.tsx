import type { TextareaHTMLAttributes } from 'react';
import { forwardRef, useId } from 'react';

type FormTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  helperText?: string;
};

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className, error, helperText, id, label, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const hasDescription = Boolean(error || helperText);

    return (
      <label className="block" htmlFor={inputId}>
        <span className="mb-2 block text-sm font-medium text-stone-800">{label}</span>
        <textarea
          aria-describedby={hasDescription ? descriptionId : undefined}
          aria-invalid={Boolean(error)}
          className={[
            'min-h-28 w-full resize-y rounded-lg border bg-white px-3 py-3 text-sm leading-6 text-stone-950 outline-none transition duration-200',
            'placeholder:text-stone-400 focus:border-stone-900 focus:bg-stone-50/60 focus:ring-4 focus:ring-stone-200/70',
            'disabled:cursor-not-allowed disabled:bg-stone-100 disabled:opacity-70',
            error ? 'border-red-300 bg-red-50/40' : 'border-stone-200',
            className ?? '',
          ].join(' ')}
          id={inputId}
          ref={ref}
          {...props}
        />
        {hasDescription ? (
          <span
            className={`mt-2 block text-xs leading-5 ${error ? 'text-red-600' : 'text-stone-500'}`}
            id={descriptionId}
          >
            {error ?? helperText}
          </span>
        ) : null}
      </label>
    );
  },
);

FormTextarea.displayName = 'FormTextarea';

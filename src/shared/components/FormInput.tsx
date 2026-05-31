import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { forwardRef, useId } from 'react';

type FormInputProps = ComponentPropsWithoutRef<'input'> & {
  label: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
};

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ className, error, helperText, id, label, leftIcon, rightElement, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const hasDescription = Boolean(error || helperText);

    return (
      <label className="block" htmlFor={inputId}>
        <span className="mb-2 block text-sm font-medium text-stone-800">{label}</span>
        <span
          className={[
            'group flex min-h-12 items-center rounded-lg border bg-white px-3 transition duration-200',
            'focus-within:border-stone-900 focus-within:bg-stone-50/60 focus-within:ring-4 focus-within:ring-stone-200/70',
            error ? 'border-red-300 bg-red-50/40' : 'border-stone-200',
            props.disabled ? 'cursor-not-allowed bg-stone-100 opacity-70' : '',
          ].join(' ')}
        >
          {leftIcon ? (
            <span className="mr-3 flex text-stone-400 transition group-focus-within:text-stone-900">
              {leftIcon}
            </span>
          ) : null}
          <input
            aria-describedby={hasDescription ? descriptionId : undefined}
            aria-invalid={Boolean(error)}
            className={[
              'h-11 min-w-0 flex-1 bg-transparent text-sm text-stone-950 outline-none',
              'placeholder:text-stone-400 disabled:cursor-not-allowed',
              className ?? '',
            ].join(' ')}
            id={inputId}
            ref={ref}
            {...props}
          />
          {rightElement ? <span className="ml-3 flex shrink-0">{rightElement}</span> : null}
        </span>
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

FormInput.displayName = 'FormInput';

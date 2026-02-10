import React from 'react';
import { useFormContext } from './BookingForm';
import type { FormInputProps } from '../booking';


const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  placeholder = '',
  required = false,
  type = 'text',
  min,
  step,
  disabled = false,
}) => {
  const form = useFormContext();

  const { error, ...inputProps } = form.getInputProps(name);

  const inputId = name.replace(/\./g, '-');

  return (
    <div className="space-y-1">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-slate-100"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={inputId}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={3}
          className={`block w-full rounded-lg border bg-slate-900/60 border-slate-700/80 px-3 py-2.5 text-sm text-slate-100 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/60 placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-60 resize-none align-top`}
          aria-invalid={!!error}
          {...(inputProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={inputId}
          type={type === 'number' ? 'number' : type}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          min={min}
          step={step}
          className="block w-full rounded-lg border bg-slate-900/60 border-slate-700/80 px-3 py-2.5 text-sm text-slate-100 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/60 placeholder:text-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
          aria-invalid={!!error}
          {...(inputProps as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error && (
        <p className="text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;
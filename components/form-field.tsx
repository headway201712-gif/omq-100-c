import type { InputHTMLAttributes } from 'react'

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  error?: string
}

export function FormField({ id, label, error, required, ...props }: FormFieldProps) {
  const errId = `${id}-err`
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label} {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        className="field-input"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        {...props}
      />
      {error && (
        <p className="err" id={errId}>
          {error}
        </p>
      )}
    </div>
  )
}

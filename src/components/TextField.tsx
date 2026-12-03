import { useId, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { tokens } from '../theme/tokens';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
};

export function TextField({
  label,
  error,
  helperText,
  id,
  type = 'text',
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && visible ? 'text' : type;

  return (
    <div className="field">
      <label className="field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className={`field__control${error ? ' field__control--error' : ''}`}>
        <input
          className="field__input"
          id={inputId}
          type={inputType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {isPassword && (
          <button
            className="field__visibility"
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? (
              <EyeOff aria-hidden="true" size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
            ) : (
              <Eye aria-hidden="true" size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
      {!error && helperText && (
        <p className="field__helper" id={`${inputId}-helper`}>
          {helperText}
        </p>
      )}
    </div>
  );
}

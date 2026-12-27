import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FormInputProps {
  id: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  label: string;
  error?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
  icon?: React.ReactNode;
}

const FormInput: React.FC<FormInputProps> = ({
  id,
  name,
  type,
  value,
  onChange,
  placeholder,
  label,
  error,
  required = false,
  showPasswordToggle = false,
  icon,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPasswordType = type === "password";
  const inputType = isPasswordType && showPassword ? "text" : type;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-haven-navy transition-colors duration-200"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative group">
        {/* Optional icon */}
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-haven-muted group-focus-within:text-haven-navy transition-colors duration-200">
            {icon}
          </div>
        )}

        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-3
            ${icon ? "pl-12" : ""}
            ${showPasswordToggle && isPasswordType ? "pr-12" : ""}
            bg-white border-2 rounded-xl
            text-haven-navy placeholder:text-haven-navy/40
            transition-all duration-300 ease-out
            ${error
              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              : "border-haven-navy/20 focus:border-glass-blue focus:ring-2 focus:ring-glass-blue/20"
            }
            focus:outline-none
            hover:border-haven-navy/40
          `}
          placeholder={placeholder}
          required={required}
        />

        {/* Password toggle button */}
        {showPasswordToggle && isPasswordType && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-haven-muted hover:text-haven-navy transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-glass-blue"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        )}

        {/* Focus indicator line */}
        <div
          className={`
            absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-haven-action hover:bg-haven-navy rounded-full
            transition-all duration-300 ease-out
            ${isFocused && !error ? "w-full opacity-100" : "w-0 opacity-0"}
          `}
        />
      </div>

      {/* Error message with animation */}
      <div className={`overflow-hidden transition-all duration-300 ${error ? "max-h-10 opacity-100" : "max-h-0 opacity-0"}`}>
        <p className="text-sm text-red-500 flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      </div>
    </div>
  );
};

export default FormInput;

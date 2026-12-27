import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import styles from "./auth.module.css";

interface FormInputProps extends Omit<ComponentPropsWithoutRef<"input">, "id"> {
  id: string;
  label: string;
  error?: string;
  showPasswordToggle?: boolean;
  icon?: ReactNode;
  action?: ReactNode;
}

export default function FormInput({
  id,
  label,
  type,
  error,
  showPasswordToggle,
  icon,
  action,
  ...props
}: FormInputProps) {
  const [visible, setVisible] = useState(false);
  const toggle = showPasswordToggle && type === "password";
  const describedBy = [props["aria-describedby"], error && id + "-error"].filter(Boolean).join(" ");

  return (
    <div className={styles.field}>
      <div className={styles.label}>
        <label htmlFor={id}>{label}</label>
        {action}
      </div>
      <div className={styles.control}>
        {icon && <span aria-hidden="true">{icon}</span>}
        <input
          {...props}
          id={id}
          type={toggle && visible ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
        />
        {toggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          >
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {error && (
        <p id={id + "-error"} role="alert" className={styles.fieldError}>
          {error}
        </p>
      )}
    </div>
  );
}

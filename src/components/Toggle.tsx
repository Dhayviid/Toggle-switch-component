type ToggleProps = {
  value: boolean;
  onChange: (nextValue: boolean) => void;
  disabled?: boolean;
  label: string;
};

const Toggle = ({ value, onChange, disabled = false, label }: ToggleProps) => {
  const handleToggle = () => {
    if (disabled) return;
    onChange(!value);
  };

  return (
    <label className={`toggle-container ${disabled ? "disabled" : ""}`}>
      <span>{label}</span>

      <button
        type="button"
        role="switch"
        aria-checked={value}
        disabled={disabled}
        onClick={handleToggle}
        className={`toggle ${value ? "on" : "off"}`}
      >
        <span className="toggle-thumb" />
      </button>
    </label>
  );
};

export default Toggle;

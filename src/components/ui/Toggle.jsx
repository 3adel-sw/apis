import { useState } from "react";

const Toggle = ({ 
  checked = false, 
  onChange,
  disabled = false,
  size = 'md',
  label,
  className = ''
}) => {
  const [isChecked, setIsChecked] = useState(checked);

  const handleChange = () => {
    if (disabled) return;
    const newState = !isChecked;
    setIsChecked(newState);
    onChange?.(newState);
  };

  const sizes = {
    sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'translate-x-4' },
    md: { track: 'w-11 h-6', thumb: 'w-5 h-5', translate: 'translate-x-5' },
    lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', translate: 'translate-x-7' },
  };

  const { track, thumb, translate } = sizes[size];

  return (
    <label className={`flex items-center gap-3 cursor-pointer select-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={handleChange}
        className={`
          ${track}
          relative inline-flex items-center rounded-full transition-colors duration-300
          ${isChecked ? 'bg-blue-600' : 'bg-gray-300'}
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        `}
      >
        <span
          className={`
            ${thumb}
            absolute left-0.5 bg-white rounded-full shadow-md
            transition-transform duration-300 ease-in-out
            ${isChecked ? translate : 'translate-x-0'}
          `}
        />
      </button>
      {label && (
        <span className="text-gray-700 text-sm font-medium">{label}</span>
      )}
    </label>
  );
};

export default Toggle;

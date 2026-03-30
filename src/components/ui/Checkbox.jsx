import { useState } from "react";

const Checkbox = ({ 
  label,
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  className = ''
}) => {
  const [isChecked, setIsChecked] = useState(checked);

  const handleChange = (e) => {
    if (disabled) return;
    setIsChecked(e.target.checked);
    onChange?.(e.target.checked);
  };

  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const checkSizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
  };

  return (
    <label className={`flex items-center gap-3 cursor-pointer select-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
        />
        <div className={`
          ${sizes[size]}
          rounded border-2 transition-all duration-200
          ${isChecked 
            ? 'bg-blue-600 border-blue-600' 
            : 'bg-white border-gray-300 hover:border-blue-400'
          }
        `}>
          {isChecked && (
            <svg
              className={`${checkSizes[size]} text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      {label && (
        <span className="text-gray-700 text-sm font-medium">{label}</span>
      )}
    </label>
  );
};

export default Checkbox;

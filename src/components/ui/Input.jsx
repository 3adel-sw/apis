import { useState } from "react";

const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  success,
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {Icon && iconPosition === 'left' && (
          <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-blue-500' : 'text-gray-400'}`}>
            <Icon size={20} />
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-3 rounded-xl border-2 transition-all duration-200
            placeholder:text-gray-400 placeholder:text-sm
            disabled:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-500
            ${Icon && iconPosition === 'left' ? 'pl-10' : ''}
            ${Icon && iconPosition === 'right' ? 'pr-10' : ''}
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200' 
              : success 
                ? 'border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200'
                : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
            }
            ${isFocused ? 'ring-2 ring-blue-100' : ''}
          `}
          {...props}
        />
        
        {Icon && iconPosition === 'right' && (
          <div className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-blue-500' : 'text-gray-400'}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
      
      {success && !error && (
        <p className="text-xs text-green-500 flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {success}
        </p>
      )}
    </div>
  );
};

export default Input;

import { useState, useRef, useEffect } from "react";

const Dropdown = ({
  trigger,
  children,
  align = 'left',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const alignments = {
    left: 'left-0',
    right: 'right-0',
    center: 'left-1/2 -translate-x-1/2',
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div 
            className={`
              absolute z-20 mt-2 min-w-48 bg-white rounded-xl border border-gray-100
              shadow-xl overflow-hidden
              ${alignments[align]}
            `}
            onClick={() => setIsOpen(false)}
          >
            {children}
          </div>
        </>
      )}
    </div>
  );
};

export const DropdownItem = ({ 
  children, 
  icon,
  onClick,
  danger = false,
  divider = false 
}) => {
  if (divider) {
    return <div className="border-t border-gray-100 my-1" />;
  }

  return (
    <button
      onClick={onClick}
      className={`
        w-full px-4 py-3 text-left flex items-center gap-3 transition-colors
        ${danger 
          ? 'text-red-600 hover:bg-red-50' 
          : 'text-gray-700 hover:bg-gray-50'
        }
      `}
    >
      {icon && <span className="text-gray-400">{icon}</span>}
      {children}
    </button>
  );
};

export default Dropdown;

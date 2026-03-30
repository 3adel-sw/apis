const Avatar = ({ 
  src, 
  alt = 'Avatar',
  name,
  size = 'md',
  status,
  rounded = true,
  className = '',
  ...props
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-xl',
    '2xl': 'w-24 h-24 text-2xl',
  };
  
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-red-500',
    away: 'bg-yellow-500',
  };
  
  const statusSizes = {
    xs: 'w-1.5 h-1.5 border',
    sm: 'w-2 h-2 border-[1.5px]',
    md: 'w-2.5 h-2.5 border-2',
    lg: 'w-3 h-3 border-2',
    xl: 'w-4 h-4 border-2',
    '2xl': 'w-5 h-5 border-2',
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const getBackgroundColor = (name) => {
    if (!name) return 'bg-gray-400';
    const colors = [
      'bg-red-500', 'bg-orange-500', 'bg-amber-500', 
      'bg-yellow-500', 'bg-lime-500', 'bg-green-500',
      'bg-emerald-500', 'bg-teal-500', 'bg-cyan-500',
      'bg-blue-500', 'bg-indigo-500', 'bg-violet-500',
      'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500',
    ];
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  return (
    <div className={`relative inline-block ${className}`} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`
            ${sizes[size]}
            ${rounded ? 'rounded-full' : 'rounded-lg'}
            object-cover border-2 border-white shadow-md
          `}
        />
      ) : (
        <div
          className={`
            ${sizes[size]}
            ${rounded ? 'rounded-full' : 'rounded-lg'}
            ${getBackgroundColor(name)}
            text-white font-semibold
            flex items-center justify-center border-2 border-white shadow-md
          `}
        >
          {getInitials(name)}
        </div>
      )}
      
      {status && (
        <span className={`
          absolute bottom-0 right-0 
          ${statusSizes[size]}
          ${statusColors[status]}
          ${rounded ? 'rounded-full' : 'rounded'}
          border-white
        `} />
      )}
    </div>
  );
};

export default Avatar;

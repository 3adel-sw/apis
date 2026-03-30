const Card = ({
  children,
  title,
  subtitle,
  image,
  footer,
  padding = true,
  hover = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`
        bg-white rounded-2xl border border-gray-100 shadow-sm
        ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : 'shadow-sm'}
        ${className}
      `}
      {...props}
    >
      {image && (
        <div className="relative overflow-hidden rounded-t-2xl">
          <img 
            src={image} 
            alt={title || 'Card image'} 
            className="w-full h-48 object-cover"
          />
        </div>
      )}
      
      {(title || subtitle) && (
        <div className="px-6 pt-6">
          {title && (
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
      )}
      
      <div className={padding ? 'p-6' : ''}>
        {children}
      </div>
      
      {footer && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;

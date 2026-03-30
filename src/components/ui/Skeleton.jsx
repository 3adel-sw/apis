const Skeleton = ({ 
  variant = 'text',
  width,
  height,
  rounded = false,
  circle = false,
  className = ''
}) => {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-6 w-3/4 rounded',
    avatar: 'h-12 w-12 rounded-full',
    thumbnail: 'h-48 w-full rounded-xl',
    button: 'h-10 w-24 rounded-xl',
    paragraph: 'h-24 w-full rounded-xl',
  };

  return (
    <div
      className={`
        bg-gray-200 animate-pulse
        ${circle ? 'rounded-full' : rounded ? 'rounded-lg' : ''}
        ${!width && !height ? variants[variant] : ''}
        ${className}
      `}
      style={{
        width: width || undefined,
        height: height || undefined,
      }}
    />
  );
};

export const SkeletonCard = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-6">
    <Skeleton variant="thumbnail" className="mb-4" />
    <Skeleton variant="title" className="mb-2" />
    <Skeleton variant="text" className="mb-2" />
    <Skeleton variant="text" width="w-2/3" />
  </div>
);

export const SkeletonList = ({ count = 3 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
        <Skeleton variant="avatar" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="title" />
          <Skeleton variant="text" />
        </div>
      </div>
    ))}
  </div>
);

export default Skeleton;

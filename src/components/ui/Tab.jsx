const Tab = ({ 
  tabs, 
  activeTab, 
  onChange,
  variant = 'underline',
  className = ''
}) => {

  return (
    <div className={`flex gap-1 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg
            ${variant === 'underline' ? (
              activeTab === tab.id 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            ) : variant === 'pill' ? (
              activeTab === tab.id 
                ? 'bg-white text-gray-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            ) : (
              activeTab === tab.id 
                ? 'bg-white text-gray-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            )}
          `}
        >
          {tab.icon && <span className="mr-2">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export const TabPanel = ({ children, activeTab, tabId }) => {
  if (activeTab !== tabId) return null;
  return <div className="mt-4">{children}</div>;
};

export default Tab;

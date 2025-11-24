import React from 'react';

const LoadingFallback: React.FC = () => {
  return (
    <div className="py-20 flex justify-center items-center bg-gray-950 text-white">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-8 w-8 bg-purple-500 rounded-full mb-4"></div>
        <div className="h-4 w-32 bg-gray-800 rounded"></div>
      </div>
    </div>
  );
};

export default LoadingFallback;
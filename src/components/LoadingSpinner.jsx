const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
      <p className="text-white mt-4">Loading weather data...</p>
    </div>
  );
};

export default LoadingSpinner;
const LoadingSpinner = ({ message = "Fetching trains..." }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-12">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-600 border-t-transparent" />
    <p className="text-sm text-slate-500">{message}</p>
  </div>
);

export default LoadingSpinner;

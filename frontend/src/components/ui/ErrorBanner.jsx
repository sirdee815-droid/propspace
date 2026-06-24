const ErrorBanner = ({ message }) => (
  <div className="rounded-md bg-red-50 border border-red-200 p-4 text-red-700 text-sm">
    {message || 'Something went wrong. Please try again.'}
  </div>
);

export default ErrorBanner;

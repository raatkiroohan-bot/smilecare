export default function Toast({ message, type = 'error' }) {
  if (!message) return null;
  const styles = type === 'success'
    ? 'bg-teal-light text-teal-dark border-teal/30'
    : 'bg-red-50 text-red-800 border-red-200';
  return (
    <div role="alert" className={`border rounded-lg px-4 py-3 text-sm font-medium ${styles}`}>
      {message}
    </div>
  );
}

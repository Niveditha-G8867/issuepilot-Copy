export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error" role="alert">
      <span>{message}</span>
      {onRetry && <button className="btn" onClick={onRetry}>Retry</button>}
    </div>
  );
}

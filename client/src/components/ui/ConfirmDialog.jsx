import { useEffect, useId, useRef, useState } from 'react';

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  confirmingLabel,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const messageId = useId();
  const [error, setError] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const handleEscape = (event) => {
    event.preventDefault();

    if (!isConfirming) {
      onCancel();
    }
  };

  const handleConfirm = async () => {
    setError('');
    setIsConfirming(true);

    try {
      await onConfirm();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleEscape}
      aria-labelledby={titleId}
      aria-describedby={messageId}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white p-6 shadow-xl backdrop:bg-slate-900/50"
    >
      <h2 id={titleId} className="text-lg font-bold">
        {title}
      </h2>
      <p id={messageId} className="mt-2 text-slate-600">
        {message}
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isConfirming}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium hover:bg-slate-300 disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isConfirming}
          className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:opacity-50"
        >
          {isConfirming ? confirmingLabel : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;

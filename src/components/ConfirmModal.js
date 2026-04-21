export default function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onCancel}>Bekor</button>
          <button className="modal-confirm" onClick={onConfirm}>O'chirish</button>
        </div>
      </div>
    </div>
  );
}

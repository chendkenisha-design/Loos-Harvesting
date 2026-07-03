import { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import './Toast.css';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info';
  title: string;
  description: string;
}

interface Props {
  messages: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function Toast({ messages, onDismiss }: Props) {
  return (
    <div className="toast-container">
      {messages.map((msg) => (
        <ToastItem key={msg.id} message={msg} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function ToastItem({
  message,
  onDismiss,
}: {
  message: ToastMessage;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(message.id);
    }, 6000);
    return () => clearTimeout(timer);
  }, [message.id, onDismiss]);

  const Icon = message.type === 'success' ? CheckCircle2 : Info;

  return (
    <div className={`toast toast--${message.type}`}>
      <div className="toast__icon">
        <Icon size={16} />
      </div>
      <div className="toast__content">
        <div className="toast__title">{message.title}</div>
        <div className="toast__description">{message.description}</div>
      </div>
      <button
        className="toast__close"
        onClick={() => onDismiss(message.id)}
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}

import { api } from '../../services/api';
import BarcodeGraphic from './BarcodeGraphic';

export default function MessagesInbox({ messages, token, onRefresh }) {
  const toggleRead = async (msg) => {
    await api.toggleMessageRead(msg._id, !msg.isRead, token);
    await onRefresh();
  };

  const handleDelete = async (id) => {
    await api.deleteMessage(id, token);
    await onRefresh();
  };

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-[#1B1B22]/60 p-10 text-center text-xs text-zinc-400">
        No visitor messages yet. Inquiries submitted via the Contact form will appear here as tickets.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {messages.map((msg, idx) => (
        <div
          key={msg._id}
          className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B22] sm:flex-row sm:items-stretch"
        >
          <div
            className={`flex shrink-0 items-center justify-center px-5 py-3 font-display text-xl sm:w-20 sm:py-0 ${
              msg.isRead ? 'bg-zinc-700 text-zinc-200' : 'bg-[#FF5A1F] text-[#09090D]'
            }`}
          >
            {String(idx + 1).padStart(2, '0')}
          </div>

          <div className="flex-1 px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-white">{msg.subject}</h3>
              {!msg.isRead && (
                <span className="rounded-full bg-[#FF5A1F]/20 px-2 py-0.5 text-[10px] font-bold text-[#FF5A1F]">
                  NEW
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono-label text-[11px] text-zinc-400">
              {msg.name} ({msg.email}) · {new Date(msg.createdAt).toLocaleString()}
            </p>
            <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-zinc-300">
              {msg.message}
            </p>
          </div>

          <div className="relative hidden w-px border-l border-dashed border-white/20 sm:block">
            <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-[#121218]" />
            <span className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full bg-[#121218]" />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-dashed border-white/15 px-5 py-3 sm:w-44 sm:flex-col sm:justify-center sm:gap-2 sm:border-t-0">
            <BarcodeGraphic className="h-6 w-24 text-zinc-400" opacity={0.55} />
            <div className="flex items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => toggleRead(msg)}
                className="text-zinc-200 hover:text-[#FF5A1F]"
              >
                {msg.isRead ? 'Unread' : 'Mark Read'}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(msg._id)}
                className="text-rose-400 hover:text-rose-300"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useState } from "react";

const TELEGRAM_NUMBERS = ["09771304647", "09123421341"];

export function TelegramChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedNumber, setSelectedNumber] = useState(TELEGRAM_NUMBERS[0]);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      return;
    }

    try {
      setIsSending(true);
      setStatusMessage("");

      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient: selectedNumber,
          message: trimmedMessage,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || "Unable to send message right now.");
      }

      setStatusMessage("Message sent successfully.");
      setMessage("");
    } catch (error) {
      setStatusMessage(error.message || "Unable to send message right now.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-5 z-[60] md:right-8">
      {isOpen ? (
        <div className="mb-3 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-[#229ED9]/30 bg-white shadow-[0_16px_45px_rgba(34,158,217,0.28)]">
          <div className="flex items-center justify-between bg-[#229ED9] px-4 py-3 text-white">
            <p className="text-sm font-medium">Chat on Telegram</p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md px-2 py-1 text-xs transition hover:bg-white/15"
              aria-label="Close Telegram chat widget"
            >
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-3 p-4">
            <label className="text-xs font-medium uppercase tracking-[0.12em] text-ink-light">
              Recipient Number
              <select
                value={selectedNumber}
                onChange={(event) => setSelectedNumber(event.target.value)}
                className="mt-2 h-10 w-full rounded-xl border border-stone bg-cream px-3 text-sm text-ink outline-none transition focus:border-[#229ED9]"
              >
                {TELEGRAM_NUMBERS.map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium uppercase tracking-[0.12em] text-ink-light">
              Message
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message and send it to Telegram"
                className="mt-2 w-full resize-none rounded-xl border border-stone bg-cream px-3 py-2 text-sm text-ink outline-none transition focus:border-[#229ED9]"
              />
            </label>

            <button
              type="submit"
              disabled={!message.trim() || isSending}
              className="rounded-full bg-[#229ED9] px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSending ? "Sending..." : "Send to Telegram"}
            </button>
            <p className="text-xs text-ink-light">
              Messages are sent directly from this widget.
            </p>
            {statusMessage ? <p className="text-xs text-ink-light">{statusMessage}</p> : null}
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Open Telegram chat widget"
        className="group inline-flex items-center gap-3 rounded-full bg-[#229ED9] px-4 py-3 text-white shadow-[0_12px_30px_rgba(34,158,217,0.35)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(34,158,217,0.45)]"
      >
        <span className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 -translate-x-full whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 md:block">
          Chat on Telegram
        </span>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M9.78 16.62 9.4 21c.54 0 .77-.23 1.05-.5l2.52-2.41 5.22 3.82c.96.53 1.64.25 1.9-.89l3.44-16.12.01-.01c.31-1.44-.52-2-1.45-1.65L1.86 11.03c-1.38.54-1.36 1.31-.24 1.66l5.56 1.73L20.08 6.4c.61-.4 1.17-.18.72.22" />
        </svg>
        <span className="text-sm font-medium">Telegram</span>
      </button>
    </div>
  );
}

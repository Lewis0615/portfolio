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
        <div className="mb-3 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-accent/30 bg-surface shadow-[0_16px_45px_rgba(59,130,246,0.18)]">
          <div className="flex items-center justify-between bg-accent px-4 py-3 text-white">
            <p className="text-sm font-medium">Chat on Telegram</p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-h-11 rounded-md px-3 py-2 text-xs transition duration-300 hover:bg-white/15"
              aria-label="Close Telegram chat widget"
            >
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-3 p-4">
            <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              Recipient Number
              <select
                value={selectedNumber}
                onChange={(event) => setSelectedNumber(event.target.value)}
                className="ui-input mt-2 w-full"
              >
                {TELEGRAM_NUMBERS.map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              Message
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message and send it to Telegram"
                className="ui-input mt-2 w-full resize-none"
              />
            </label>

            <button
              type="submit"
              disabled={!message.trim() || isSending}
              className="ui-button border border-accent/40 bg-accent px-4 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {isSending ? "Sending..." : "Send to Telegram"}
            </button>
            <p className="text-xs text-muted">
              Messages are sent directly from this widget.
            </p>
            {statusMessage ? <p className="text-xs text-muted">{statusMessage}</p> : null}
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Open Telegram chat widget"
        className="group ui-button relative inline-flex items-center gap-3 border border-accent/30 bg-accent px-4 text-white shadow-[0_12px_30px_rgba(59,130,246,0.28)]"
      >
        <span className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 -translate-x-full whitespace-nowrap rounded-full bg-page px-3 py-1 text-xs font-medium text-text opacity-0 transition duration-300 group-hover:opacity-100 md:block">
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

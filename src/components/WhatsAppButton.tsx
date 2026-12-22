const WHATSAPP_URL =
  "https://wa.me/916380240413?text=Hi%20Crafterz%20Prime%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20project.";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crafterz Prime Tech on WhatsApp"
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:scale-[1.06] active:scale-[0.96] transition-transform duration-200"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#61FD7D" />
            <stop offset="100%" stopColor="#0BC03C" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#waGrad)" />
        <path
          fill="#FFFFFF"
          d="M60.2 22C39.2 22 22.1 38.9 22.1 59.8c0 7.1 2 14 5.7 20l-6 21.8 22.4-5.9c5.8 3.1 12.2 4.8 18.8 4.8h.1c21 0 38.1-16.9 38.1-37.8C101.2 38.9 81.2 22 60.2 22zm0 68.9c-5.9 0-11.7-1.6-16.8-4.6l-1.2-.7-13.3 3.5 3.6-12.9-.8-1.3c-3.3-5.2-5.1-11.3-5.1-17.5 0-18.1 14.9-32.9 33.2-32.9 8.9 0 17.2 3.4 23.5 9.7 6.3 6.2 9.7 14.5 9.7 23.3 0 18.2-14.9 33.4-32.8 33.4zm18.2-24.9c-1-.5-5.9-2.9-6.8-3.2-.9-.3-1.6-.5-2.2.5-.7 1-2.6 3.2-3.2 3.9-.6.7-1.2.8-2.2.3-1-.5-4.2-1.5-8-4.9-3-2.6-5-5.9-5.6-6.9-.6-1-.1-1.5.4-2 .5-.5 1-1.2 1.5-1.8.5-.6.7-1 1-1.7.3-.7.2-1.3-.1-1.8-.3-.5-2.2-5.4-3.1-7.4-.8-1.9-1.6-1.7-2.2-1.7h-1.9c-.7 0-1.7.3-2.6 1.3-.9 1-3.5 3.4-3.5 8.2s3.6 9.5 4.1 10.2c.5.7 7 10.7 17 15 2.4 1 4.2 1.6 5.7 2.1 2.4.8 4.6.7 6.3.4 1.9-.3 5.9-2.4 6.7-4.7.8-2.3.8-4.3.6-4.7-.3-.5-.9-.7-1.9-1.2z"
        />
      </svg>
    </a>
  );
}


function FloatingChatbot() {
  return (
    <button
          aria-label="Open Support Chat"
          className="fixed bottom-6 right-6 h-14 w-14 bg-primary rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-transform z-[100] focus:outline-none focus:ring-4 focus:ring-primary/30"
        >
          <span className="material-symbols-outlined text-2xl">
            chat_bubble
          </span>
        </button>
  )
}

export default FloatingChatbot

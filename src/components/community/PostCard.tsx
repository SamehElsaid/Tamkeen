interface PostCardProps {
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  timeAgo: string;
  content: string | React.ReactNode;
  likes: number;
  comments: number;
  shares?: number;
  mediaType?: 'text' | 'image' | 'video';
  mediaUrl?: string;
  mediaAlt?: string;
  videoDuration?: string;
}

export default function PostCard({
  authorName,
  authorRole,
  authorAvatar,
  timeAgo,
  content,
  likes,
  comments,
  shares,
  mediaType = 'text',
  mediaUrl,
  mediaAlt,
  videoDuration,
}: PostCardProps) {
  return (
    <article className="bg-white dark:bg-[#222] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className={`p-4 sm:p-5 ${mediaType !== 'text' ? 'pb-0' : ''}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <a className="shrink-0" href="#">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full size-12 border border-gray-200 dark:border-gray-700"
                data-alt={`Profile picture of ${authorName}`}
                style={{
                  backgroundImage: `url("${authorAvatar}")`,
                }}
              />
            </a>
            <div>
              <a
                className="block text-base font-bold text-primary dark:text-white hover:underline"
                href="#"
              >
                {authorName}
              </a>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {authorRole} • {timeAgo}
              </p>
            </div>
          </div>
          <button
            aria-label="Post options"
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
          >
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
        {/* Content */}
        <div className="mb-4">
          {typeof content === 'string' ? (
            <p className="text-base sm:text-lg leading-relaxed text-primary dark:text-white">
              {content}
            </p>
          ) : (
            <div className="text-base sm:text-lg leading-relaxed text-primary dark:text-white">
              {content}
            </div>
          )}
          {mediaType === 'image' && mediaUrl && (
            <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 mt-4">
              <img
                alt={mediaAlt || 'Post image'}
                className="w-full h-auto object-cover max-h-[400px]"
                src={mediaUrl}
              />
            </div>
          )}
          {mediaType === 'video' && mediaUrl && (
            <div
              aria-label={mediaAlt || 'Play video'}
              className="relative rounded-xl overflow-hidden bg-black aspect-video group cursor-pointer mt-4"
              role="button"
            >
              <div
                className="absolute inset-0 bg-center bg-cover opacity-60 group-hover:opacity-50 transition-opacity"
                data-alt={mediaAlt || 'Video thumbnail'}
                style={{
                  backgroundImage: `url("${mediaUrl}")`,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 border border-white/40 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white text-5xl">
                    play_arrow
                  </span>
                </div>
              </div>
              {videoDuration && (
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                  {videoDuration}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
        {/* Interaction Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 pb-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-blue-600 text-[18px]">
              thumb_up
            </span>
            <span>{likes}</span>
          </div>
          <div className="flex gap-3">
            <span>{comments} comments</span>
            {shares !== undefined && <span>{shares} shares</span>}
          </div>
        </div>
        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 mt-1">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium transition-colors">
            <span className="material-symbols-outlined">thumb_up</span>
            Like
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium transition-colors">
            <span className="material-symbols-outlined">comment</span>
            Comment
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium transition-colors">
            <span className="material-symbols-outlined">share</span>
            Share
          </button>
        </div>
      </div>
    </article>
  );
}


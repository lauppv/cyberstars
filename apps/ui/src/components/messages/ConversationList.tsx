import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ConversationDTO } from '@cyberstars/shared/messages';
import { Avatar } from '../ui/Avatar';
import { Link } from 'react-router';
import { Inbox, Search, X } from 'lucide-react';
import { EmptyState } from '../ui/EmptyState';
import i18next from 'i18next';
import { emoticonsToEmoji } from './emoticons';

// When the last message came: its time today, else its day ("22 nov.")
function shortWhen(iso: string): string {
  const at = new Date(iso);
  const today = new Date().toDateString() === at.toDateString();
  return today
    ? at.toLocaleTimeString(i18next.language, { hour: '2-digit', minute: '2-digit' })
    : at.toLocaleDateString(i18next.language, { day: 'numeric', month: 'short' });
}

// A name as the search reads it: no case and no accents, so "stefan" finds Ștefan
// (ș and the older ş alike)
function searchable(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function ConversationList({
  conversations,
  selectedId,
  currentUserId,
  showEmoji = true,
  onSelect,
}: {
  conversations: ConversationDTO[];
  selectedId: number | null;
  currentUserId: number;
  // The last message shows :) and :D as emoji, as the thread does
  showEmoji?: boolean;
  onSelect: (id: number) => void;
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const box = useRef<HTMLInputElement>(null);

  if (conversations.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title={t('messages.emptyInbox')}
        hint={t('messages.emptyInboxHint')}
        action={
          <Link to="/connections" className="btn btn-secondary btn-sm">
            {t('connections.title')}
          </Link>
        }
      />
    );
  }

  // Only the list already loaded: the inbox holds every conversation
  const wanted = searchable(query.trim());
  const shown = wanted
    ? conversations.filter((c) => searchable(c.other.name).includes(wanted))
    : conversations;

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="px-3 py-2 border-b border-[var(--border)] flex-shrink-0">
        <div className="relative">
          <Search
            size={14}
            aria-hidden="true"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text3)] pointer-events-none"
          />
          <input
            ref={box}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                e.preventDefault();
                setQuery('');
              }
            }}
            placeholder={t('messages.searchPlaceholder')}
            aria-label={t('messages.searchPlaceholder')}
            maxLength={100}
            className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-sm)] text-[var(--text)] text-[13px] pl-8 pr-8 py-1.5 outline-none transition focus:border-[var(--accent)] [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                box.current?.focus();
              }}
              aria-label={t('messages.searchClear')}
              title={t('messages.searchClear')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center rounded-[var(--radius-sm)] text-[var(--text3)] hover:text-[var(--text)] bg-transparent border-0 cursor-pointer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">
        {shown.length === 0 && (
          <p className="m-0 px-4 py-6 text-center text-[13px] text-[var(--text3)]">
            {t('messages.searchNone')}
          </p>
        )}
        {shown.map((c) => {
          const preview = c.lastMessage
            ? c.lastMessage.deleted
              ? t('messages.deletedMessage')
              : `${c.lastMessage.senderId === currentUserId ? t('messages.youPrefix') : ''}${showEmoji ? emoticonsToEmoji(c.lastMessage.content) : c.lastMessage.content}`
            : t('messages.noMessagesYet');
          const unread = c.unreadCount > 0;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`w-full text-left px-3 py-3 flex items-center gap-3 border-b border-[var(--border)] last:border-b-0 transition cursor-pointer bg-transparent border-x-0 border-t-0 hover:bg-[var(--surface2)] ${
                selectedId === c.id
                  ? 'bg-[var(--accent)]/10 shadow-[inset_2px_0_0_var(--accent)]'
                  : ''
              }`}
            >
              <Avatar url={c.other.avatarUrl} userId={c.other.id} size={40} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`truncate text-[13.5px] text-[var(--text)] ${unread ? 'font-bold' : 'font-semibold'}`}
                  >
                    {c.other.name}
                  </span>
                  {c.lastMessage && (
                    <span
                      className={`flex-shrink-0 text-[11px] tabular-nums ${unread ? 'text-[var(--text)]' : 'text-[var(--text3)]'}`}
                    >
                      {shortWhen(c.lastMessage.createdAt)}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <span
                    className={`truncate text-[12.5px] ${unread ? 'text-[var(--text)] font-medium' : 'text-[var(--text3)]'}`}
                  >
                    {preview}
                  </span>
                  {unread && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[10px] font-bold leading-[18px] text-center tabular-nums flex-shrink-0">
                      {c.unreadCount > 9 ? '9+' : c.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

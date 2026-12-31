import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Ban, Check, CheckCheck, Smile, Trash2 } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import i18next from 'i18next';
import { useMessages } from '../../context/MessagesContext';
import { useUserSocketFrames } from '../../context/UserSocketContext';
import { useCatchUp } from '../../hooks/useCatchUp';
import { MessageComposer } from './MessageComposer';
import { MessageActions } from './MessageActions';
import { BlockDialog, ConfirmDialog } from './ConfirmDialog';
import { emoticonsToEmoji } from './emoticons';
import { dayLabel, messagePlaces } from './messageGroups';
import { typingThrottle, useTypingIndicator } from './typing';
import * as blocksService from '../../services/blocksService';
import { UserLink } from '../ui/UserLink';
import { LoadError } from '../ui/LoadError';
import { useAutoGrow } from '../../hooks/useAutoGrow';
import * as messagesService from '../../services/messagesService';
import type {
  ConversationDTO,
  ConversationParticipant,
  MessageDTO,
  MessageReactionDTO,
} from '@cyberstars/shared/messages';
import type { UserSocketFrame } from '@cyberstars/shared/notifications';

function timeLabel(iso: string): string {
  return new Date(iso).toLocaleTimeString(i18next.language, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// The whole date and time, for the tooltip over a message (e.g. "Friday, 17 July 2026, 14:32").
function dateTimeLabel(iso: string): string {
  return new Date(iso).toLocaleString(i18next.language, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

type Change = (messages: MessageDTO[]) => MessageDTO[];

// Draws the thread again at the reader's midnight, so an open thread moves
// Today to Yesterday without waiting for a new message.
function useMidnight() {
  const [day, setDay] = useState(() => new Date().toDateString());
  useEffect(() => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const id = setTimeout(() => setDay(new Date().toDateString()), midnight.getTime() - Date.now());
    return () => clearTimeout(id);
  }, [day]);
}

// The line between two days of the conversation; a screen reader hears it as
// a divider with the day, not as part of a message
function DayLine({ label }: { label: string }) {
  return (
    <div
      role="separator"
      aria-label={label}
      className="flex items-center gap-3 mt-4 mb-3 first:mt-0 text-[11px] font-medium text-[var(--text3)]"
    >
      <span aria-hidden className="flex-1 h-px bg-[var(--border)]" />
      <span>{label}</span>
      <span aria-hidden className="flex-1 h-px bg-[var(--border)]" />
    </div>
  );
}

/** The server's reason in the page's language, else a general one. */
function errMsg(err: unknown): string {
  return err instanceof Error && err.message ? err.message : i18next.t('common.somethingWrong');
}

// The server ships raw per-user rows; group them per emoji here so `active`
// reflects the viewing user without per-viewer shaping server-side.
function groupReactions(reactions: MessageReactionDTO[], currentUserId: number) {
  const groups = new Map<string, { count: number; active: boolean }>();
  for (const r of reactions) {
    const g = groups.get(r.emoji) ?? { count: 0, active: false };
    g.count += 1;
    if (r.userId === currentUserId) g.active = true;
    groups.set(r.emoji, g);
  }
  return Array.from(groups, ([emoji, g]) => ({ emoji, ...g }));
}

function ThreadHeader({
  other,
  onBack,
  showEmoji,
  onShowEmoji,
  onBlocked,
  onDelete,
}: {
  other: ConversationParticipant;
  onBack: () => void;
  // The account's switch: messages show :) and :D as emoji, or as typed
  showEmoji: boolean;
  onShowEmoji: (on: boolean) => void;
  // Set where Block is offered: after the block the conversation is hidden
  onBlocked?: () => void;
  // Set on a conversation that exists: deletes it only for the current user
  onDelete?: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const block = async () => {
    await blocksService.block(other.id);
    setConfirming(false);
    onBlocked?.();
  };
  return (
    <div className="flex items-center gap-2 px-3 sm:px-4 h-[60px] border-b border-[var(--border)] flex-shrink-0">
      <button
        onClick={onBack}
        className="@2xl:hidden w-8 h-8 -ml-1 flex items-center justify-center rounded-full text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--surface2)] bg-transparent border-none cursor-pointer transition"
        aria-label={t('messages.back')}
      >
        <ArrowLeft size={18} aria-hidden />
      </button>
      <UserLink userId={other.id} className="flex items-center gap-3 min-w-0">
        <Avatar url={other.avatarUrl} userId={other.id} size={36} />
        <span className="font-semibold text-[15px] text-[var(--text)] truncate">{other.name}</span>
      </UserLink>
      <div className="ml-auto flex-shrink-0 flex items-center gap-1">
        <button
          onClick={() => onShowEmoji(!showEmoji)}
          aria-pressed={showEmoji}
          aria-label={t('messages.showEmoji')}
          title={t('messages.showEmoji')}
          className={`w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] hover:bg-[var(--surface2)] bg-transparent border-none cursor-pointer transition ${
            showEmoji ? 'text-[var(--accent)]' : 'text-[var(--text3)] hover:text-[var(--text)]'
          }`}
        >
          <Smile size={15} aria-hidden />
        </button>
        {onDelete && (
          <button
            onClick={() => setDeleting(true)}
            aria-label={t('messages.deleteConversation')}
            title={t('messages.deleteConversation')}
            className="w-8 h-8 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text3)] hover:text-[var(--error)] hover:bg-[var(--error)]/10 bg-transparent border-none cursor-pointer transition"
          >
            <Trash2 size={15} aria-hidden />
          </button>
        )}
        {onBlocked && !other.staff && (
          <button
            onClick={() => setConfirming(true)}
            className="flex items-center gap-1.5 h-8 px-2.5 rounded-[var(--radius-sm)] text-[12px] text-[var(--text3)] hover:text-[var(--error)] hover:bg-[var(--error)]/10 bg-transparent border-none cursor-pointer transition"
          >
            <Ban size={14} aria-hidden />
            {t('block.block')}
          </button>
        )}
      </div>
      {confirming && (
        <BlockDialog name={other.name} onConfirm={block} onClose={() => setConfirming(false)} />
      )}
      {deleting && onDelete && (
        <ConfirmDialog
          title={t('messages.deleteConversationTitle')}
          confirmLabel={t('messages.delete')}
          danger
          onConfirm={onDelete}
          onClose={() => setDeleting(false)}
        >
          {t('messages.deleteConversationText', { name: other.name })}
        </ConfirmDialog>
      )}
    </div>
  );
}

// How near the bottom still counts as reading the newest messages
const BOTTOM_PX = 40;

// The edit box grows with the text like the message box, though higher, since
// it edits a message already written
const EDIT_MAX_PX = 240;

// A message edited in place: it opens as tall as the message with the caret at
// its end, grows as it is written, and keeps itself, its hint and its buttons
// in sight inside the thread
function MessageEditor({
  draft,
  error,
  onChange,
  onSave,
  onCancel,
}: {
  draft: string;
  error: string | null;
  onChange: (draft: string) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  useAutoGrow(boxRef, draft, EDIT_MAX_PX);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
    box.scrollTop = box.scrollHeight;
  }, []);

  // After the height is set (the hook's layout effect runs first): a message at
  // the top or the bottom of the thread would leave part of the box outside it
  useLayoutEffect(() => {
    rootRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [draft, error]);

  return (
    <div ref={rootRef} className="flex flex-col gap-1 items-end w-full">
      <textarea
        ref={boxRef}
        value={draft}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSave();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            onCancel();
          }
        }}
        rows={1}
        maxLength={2000}
        aria-label={t('messages.edit')}
        className="block w-full resize-none min-h-[40px] px-3.5 py-2 rounded-2xl bg-[var(--glass)] border border-[var(--border)] text-[13px] leading-5 text-[var(--text)] focus:outline-none focus:border-[var(--accent)]/60"
      />
      <div className="flex items-center gap-2 text-[10px] text-[var(--text3)]">
        <span>{t('messages.editHint')}</span>
        <button
          onClick={onCancel}
          className="hover:text-[var(--text)] bg-transparent border-none cursor-pointer"
        >
          {t('messages.cancel')}
        </button>
        <button
          onClick={onSave}
          className="text-[var(--accent)] hover:brightness-125 bg-transparent border-none cursor-pointer font-semibold"
        >
          {t('messages.save')}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-[12px] text-[var(--error)]">
          {error}
        </p>
      )}
    </div>
  );
}

// A conversation not created yet: its first message creates it, and the page
// then shows the real thread in its place
export function DraftThread({
  other,
  onSend,
  showEmoji,
  onShowEmoji,
  onBack,
}: {
  other: ConversationParticipant;
  onSend: (content: string) => Promise<void>;
  showEmoji: boolean;
  onShowEmoji: (on: boolean) => void;
  onBack: () => void;
}) {
  const [sendError, setSendError] = useState<string | null>(null);
  const send = async (content: string) => {
    try {
      await onSend(content);
    } catch (err) {
      setSendError(errMsg(err));
      throw err; // the composer keeps the text
    }
  };
  return (
    <div className="flex flex-col h-full">
      <ThreadHeader other={other} onBack={onBack} showEmoji={showEmoji} onShowEmoji={onShowEmoji} />
      <div className="flex-1 chat-glow" />
      <MessageComposer onSend={send} error={sendError} />
    </div>
  );
}

export function MessageThread({
  conversation,
  currentUserId,
  showEmoji,
  onShowEmoji,
  onBack,
}: {
  conversation: ConversationDTO;
  currentUserId: number;
  // Shown, never saved: the message stays as typed, so the switch works on old ones too
  showEmoji: boolean;
  onShowEmoji: (on: boolean) => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const { setActiveConversation, markConversationRead, refresh, dropConversation } = useMessages();
  const conversationId = conversation.id;

  const [messages, setMessages] = useState<MessageDTO[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  // Bumped by Try again to load the history once more
  const [attempt, setAttempt] = useState(0);
  // The message being edited inline, plus its working draft. null = not editing.
  const [editing, setEditing] = useState<{ id: number; draft: string } | null>(null);
  // Why the last try failed, each shown next to what failed until it goes through
  const [olderError, setOlderError] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  // The message being reported (its dialog open), with the student's note
  const [reporting, setReporting] = useState<{ id: number; note: string } | null>(null);
  const [reported, setReported] = useState(false);
  // Any action that goes through clears them all
  const clearErrors = useCallback(() => {
    setOlderError(null);
    setSendError(null);
    setEditError(null);
    setActionError(null);
  }, []);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Scroll height before a load-older prepend, so the effect below can restore
  // the reading position instead of jumping to the bottom.
  const prependRef = useRef<{ height: number; top: number } | null>(null);
  // Newest unseen message id while the tab is hidden; flushed on visibility.
  const pendingReadRef = useRef<number | null>(null);

  // Mark everything up to the newest message read (server + inbox badge). If
  // the tab is hidden the user hasn't actually seen it, so defer until visible so
  // read receipts aren't sent for a background tab.
  const markReadUpTo = useCallback(
    (upToMessageId: number) => {
      if (document.visibilityState !== 'visible') {
        pendingReadRef.current = Math.max(pendingReadRef.current ?? 0, upToMessageId);
        return;
      }
      messagesService.markRead(conversationId, upToMessageId).catch(() => {});
      markConversationRead(conversationId);
    },
    [conversationId, markConversationRead],
  );

  useEffect(() => {
    const flush = () => {
      const pending = pendingReadRef.current;
      if (document.visibilityState === 'visible' && pending != null) {
        pendingReadRef.current = null;
        markReadUpTo(pending);
      }
    };
    document.addEventListener('visibilitychange', flush);
    return () => document.removeEventListener('visibilitychange', flush);
  }, [markReadUpTo]);

  // The changes made while a page is on its way: a live frame, or something the
  // student did
  const changesRef = useRef<Change[] | null>(null);
  const change = useCallback((next: Change) => {
    changesRef.current?.push(next);
    setMessages(next);
  }, []);

  // Reads the newest page, oldest message first. It can be older than what
  // changed here while it was on its way, so `replay` makes those changes again
  // on top of it.
  const readNewest = useCallback(async () => {
    const changes: Change[] = [];
    changesRef.current = changes;
    try {
      const res = await messagesService.getHistory(conversationId);
      const replay: Change = (messages) => changes.reduce((now, next) => next(now), messages);
      return { page: [...res.messages].reverse(), hasMore: res.hasMore, replay };
    } finally {
      if (changesRef.current === changes) changesRef.current = null;
    }
  }, [conversationId]);

  // The newest message the server sent here, in a page or live. Not one the
  // student sent: while the socket is down it's newer than the ones missed.
  const newestRef = useRef(0);
  // Set from the socket's return until the thread has caught up: the newest
  // message from before the drop, and whether one came live since, which isn't
  // marked read while others before it are missing
  const behindRef = useRef<{ from: number; unread: boolean } | null>(null);
  // Bumped when the thread starts over, so older messages asked for before
  // that aren't joined to it
  const startsRef = useRef(0);

  // Load history whenever the open conversation changes.
  useEffect(() => {
    setActiveConversation(conversationId);
    let cancelled = false;
    setLoading(true); // eslint-disable-line react-hooks/set-state-in-effect
    readNewest()
      .then(({ page, hasMore: more, replay }) => {
        if (cancelled) return;
        setMessages(replay(page));
        setHasMore(more);
        const newest = page[page.length - 1];
        if (!newest) return;
        newestRef.current = Math.max(newestRef.current, newest.id);
        markReadUpTo(newest.id);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
      pendingReadRef.current = null; // a deferred read must not leak across conversations
      setActiveConversation(null);
    };
  }, [conversationId, setActiveConversation, markReadUpTo, readNewest, attempt]);

  const retryLoad = () => {
    setLoadFailed(false);
    setAttempt((a) => a + 1);
  };

  // Whether the other person is typing, and the signal that tells them this
  // student is (at most once every few seconds, never saved)
  const { typing: otherTyping, heard: heardTyping, stop: stopTyping } = useTypingIndicator();
  const typing = useMemo(
    () =>
      typingThrottle(() => {
        messagesService.sendTyping(conversationId).catch(() => {});
      }),
    [conversationId],
  );

  // Live frames for this conversation.
  const onFrame = useCallback(
    (frame: UserSocketFrame) => {
      if (frame.channel !== 'dm') return;
      if (frame.type === 'message' && frame.payload.conversationId === conversationId) {
        const msg = frame.payload;
        change((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
        newestRef.current = Math.max(newestRef.current, msg.id);
        if (msg.senderId !== currentUserId) {
          if (behindRef.current) behindRef.current.unread = true;
          else markReadUpTo(msg.id);
          stopTyping();
        }
      } else if (frame.type === 'typing' && frame.payload.conversationId === conversationId) {
        if (frame.payload.userId !== currentUserId) heardTyping();
      } else if (
        (frame.type === 'edited' || frame.type === 'deleted') &&
        frame.payload.conversationId === conversationId
      ) {
        const msg = frame.payload;
        change((prev) => prev.map((m) => (m.id === msg.id ? msg : m)));
      } else if (frame.type === 'reaction' && frame.payload.conversationId === conversationId) {
        const { messageId, reactions } = frame.payload;
        change((prev) => prev.map((m) => (m.id === messageId ? { ...m, reactions } : m)));
      } else if (frame.type === 'read' && frame.payload.conversationId === conversationId) {
        // Only the *other* participant's read marks my messages as seen. The
        // frame is also echoed to my own tabs (to sync the inbox badge), and
        // applying that echo here would fake read receipts.
        if (frame.payload.readerId === currentUserId) return;
        const upTo = frame.payload.upToMessageId;
        const at = new Date().toISOString();
        change((prev) =>
          prev.map((m) =>
            m.senderId === currentUserId && !m.readAt && m.id <= upTo ? { ...m, readAt: at } : m,
          ),
        );
      }
    },
    [conversationId, currentUserId, change, markReadUpTo, heardTyping, stopTyping],
  );
  useUserSocketFrames(onFrame);

  // What was sent, edited or read while the socket was down never came, so the
  // newest page is read again and takes the place of what the thread holds of it
  useCatchUp(async (current) => {
    // A history still on its way may have been read before the socket was back
    if (loading || loadFailed) {
      retryLoad();
      return;
    }
    const behind = (behindRef.current ??= { from: newestRef.current, unread: false });
    const { page, hasMore: more, replay } = await readNewest();
    if (!current()) return;
    behindRef.current = null;
    if (page.length === 0) return;
    const first = page[0].id;
    const last = page[page.length - 1].id;
    // More came than a page holds: the thread starts over from this one, and
    // Load older messages leads to the rest
    const gap = more && first > behind.from;
    if (gap) {
      startsRef.current++;
      setHasMore(true);
    }
    setMessages((prev) =>
      replay([
        ...(gap ? [] : prev.filter((m) => m.id < first)),
        ...page,
        ...prev.filter((m) => m.id > last),
      ]),
    );
    newestRef.current = Math.max(newestRef.current, last);
    if (behind.unread || page.some((m) => m.senderId !== currentUserId && !m.readAt)) {
      markReadUpTo(newestRef.current);
    }
  });

  // Whether the thread was at its newest message when last scrolled, and which
  // message was the newest then
  const atBottomRef = useRef(true);
  const newestIdRef = useRef<number | null>(null);
  const onThreadScroll = () => {
    const el = scrollRef.current;
    if (el) atBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_PX;
  };

  // Go to a new message, and stay at the bottom for one already read there that
  // changed (a reaction, an edit); a change to one further up (a reaction from
  // its ⋮) leaves the reading place alone. After a load-older prepend the
  // reading position is restored instead.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const newestId = messages[messages.length - 1]?.id ?? null;
    const prepend = prependRef.current;
    if (prepend) {
      prependRef.current = null;
      el.scrollTop = prepend.top + (el.scrollHeight - prepend.height);
    } else if (newestId !== newestIdRef.current || atBottomRef.current) {
      el.scrollTop = el.scrollHeight;
      atBottomRef.current = true;
    }
    newestIdRef.current = newestId;
  }, [messages]);

  // The typing line shows under the newest message, so a reader at the bottom
  // keeps it in sight
  useEffect(() => {
    const el = scrollRef.current;
    if (el && otherTyping && atBottomRef.current) el.scrollTop = el.scrollHeight;
  }, [otherTyping]);

  // A thread that gets shorter (the message box growing, a phone's keyboard)
  // keeps its newest message in sight
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const resized = new ResizeObserver(() => {
      if (atBottomRef.current) el.scrollTop = el.scrollHeight;
    });
    resized.observe(el);
    return () => resized.disconnect();
  }, []);

  const loadOlder = useCallback(() => {
    const oldest = messages[0]?.id;
    if (oldest == null) return;
    const start = startsRef.current;
    messagesService
      .getHistory(conversationId, 30, oldest)
      .then((res) => {
        if (start !== startsRef.current) return;
        const el = scrollRef.current;
        if (el) prependRef.current = { height: el.scrollHeight, top: el.scrollTop };
        setMessages((prev) => [...[...res.messages].reverse(), ...prev]);
        setHasMore(res.hasMore);
        clearErrors();
      })
      .catch((err: unknown) => {
        if (start === startsRef.current) setOlderError(errMsg(err));
      });
  }, [conversationId, messages, clearErrors]);

  const send = useCallback(
    async (content: string) => {
      try {
        const { message } = await messagesService.sendMessage(conversationId, content);
        change((prev) => (prev.some((m) => m.id === message.id) ? prev : [...prev, message]));
        // The next words typed tell the other side at once
        typing.reset();
        clearErrors();
      } catch (err) {
        setSendError(errMsg(err));
        throw err; // the composer keeps the text
      }
    },
    [conversationId, change, clearErrors, typing],
  );

  const startEdit = (m: MessageDTO) => {
    setEditError(null);
    setEditing({ id: m.id, draft: m.content });
  };

  const closeEdit = () => {
    setEditError(null);
    setEditing(null);
  };

  const saveEdit = useCallback(() => {
    if (!editing) return;
    const { id, draft } = editing;
    const content = draft.trim();
    const current = messages.find((m) => m.id === id);
    // Nothing to save on an empty draft; an unchanged draft just closes the
    // editor without a needless request (and without stamping editedAt).
    if (!content || content === current?.content) {
      setEditError(null);
      setEditing(null);
      return;
    }
    messagesService
      .editMessage(id, content)
      .then(({ message }) => {
        change((prev) => prev.map((m) => (m.id === id ? message : m)));
        clearErrors();
        setEditing(null);
      })
      // The editor stays open with the draft, so the change isn't lost
      .catch((err: unknown) => setEditError(errMsg(err)));
  }, [editing, messages, change, clearErrors]);

  const remove = useCallback(
    (id: number) => {
      messagesService
        .deleteMessage(id)
        .then(({ message }) => {
          change((prev) => prev.map((m) => (m.id === id ? message : m)));
          clearErrors();
        })
        .catch((err: unknown) => setActionError(errMsg(err)));
    },
    [change, clearErrors],
  );

  const react = useCallback(
    (messageId: number, emoji: string) => {
      messagesService
        .toggleReaction(messageId, emoji)
        .then(({ message }) => {
          change((prev) => prev.map((m) => (m.id === messageId ? message : m)));
          clearErrors();
        })
        .catch((err: unknown) => setActionError(errMsg(err)));
    },
    [change, clearErrors],
  );

  const sendReport = async () => {
    if (!reporting) return;
    await messagesService.reportMessage(reporting.id, reporting.note.trim() || undefined);
    setReporting(null);
    setReported(true);
  };

  // The conversation leaves the inbox, so the page goes back to the list; it
  // goes at once, and the reload brings the rest up to date
  const onBlocked = () => {
    dropConversation(conversation.id);
    refresh();
    onBack();
  };

  // Gone only for this student; the dialog stays open with the reason if it fails
  const onDelete = async () => {
    await messagesService.deleteConversation(conversation.id);
    dropConversation(conversation.id);
    onBack();
  };

  useMidnight();
  const now = new Date();
  const places = messagePlaces(messages, now);

  return (
    <div className="flex flex-col h-full">
      <ThreadHeader
        other={conversation.other}
        onBack={onBack}
        showEmoji={showEmoji}
        onShowEmoji={onShowEmoji}
        onBlocked={onBlocked}
        onDelete={onDelete}
      />
      {reporting && (
        <ConfirmDialog
          title={t('report.title')}
          confirmLabel={t('report.send')}
          onConfirm={sendReport}
          onClose={() => setReporting(null)}
        >
          <p className="m-0">{t('report.text')}</p>
          <label className="block mt-3 text-[12px] text-[var(--text3)]">
            {t('report.noteLabel')}
            <textarea
              value={reporting.note}
              onChange={(e) => setReporting({ id: reporting.id, note: e.target.value })}
              rows={3}
              maxLength={1000}
              className="mt-1 w-full resize-none px-3 py-2 rounded-[var(--radius)] bg-[var(--glass)] border border-[var(--border)] text-[13px] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]/60"
            />
          </label>
        </ConfirmDialog>
      )}

      <div
        ref={scrollRef}
        onScroll={onThreadScroll}
        // A step darker than the header and the box, so the conversation reads as its own pane
        className="flex-1 overflow-y-auto px-4 py-4 flex flex-col chat-glow"
      >
        {loading ? (
          <div className="text-center text-[13px] text-[var(--text3)] py-8">…</div>
        ) : loadFailed ? (
          <LoadError text={t('messages.historyFailed')} onRetry={retryLoad} />
        ) : (
          <>
            {hasMore && (
              <button
                onClick={loadOlder}
                className="self-center text-[12px] font-medium text-[var(--accent)] hover:brightness-125 transition cursor-pointer bg-transparent border-none mb-1"
              >
                {t('messages.loadOlder')}
              </button>
            )}
            {hasMore && olderError && (
              <p role="alert" className="self-center text-[12px] text-[var(--error)] mt-3 mb-1">
                {olderError}
              </p>
            )}
            {messages.map((m, i) => {
              const mine = m.senderId === currentUserId;
              const place = places[i];
              const edited = !m.deleted && m.editedAt;
              const ticks = mine && place.lastLiveOfGroup;
              return (
                <Fragment key={m.id}>
                  {place.newDay && <DayLine label={dayLabel(m.createdAt, now)} />}
                  <div
                    // The edit box takes the bubble's full width, so a long message
                    // isn't squeezed into a narrow, tall column. A group's messages
                    // sit close together, groups further apart
                    className={`group max-w-[75%] flex flex-col ${place.newDay ? '' : place.firstOfGroup ? 'mt-3' : 'mt-1'} ${editing?.id === m.id ? 'w-full' : ''} ${mine ? 'self-end items-end' : 'self-start items-start'}`}
                  >
                    {editing?.id === m.id ? (
                      <MessageEditor
                        draft={editing.draft}
                        error={editError}
                        onChange={(draft) => setEditing({ id: m.id, draft })}
                        onSave={saveEdit}
                        onCancel={closeEdit}
                      />
                    ) : (
                      <div
                        className={`flex items-center gap-1 max-w-full ${mine ? 'flex-row-reverse' : 'flex-row'}`}
                      >
                        <div
                          title={dateTimeLabel(m.createdAt)}
                          // A bubble with one sharp corner on the sender's side:
                          // yours filled with the accent, theirs a quiet glass
                          className={`px-3.5 py-2 rounded-2xl text-[13.5px] leading-relaxed whitespace-pre-wrap break-words min-w-0 ${
                            mine ? 'rounded-br-[4px]' : 'rounded-bl-[4px]'
                          } ${
                            m.deleted
                              ? 'bg-transparent border border-dashed border-[var(--border)] italic text-[var(--text3)]'
                              : mine
                                ? 'bg-[var(--btn-bg)] text-[var(--text)]'
                                : 'bg-[var(--glass)] border border-[var(--border)] text-[var(--text)]'
                          }`}
                        >
                          {m.deleted
                            ? t('messages.deletedMessage')
                            : showEmoji
                              ? emoticonsToEmoji(m.content)
                              : m.content}
                        </div>
                        {!m.deleted && (
                          <MessageActions
                            // The menu opens toward the middle of the pane, so
                            // the panel's edge never cuts it
                            align={mine ? 'right' : 'left'}
                            canModify={mine}
                            onReact={(emoji) => react(m.id, emoji)}
                            onEdit={() => startEdit(m)}
                            onDelete={() => remove(m.id)}
                            onReport={() => {
                              setReported(false);
                              setReporting({ id: m.id, note: '' });
                            }}
                          />
                        )}
                      </div>
                    )}
                    {!m.deleted && m.reactions.length > 0 && (
                      // Pinned to the bubble's bottom edge; under the edit box they
                      // keep clear of its hint
                      <div
                        className={`relative flex flex-wrap gap-1 px-2 ${editing?.id === m.id ? 'mt-1' : '-mt-1.5'} ${mine ? 'justify-end' : ''}`}
                      >
                        {groupReactions(m.reactions, currentUserId).map((g) => (
                          <button
                            key={g.emoji}
                            onClick={() => react(m.id, g.emoji)}
                            aria-pressed={g.active}
                            // Opaque, with a ring of the thread's background, so the
                            // chip reads apart from the bubble it overlaps
                            className={`flex items-center gap-1 h-[22px] px-1.5 rounded-full text-[12px] leading-none border ring-2 ring-[var(--bg2)] transition cursor-pointer ${
                              g.active
                                ? 'bg-[color-mix(in_srgb,var(--accent)_28%,var(--surface2))] border-[var(--accent)]/60'
                                : 'bg-[var(--surface2)] border-[var(--border)] hover:border-[var(--accent)]/50'
                            }`}
                          >
                            <span>{g.emoji}</span>
                            {g.count > 1 && (
                              <span className="text-[11px] text-[var(--text2)] tabular-nums">
                                {g.count}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                    {(place.lastOfGroup || edited || ticks) && (
                      // The time only under a group's last message; an edit keeps
                      // its mark under any, and Sent/Seen goes under the last one
                      // not deleted. It stays under the edit box, the only place
                      // the group shows it
                      <div
                        className={`flex items-center gap-1.5 mt-1 px-1 text-[11px] text-[var(--text3)] tabular-nums ${mine ? 'justify-end' : ''}`}
                      >
                        {place.lastOfGroup && (
                          <time dateTime={m.createdAt} title={dateTimeLabel(m.createdAt)}>
                            {timeLabel(m.createdAt)}
                          </time>
                        )}
                        {edited && (
                          <>
                            {place.lastOfGroup && <span aria-hidden>·</span>}
                            <span className="italic">
                              {t('messages.edited', { time: timeLabel(edited) })}
                            </span>
                          </>
                        )}
                        {ticks && (
                          <>
                            {(place.lastOfGroup || edited) && <span aria-hidden>·</span>}
                            {/* Two ticks in the accent once read, one tick before; the word
                              stays grey, since the accent is too dark for small text */}
                            <span className="inline-flex items-center gap-0.5">
                              {m.readAt ? (
                                <CheckCheck
                                  size={13}
                                  strokeWidth={2.25}
                                  className="text-[var(--accent)]"
                                  aria-hidden
                                />
                              ) : (
                                <Check size={13} strokeWidth={2.25} aria-hidden />
                              )}
                              {m.readAt ? t('messages.seen') : t('messages.sent')}
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </Fragment>
              );
            })}
            {otherTyping && (
              <p
                role="status"
                className="self-start mt-3 px-1 text-[12px] italic text-[var(--text3)]"
              >
                {t('messages.typing', { name: conversation.other.name })}
              </p>
            )}
          </>
        )}
      </div>

      {reported && (
        <p
          role="status"
          className="px-4 py-2 border-t border-[var(--border)] text-[12px] text-[var(--text2)] flex-shrink-0"
        >
          {t('report.sent')}
        </p>
      )}
      {actionError && (
        <p
          role="alert"
          className="px-4 py-2 border-t border-[var(--border)] text-[12px] text-[var(--error)] flex-shrink-0"
        >
          {actionError}
        </p>
      )}
      {!loadFailed && <MessageComposer onSend={send} onTyping={typing.typed} error={sendError} />}
    </div>
  );
}

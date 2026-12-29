import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { LoadError } from '../components/ui/LoadError';
import * as supportService from '../services/supportService';
import {
  SUPPORT_MESSAGE_MAX_LENGTH,
  SUPPORT_SUBJECT_MAX_LENGTH,
  type SupportTicketDTO,
  type SupportMessageDTO,
  type TicketType,
  type TicketStatus,
} from '@cyberstars/shared/support';
import { isAdmin as isAdminRole } from '@cyberstars/shared/auth';
import { INPUT_CLS } from '../constants/styles';
import { LifeBuoy, Inbox } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';

const TICKET_TYPE_VALUES: TicketType[] = [
  'BUG',
  'QUESTION',
  'RULE_VIOLATION',
  'FEEDBACK',
  'ACCOUNT',
  'OTHER',
];

const STATUS_COLOR: Record<TicketStatus, string> = {
  OPEN: 'var(--warning)',
  IN_PROGRESS: 'var(--accent)',
  RESOLVED: 'var(--success)',
  CLOSED: 'var(--text3)',
};

/** The server's reason in the page's language, else a general one. */
function errMsg(err: unknown): string {
  return err instanceof Error && err.message ? err.message : i18next.t('common.somethingWrong');
}

export function SupportPage() {
  const { t } = useTranslation();
  const { user, isLoggedIn, isLoading } = useAuth();
  const isAdmin = isAdminRole(user?.role);

  const [type, setType] = useState<TicketType>('BUG');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // null until the list has loaded, so an empty list is only ever a real one
  const [myTickets, setMyTickets] = useState<SupportTicketDTO[] | null>(null);
  const [myTicketsError, setMyTicketsError] = useState('');
  const [allTickets, setAllTickets] = useState<SupportTicketDTO[] | null>(null);
  const [allTicketsError, setAllTicketsError] = useState('');
  const [openTicket, setOpenTicket] = useState<SupportTicketDTO | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const wanted = Number(searchParams.get('ticket'));
  // Tickets with a reply, a new status or, for the admins, that are new, not
  // opened yet; the sidebar's Support row counts them
  const { sections } = useNotifications();
  const fresh = new Set(sections.support.map((e) => e.entityId));

  const refresh = useCallback(() => {
    supportService
      .getMyTickets()
      .then((tickets) => {
        setMyTickets(tickets);
        setMyTicketsError('');
      })
      .catch((err) => setMyTicketsError(errMsg(err)));
    if (isAdmin)
      supportService
        .getAllTickets()
        .then((tickets) => {
          setAllTickets(tickets);
          setAllTicketsError('');
        })
        .catch((err) => setAllTicketsError(errMsg(err)));
  }, [isAdmin]);

  useEffect(() => {
    if (isLoggedIn) refresh();
  }, [isLoggedIn, refresh]);

  // A link with ?ticket=<id> opens that ticket once a list that can hold it is
  // in, then drops the id so Back shows the lists
  useEffect(() => {
    if (!wanted) return;
    const tk = myTickets?.find((x) => x.id === wanted) ?? allTickets?.find((x) => x.id === wanted);
    if (!tk && (myTickets === null || (isAdmin && allTickets === null))) return;
    if (tk) setOpenTicket(tk); // eslint-disable-line react-hooks/set-state-in-effect
    setSearchParams({}, { replace: true });
  }, [wanted, myTickets, allTickets, isAdmin, setSearchParams]);

  const submit = async () => {
    if (!subject.trim() || !message.trim()) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      await supportService.createTicket({ type, subject: subject.trim(), message: message.trim() });
      setSubject('');
      setMessage('');
      setType('BUG');
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      refresh();
    } catch (err) {
      setSubmitError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  };

  // The open ticket shows the new status at once; a failure throws for the
  // ticket to say why.
  const changeStatus = async (id: number, status: TicketStatus) => {
    await supportService.updateTicketStatus(id, status);
    setOpenTicket((tk) => (tk?.id === id ? { ...tk, status } : tk));
    refresh();
  };

  if (isLoading || !user) {
    return <PageLoading />;
  }

  if (openTicket) {
    return (
      <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
        <Topbar />
        <PageContainer width="narrow">
          <TicketConversation
            ticket={openTicket}
            isAdmin={isAdmin}
            currentUserId={user.id}
            onBack={() => {
              setOpenTicket(null);
              refresh();
            }}
            onStatusChange={(s) => changeStatus(openTicket.id, s)}
          />
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar />
      <PageContainer width="narrow">
        <div>
          {/* New ticket form */}
          <div className="panel p-5 mb-8">
            <h2 className="section-label mb-4">{t('support.newTicket')}</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submit();
              }}
              className="flex flex-col gap-3"
            >
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TicketType)}
                className={`${INPUT_CLS} select pr-8`}
              >
                {TICKET_TYPE_VALUES.map((v) => (
                  <option key={v} value={v}>
                    {t(`support.types.${v}`)}
                  </option>
                ))}
              </select>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t('support.subjectPlaceholder')}
                maxLength={SUPPORT_SUBJECT_MAX_LENGTH}
                className={INPUT_CLS}
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('support.messagePlaceholder')}
                maxLength={SUPPORT_MESSAGE_MAX_LENGTH}
                rows={4}
                className={INPUT_CLS + ' resize-y'}
              />
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting || !subject.trim() || !message.trim()}
                  className="btn btn-primary"
                >
                  {submitting ? t('support.sending') : t('support.submit')}
                </button>
                {sent && (
                  <span className="text-[var(--success)] text-[12px] font-semibold">
                    {t('support.submitted')}
                  </span>
                )}
                {submitError && (
                  <span role="alert" className="text-[var(--error)] text-[12px] font-semibold">
                    {submitError}
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* My tickets */}
          <div className="mb-8">
            <h2 className="section-label mb-3">{t('support.yourTickets')}</h2>
            {myTicketsError ? (
              <LoadError text={myTicketsError} onRetry={refresh} />
            ) : myTickets === null ? null : myTickets.length === 0 ? (
              <EmptyState framed icon={LifeBuoy} title={t('support.noTickets')} />
            ) : (
              <div className="flex flex-col gap-2.5">
                {myTickets.map((tk) => (
                  <TicketRow
                    key={tk.id}
                    ticket={tk}
                    fresh={fresh.has(tk.id)}
                    onClick={() => setOpenTicket(tk)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Admin view */}
          {isAdmin && (
            <div>
              <h2 className="section-label text-[var(--accent)] mb-3">{t('support.allTickets')}</h2>
              {allTicketsError ? (
                <LoadError text={allTicketsError} onRetry={refresh} />
              ) : allTickets === null ? null : allTickets.length === 0 ? (
                <EmptyState framed icon={Inbox} title={t('support.noTicketsAdmin')} />
              ) : (
                <div className="flex flex-col gap-2.5">
                  {allTickets.map((tk) => (
                    <TicketRow
                      key={tk.id}
                      ticket={tk}
                      admin
                      fresh={fresh.has(tk.id)}
                      onClick={() => setOpenTicket(tk)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </PageContainer>
    </div>
  );
}

function TicketRow({
  ticket,
  admin,
  fresh,
  onClick,
}: {
  ticket: SupportTicketDTO;
  admin?: boolean;
  // Something on it this person hasn't seen yet
  fresh: boolean;
  onClick: () => void;
}) {
  const { t } = useTranslation();
  const color = STATUS_COLOR[ticket.status];
  return (
    <div
      className="panel p-4 cursor-pointer hover:border-[var(--accent)] transition"
      onClick={onClick}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[12px] font-semibold">{t(`support.types.${ticket.type}`)}</span>
        <span className="flex items-center gap-1.5">
          {fresh && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--on-accent)]">
              {t('support.newActivity')}
            </span>
          )}
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{
              color,
              background: `color-mix(in srgb, ${color} 16%, transparent)`,
            }}
          >
            {t(`support.status.${ticket.status}`)}
          </span>
        </span>
      </div>
      <div className="text-[13px] font-semibold mb-0.5">{ticket.subject}</div>
      <div className="text-[12px] text-[var(--text2)] line-clamp-2">{ticket.message}</div>
      <div className="text-[10px] text-[var(--text3)] mt-1.5">
        {admin && ticket.authorName ? `${ticket.authorName} · ` : ''}
        {new Date(ticket.createdAt).toLocaleDateString(i18next.language)}
      </div>
    </div>
  );
}

function TicketConversation({
  ticket,
  isAdmin,
  currentUserId,
  onBack,
  onStatusChange,
}: {
  ticket: SupportTicketDTO;
  isAdmin: boolean;
  currentUserId: number;
  onBack: () => void;
  onStatusChange: (s: TicketStatus) => Promise<void>;
}) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<SupportMessageDTO[]>([]);
  const [messagesError, setMessagesError] = useState('');
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [replyError, setReplyError] = useState('');
  const [statusError, setStatusError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const statusColor = STATUS_COLOR[ticket.status];
  const { markSectionRead } = useNotifications();

  // Opening the ticket reads what was new on it
  useEffect(() => {
    markSectionRead('support', ticket.id);
  }, [ticket.id, markSectionRead]);

  const loadMessages = useCallback(() => {
    supportService
      .getTicketMessages(ticket.id)
      .then((list) => {
        setMessages(list);
        setMessagesError('');
      })
      .catch((err) => setMessagesError(errMsg(err)));
  }, [ticket.id]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendReply = async () => {
    if (!reply.trim()) return;
    setSending(true);
    setReplyError('');
    try {
      await supportService.addTicketMessage(ticket.id, reply.trim());
      setReply('');
      loadMessages();
    } catch (err) {
      setReplyError(errMsg(err));
    } finally {
      setSending(false);
    }
  };

  const changeStatus = async (status: TicketStatus) => {
    setStatusError('');
    try {
      await onStatusChange(status);
    } catch (err) {
      setStatusError(errMsg(err));
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label={t('common.back')}
          className="text-[var(--text3)] hover:text-[var(--text)] bg-transparent border-none cursor-pointer text-[18px]"
        >
          ←
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-semibold truncate">{ticket.subject}</div>
          <div className="text-[11px] text-[var(--text3)]">
            {t(`support.types.${ticket.type}`)} ·{' '}
            {new Date(ticket.createdAt).toLocaleDateString(i18next.language)}
            {ticket.authorName ? ` · ${ticket.authorName}` : ''}
          </div>
        </div>
        {isAdmin ? (
          <select
            value={ticket.status}
            onChange={(e) => void changeStatus(e.target.value as TicketStatus)}
            className="select text-[11px] font-semibold bg-[var(--bg2)] border border-[var(--border)] rounded-[var(--radius-sm)] pl-2 pr-7 py-1 outline-none"
            style={{ color: statusColor }}
          >
            {(Object.keys(STATUS_COLOR) as TicketStatus[]).map((s) => (
              <option key={s} value={s}>
                {t(`support.status.${s}`)}
              </option>
            ))}
          </select>
        ) : (
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                color: statusColor,
                background: `color-mix(in srgb, ${statusColor} 16%, transparent)`,
              }}
            >
              {t(`support.status.${ticket.status}`)}
            </span>
            {ticket.status !== 'CLOSED' && ticket.status !== 'RESOLVED' && (
              <button
                onClick={() => void changeStatus('CLOSED')}
                className="text-[10px] font-semibold px-2 py-1 rounded bg-[#1a7a3a] text-white border-none cursor-pointer hover:brightness-110 transition"
              >
                {t('support.markSolved')}
              </button>
            )}
          </div>
        )}
      </div>
      {statusError && (
        <p role="alert" className="-mt-2 text-right text-[12px] text-[var(--error)]">
          {statusError}
        </p>
      )}

      {/* Messages */}
      <div
        className="panel flex-1 flex flex-col gap-3 p-4 overflow-y-auto"
        style={{ maxHeight: '60vh' }}
      >
        {/* Original message */}
        <MessageBubble
          authorName={ticket.authorName ?? t('support.you')}
          message={ticket.message}
          createdAt={ticket.createdAt}
          isOwn={!ticket.authorName}
          isAdmin={false}
        />

        {messagesError && <LoadError text={messagesError} onRetry={loadMessages} />}
        {messages.map((m) => (
          <MessageBubble
            key={m.id}
            authorName={m.authorName}
            message={m.message}
            createdAt={m.createdAt}
            isOwn={m.userId === currentUserId}
            isAdmin={m.isAdmin}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Reply input */}
      {ticket.status !== 'CLOSED' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendReply();
          }}
          className="flex items-end gap-2"
        >
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder={t('support.replyPlaceholder')}
            maxLength={SUPPORT_MESSAGE_MAX_LENGTH}
            rows={3}
            className={INPUT_CLS + ' flex-1 resize-y'}
          />
          <button type="submit" disabled={sending || !reply.trim()} className="btn btn-primary">
            {sending ? '...' : t('support.send')}
          </button>
        </form>
      )}
      {replyError && (
        <p role="alert" className="-mt-2 text-[12px] text-[var(--error)]">
          {replyError}
        </p>
      )}
    </div>
  );
}

function MessageBubble({
  authorName,
  message,
  createdAt,
  isOwn,
  isAdmin,
}: {
  authorName: string;
  message: string;
  createdAt: string;
  isOwn: boolean;
  isAdmin: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
      <div className="text-[10px] text-[var(--text3)] mb-0.5 flex items-center gap-1.5">
        <span className="font-semibold">{authorName}</span>
        {isAdmin && <span className="text-[var(--accent)]">· {t('support.admin')}</span>}
      </div>
      <div
        className="max-w-[85%] px-3 py-2 rounded-lg text-[13px] leading-relaxed whitespace-pre-wrap"
        style={{
          background: isOwn ? 'rgba(123,173,219,0.18)' : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isOwn ? 'rgba(123,173,219,0.3)' : 'var(--border)'}`,
        }}
      >
        {message}
      </div>
      <div className="text-[9px] text-[var(--text3)] mt-0.5">
        {new Date(createdAt).toLocaleString(i18next.language)}
      </div>
    </div>
  );
}

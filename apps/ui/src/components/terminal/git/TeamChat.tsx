import { useTranslation } from 'react-i18next';
import { fullNameOf, type Speaker } from './team';
import type { TeamMessage } from './parseMessages';
import { TeamFace } from './TeamFace';
import { Avatar as UserAvatar } from '../../ui/Avatar';
import { useAuth } from '../../../context/AuthContext';

// A ```message fence: the Git course's team or the Embedded course's people at
// base, each message beside its sender's portrait, name and role; the student's own on the right, beside
// their own avatar

function Text({ text }: { text: string }) {
  // `code` in a message shows as code, the rest as it was written
  return (
    <>
      {text.split(/(`[^`\n]+`)/).map((piece, i) =>
        /^`[^`]+`$/.test(piece) ? (
          <code
            key={i}
            className="font-mono text-[12.5px] px-1 py-px rounded bg-[var(--surface2)] text-[var(--text)]"
          >
            {piece.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{piece}</span>
        ),
      )}
    </>
  );
}

export function Avatar({ speaker, size = 32 }: { speaker: Speaker; size?: number }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  if (speaker !== 'you') return <TeamFace teammate={speaker} size={size} />;
  if (user) return <UserAvatar url={user.avatarUrl} userId={user.id} size={size} />;
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: size * 0.32 }}
      className="shrink-0 rounded-full flex items-center justify-center font-semibold bg-[var(--surface2)] text-[var(--text2)] border border-[var(--border)]"
    >
      {t('gitTeam.you')}
    </span>
  );
}

export function TeamChat({ messages }: { messages: TeamMessage[] }) {
  const { t } = useTranslation();
  return (
    <section
      aria-label={t('gitTeam.chat')}
      className="my-4 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!"
    >
      {messages.map((message, i) => {
        const you = message.from === 'you';
        return (
          <div
            key={i}
            data-from={message.from}
            className={`flex gap-2.5 items-start ${you ? 'flex-row-reverse' : ''}`}
          >
            <Avatar speaker={message.from} />
            <div className={`flex flex-col gap-1 min-w-0 max-w-[85%] ${you ? 'items-end' : ''}`}>
              <p className="text-[12.5px] text-[var(--text3)]">
                <span className="font-semibold text-[var(--text2)]">
                  {message.from === 'you' ? t('gitTeam.you') : fullNameOf(message.from)}
                </span>
                {!you && <> · {t(`gitTeam.roles.${message.from}`)}</>}
              </p>
              <p
                className={`px-3 py-2 rounded-[var(--radius)] text-[14px] leading-relaxed whitespace-pre-line text-[var(--text)] ${
                  you
                    ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]'
                    : 'bg-[var(--panel-bg)] border border-[var(--border)]'
                }`}
              >
                <Text text={message.text} />
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

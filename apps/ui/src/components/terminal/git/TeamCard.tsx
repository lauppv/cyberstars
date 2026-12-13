import { useTranslation } from 'react-i18next';
import { GIT_TEAM } from './team';
import { Avatar } from './TeamChat';

// The first Git lesson's ```team fence: the people the student works with in
// the course, each with their role and where they are from
export function TeamCard() {
  const { t } = useTranslation();
  return (
    <section className="my-4 panel rounded p-3 flex flex-col gap-3 font-sans whitespace-normal [&_p]:m-0!">
      <p className="section-label">{t('gitTeam.title')}</p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3 list-none p-0 m-0">
        {GIT_TEAM.map((member) => (
          <li key={member.key} className="flex items-center gap-2.5 min-w-0">
            <Avatar speaker={member.key} size={48} />
            <span className="flex flex-col min-w-0">
              <span className="font-semibold text-[14px] text-[var(--text)]">{member.name}</span>
              <span className="text-[12.5px] text-[var(--text3)]">
                {t(`gitTeam.roles.${member.key}`)} · {t(`gitTeam.countries.${member.country}`)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

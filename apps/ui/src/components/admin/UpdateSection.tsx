import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pencil, Trash2 } from 'lucide-react';
import {
  UPDATE_COLORS,
  UPDATE_DAYS,
  UPDATE_ICONS,
  UPDATE_TEXT_MAX_LENGTH,
  UPDATE_TITLE_MAX_LENGTH,
  type AdminUpdateDTO,
  type UpdateInput,
} from '@cyberstars/shared/updates';
import * as adminService from '../../services/adminService';
import { ApiClientError } from '../../services/apiClient';
import { UpdateMark } from '../updates/UpdateMark';
import { UpdatesCarousel } from '../updates/UpdatesCarousel';
import { updateDay, updateToday } from '../updates/updateDay';

// The newest updates listed at first; the rest wait behind Show more
const SHOWN = 5;

const INPUT_CLS =
  'px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--surface)] border border-[var(--border)] text-[14px] text-[var(--text)] outline-none focus:border-[var(--accent)]/60 transition';
const LABEL_CLS = 'block p-0 mb-1.5 text-[12px] font-semibold text-[var(--text2)]';
const CHOICE_CLS =
  'p-1 rounded-[var(--radius-sm)] border-2 cursor-pointer transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--accent)]';
const ROW_BUTTON_CLS =
  'w-8 h-8 flex-shrink-0 grid place-items-center rounded-[var(--radius-sm)] bg-transparent border border-[var(--border)] text-[var(--text3)] hover:text-[var(--text)] transition cursor-pointer disabled:opacity-40 disabled:cursor-default';

const LANGS = [
  { lang: 'en', title: 'admin.update.titleEn', text: 'admin.update.textEn' },
  { lang: 'ro', title: 'admin.update.titleRo', text: 'admin.update.textRo' },
] as const;

// A new one's day is null until it's picked: today, whenever it gets published
type NewUpdate = Omit<UpdateInput, 'day'> & { day: string | null };

const blank = (): NewUpdate => ({
  day: null,
  icon: UPDATE_ICONS[0],
  color: UPDATE_COLORS[0],
  title: { en: '', ro: '' },
  text: { en: '', ro: '' },
});

// Another admin deleted it after this list was loaded
const isGone = (err: unknown) => err instanceof ApiClientError && err.status === 404;

// The dashboard's Updates: a new one written in both languages over the card it
// makes, and the ones before, to change or delete
export function UpdateSection() {
  const { t, i18n } = useTranslation();
  const pageLang = i18n.language === 'ro' ? 'ro' : 'en';
  const name = useId();
  const [fresh, setFresh] = useState(blank);
  // The one being changed takes the form over; what was written for a new one waits
  const [editing, setEditing] = useState<{ id: number; draft: UpdateInput } | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<'failed' | 'gone' | 'deleteFailed' | null>(null);
  const [done, setDone] = useState<'published' | 'saved' | null>(null);
  // null until the list loads, so an empty one is only ever a real one
  const [list, setList] = useState<AdminUpdateDTO[] | null>(null);
  const [listFailed, setListFailed] = useState(false);
  const [all, setAll] = useState(false);
  const form = useRef<HTMLFieldSetElement>(null);

  const load = useCallback(
    () =>
      adminService
        .getUpdates()
        .then((updates) => {
          setList(updates);
          setListFailed(false);
        })
        .catch(() => setListFailed(true)),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  const dated = (): UpdateInput => ({ ...fresh, day: fresh.day ?? updateToday() });
  const draft = editing?.draft ?? dated();
  const ready =
    draft.day !== '' &&
    LANGS.every(({ lang }) => draft.title[lang].trim() && draft.text[lang].trim());

  const written = LANGS.some(({ lang }) => draft.title[lang].trim() || draft.text[lang].trim());

  const write = (change: Partial<UpdateInput>) => {
    setDone(null);
    if (editing) setEditing({ ...editing, draft: { ...editing.draft, ...change } });
    else setFresh({ ...fresh, ...change });
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    setDone(null);
    try {
      if (editing) {
        await adminService.changeUpdate(editing.id, draft);
        setEditing(null);
        setDone('saved');
      } else {
        await adminService.createUpdate(dated());
        setFresh(blank());
        setDone('published');
      }
      load();
    } catch (err) {
      if (editing && isGone(err)) {
        // The form stays, so what was written can still be copied
        setError('gone');
        load();
      } else setError('failed');
    } finally {
      setSaving(false);
    }
  };

  const edit = ({ id, day, icon, color, title, text }: AdminUpdateDTO) => {
    setDone(null);
    setError(null);
    setEditing({ id, draft: { day, icon, color, title, text } });
    // The form is over the list, often out of sight from it
    form.current?.querySelector('input')?.focus();
  };

  const remove = async (u: AdminUpdateDTO) => {
    if (!window.confirm(t('admin.update.confirmDelete', { title: u.title[pageLang] }))) return;
    setDone(null);
    setError(null);
    setDeleting(true);
    try {
      await adminService.deleteUpdate(u.id);
      // Until it has left the list, its buttons would act on one that's gone
      await load();
    } catch (err) {
      if (isGone(err)) await load();
      else setError('deleteFailed');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section>
      <fieldset ref={form} disabled={saving} className="m-0 p-0 border-none min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LANGS.map(({ lang, title, text }) => (
            <div key={lang} className="min-w-0 flex flex-col gap-3">
              <input
                value={draft.title[lang]}
                onChange={(e) => write({ title: { ...draft.title, [lang]: e.target.value } })}
                maxLength={UPDATE_TITLE_MAX_LENGTH}
                aria-label={t(title)}
                placeholder={t(title)}
                className={INPUT_CLS + ' scroll-mt-20'}
              />
              <textarea
                value={draft.text[lang]}
                onChange={(e) => write({ text: { ...draft.text, [lang]: e.target.value } })}
                rows={5}
                maxLength={UPDATE_TEXT_MAX_LENGTH}
                aria-label={t(text)}
                placeholder={t(text)}
                className={INPUT_CLS + ' resize-y'}
              />
            </div>
          ))}
        </div>
        <p className="mt-2 mb-0 text-[12px] text-[var(--text3)]">{t('admin.update.textHint')}</p>

        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
          <div>
            <label htmlFor={`${name}-day`} className={LABEL_CLS}>
              {t('admin.update.day')}
            </label>
            <input
              id={`${name}-day`}
              type="date"
              value={draft.day}
              onChange={(e) => write({ day: e.target.value })}
              className={INPUT_CLS + ' [color-scheme:dark]'}
            />
            <p className="mt-1.5 mb-0 text-[12px] text-[var(--text3)]">
              {t('admin.update.dayHint', { count: UPDATE_DAYS })}
            </p>
          </div>
          <fieldset className="m-0 p-0 border-none min-w-0">
            <legend className={LABEL_CLS}>{t('admin.update.icon')}</legend>
            <div className="flex flex-wrap gap-1">
              {UPDATE_ICONS.map((icon) => (
                <label
                  key={icon}
                  title={t(`admin.update.icons.${icon}`)}
                  className={`${CHOICE_CLS} ${draft.icon === icon ? 'border-[var(--accent)]' : 'border-transparent'}`}
                >
                  <input
                    type="radio"
                    name={`${name}-icon`}
                    className="sr-only"
                    aria-label={t(`admin.update.icons.${icon}`)}
                    checked={draft.icon === icon}
                    onChange={() => write({ icon })}
                  />
                  <UpdateMark update={{ icon, color: draft.color }} />
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="m-0 p-0 border-none min-w-0">
            <legend className={LABEL_CLS}>{t('admin.update.color')}</legend>
            <div className="flex flex-wrap gap-1">
              {UPDATE_COLORS.map((color, i) => (
                <label
                  key={color}
                  className={`${CHOICE_CLS} ${draft.color === color ? 'border-[var(--accent)]' : 'border-transparent'}`}
                >
                  <input
                    type="radio"
                    name={`${name}-color`}
                    className="sr-only"
                    aria-label={t('admin.update.colorN', { n: i + 1 })}
                    checked={draft.color === color}
                    onChange={() => write({ color })}
                  />
                  <span
                    aria-hidden="true"
                    className="block w-6 h-6 rounded-full"
                    style={{ background: color }}
                  />
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </fieldset>

      {written && (
        <>
          <h3 className="mt-5 mb-2 text-[12px] font-semibold text-[var(--text2)]">
            {t('admin.update.preview')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LANGS.map(({ lang }) => (
              <UpdatesCarousel
                key={lang}
                updates={[{ id: 0, ...draft, day: draft.day || updateToday() }]}
                lang={lang}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-4 flex items-center justify-end gap-3">
        {error ? (
          <span role="alert" className="mr-auto text-[13px] text-[var(--error)]">
            {t(`admin.update.${error}`)}
          </span>
        ) : (
          done && (
            <span role="status" className="mr-auto text-[12px] text-[var(--text3)]">
              {t(`admin.update.${done}`)}
            </span>
          )
        )}
        {editing && (
          <button
            onClick={() => {
              setEditing(null);
              setError(null);
            }}
            disabled={saving}
            className="btn btn-secondary"
          >
            {t('admin.update.cancel')}
          </button>
        )}
        <button onClick={save} disabled={!ready || saving} className="btn btn-primary">
          {saving
            ? t('admin.update.saving')
            : editing
              ? t('admin.update.save')
              : t('admin.update.publish')}
        </button>
      </div>

      <h3 className="mt-6 mb-2 text-[12px] font-semibold text-[var(--text2)]">
        {t('admin.update.list')}
      </h3>
      {listFailed ? (
        <p className="m-0 text-[12px] text-[var(--error)]">{t('admin.update.listError')}</p>
      ) : list === null ? null : list.length === 0 ? (
        <p className="m-0 text-[12px] text-[var(--text3)]">{t('admin.update.none')}</p>
      ) : (
        <>
          <ul className="m-0 p-0 list-none border-t border-[var(--border)]">
            {(all ? list : list.slice(0, SHOWN)).map((u) => (
              <li
                key={u.id}
                className="flex items-center gap-2.5 px-2 py-2.5 border-b border-[var(--border)]"
              >
                <UpdateMark update={u} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-[var(--text)] truncate">
                    {u.title[pageLang]}
                  </span>
                  <span className="block mt-0.5 text-[11px] text-[var(--text3)]">
                    {updateDay(u.day, pageLang)} ·{' '}
                    {t(`admin.update.status.${u.status}`, { count: UPDATE_DAYS })}
                  </span>
                </span>
                {/* One at a time, so a change half made isn't lost to the next */}
                <button
                  onClick={() => edit(u)}
                  disabled={editing !== null || saving || deleting}
                  aria-label={t('admin.update.edit', { title: u.title[pageLang] })}
                  className={ROW_BUTTON_CLS}
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => remove(u)}
                  disabled={editing !== null || saving || deleting}
                  aria-label={t('admin.update.delete', { title: u.title[pageLang] })}
                  className={ROW_BUTTON_CLS}
                >
                  <Trash2 size={14} />
                </button>
              </li>
            ))}
          </ul>
          {!all && list.length > SHOWN && (
            <button onClick={() => setAll(true)} className="btn btn-secondary btn-sm mt-3">
              {t('admin.showMore')}
            </button>
          )}
        </>
      )}
    </section>
  );
}

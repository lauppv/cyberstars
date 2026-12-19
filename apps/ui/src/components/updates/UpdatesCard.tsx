import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getUpdates } from '../../services/updatesService';
import { UPDATE_DAYS, type UpdateDTO } from '@cyberstars/shared/updates';
import { UpdatesCarousel } from './UpdatesCarousel';

// The dashboard's Updates: what the admins wrote in the last UPDATE_DAYS days;
// `size` is the card's height, as UpdatesCarousel takes it
export function UpdatesCard({ size }: { size?: string }) {
  const { t, i18n } = useTranslation();
  // null until they load, so "nothing new" is only ever said when it's true
  const [updates, setUpdates] = useState<UpdateDTO[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let left = false;
    getUpdates()
      .then((list) => !left && setUpdates(list))
      .catch(() => !left && setFailed(true));
    return () => {
      left = true;
    };
  }, []);

  return (
    <UpdatesCarousel
      updates={updates ?? []}
      lang={i18n.language === 'ro' ? 'ro' : 'en'}
      size={size}
      empty={
        failed
          ? t('home.updates.failed')
          : updates
            ? t('home.updates.nothing', { count: UPDATE_DAYS })
            : ''
      }
    />
  );
}

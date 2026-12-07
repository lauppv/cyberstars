import { useCallback, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import * as profileService from '../services/profileService';

// Whether messages show :) and :D as emoji: the account's choice, so every
// device shows them the same way, on until the student turns it off. A switch
// shows at once and holds while the account catches up; one the server
// refuses goes back to what the account has.
export function useShowEmoji(): [boolean, (on: boolean) => void] {
  const { user, refreshUser } = useAuth();
  const [picked, setPicked] = useState<boolean | null>(null);
  const showEmoji = picked ?? user?.showEmoji ?? true;

  const set = useCallback(
    (on: boolean) => {
      setPicked(on);
      profileService
        .saveShowEmoji(on)
        .then(refreshUser)
        .catch(() => setPicked(null));
    },
    [refreshUser],
  );

  return [showEmoji, set];
}

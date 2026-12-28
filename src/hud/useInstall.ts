import { useEffect, useState } from 'react';

/** Chrome's and Edge's own event, which TypeScript's DOM types don't have. */
type InstallEvent = Event & { prompt: () => Promise<unknown> };

/**
 * "Install as an app" (v5.1; Dima, 28 Dec, looked for "Install World of Agents" and found other people's pages): the
 * browser says when it could install this very page, and the button asks it to. No `now` where it doesn't offer it, or
 * the page is installed already. The browser shows its own question; the page can't install anything by itself. `elsewhere`: a browser that never can (Firefox, Safari), so
 * the menu says which do.
 */
export function useInstall(): { now?: () => void; elsewhere: boolean } {
  const [offer, setOffer] = useState<InstallEvent | null>(null);
  useEffect(() => {
    const onOffer = (e: Event) => {
      e.preventDefault();
      setOffer(e as InstallEvent);
    };
    const onDone = () => setOffer(null);
    window.addEventListener('beforeinstallprompt', onOffer);
    window.addEventListener('appinstalled', onDone);
    return () => {
      window.removeEventListener('beforeinstallprompt', onOffer);
      window.removeEventListener('appinstalled', onDone);
    };
  }, []);
  if (!offer) return { elsewhere: !('onbeforeinstallprompt' in window) };
  const now = () => {
    // the event works once; the browser offers again if it was turned down
    setOffer(null);
    void offer.prompt().catch(() => {});
  };
  return { now, elsewhere: false };
}

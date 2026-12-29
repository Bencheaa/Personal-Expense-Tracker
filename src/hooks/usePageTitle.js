import { useEffect } from 'react';

const APP_NAME = 'Punguta cu 2 bani';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}

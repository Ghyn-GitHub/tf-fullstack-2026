import { useEffect, useState } from 'react';

const EMPTY_RESULT = { key: null, data: null, error: null };

export const useFetch = (fetcher, param) => {
  const [result, setResult] = useState(EMPTY_RESULT);
  const [reloadCount, setReloadCount] = useState(0);

  const requestKey = `${param}#${reloadCount}`;

  useEffect(() => {
    let ignore = false;

    fetcher(param)
      .then((data) => {
        if (!ignore) {
          setResult({ key: requestKey, data, error: null });
        }
      })
      .catch((error) => {
        if (!ignore) {
          setResult({ key: requestKey, data: null, error: error.message });
        }
      });

    return () => {
      ignore = true;
    };
  }, [fetcher, param, requestKey]);

  const reload = () => setReloadCount((count) => count + 1);

  return {
    data: result.data,
    error: result.error,
    isLoading: result.key !== requestKey,
    reload,
  };
};

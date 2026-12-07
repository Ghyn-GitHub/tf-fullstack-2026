import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { apiFetch } from '../services/api';

const EMPTY_RESULT = {
  key: null,
  data: [],
  pagination: null,
  extra: {},
  error: null,
};

export const useList = (endpoint) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [result, setResult] = useState(EMPTY_RESULT);
  const [reloadCount, setReloadCount] = useState(0);

  const query = searchParams.toString();
  const url = query ? `${endpoint}?${query}` : endpoint;
  const requestKey = `${url}#${reloadCount}`;

  useEffect(() => {
    let ignore = false;

    apiFetch(url)
      .then((response) => {
        if (!ignore) {
          const { data, pagination, ...extra } = response;

          setResult({
            key: requestKey,
            data,
            pagination,
            extra,
            error: null,
          });
        }
      })
      .catch((error) => {
        if (!ignore) {
          setResult({ ...EMPTY_RESULT, key: requestKey, error: error.message });
        }
      });

    return () => {
      ignore = true;
    };
  }, [url, requestKey]);

  const updateParams = (changes) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      Object.entries(changes).forEach(([name, value]) => {
        if (value) {
          next.set(name, value);
        } else {
          next.delete(name);
        }
      });

      if (!('page' in changes)) {
        next.delete('page');
      }

      return next;
    });
  };

  const reload = () => setReloadCount((count) => count + 1);

  return {
    data: result.data,
    pagination: result.pagination,
    extra: result.extra,
    error: result.error,
    isLoading: result.key !== requestKey,
    searchParams,
    updateParams,
    reload,
  };
};

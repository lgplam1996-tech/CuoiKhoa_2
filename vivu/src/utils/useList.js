import { useCallback, useEffect, useState } from 'react';
import { getAll } from '../api/client';

export default function useList(name) {
  const [list, setList] = useState([]);
  const [status, setStatus] = useState('Đang tải...');

  const reload = useCallback(() => {
    getAll(name)
      .then((data) => { setList(data); setStatus(''); })
      .catch((error) => setStatus(error.message));
  }, [name]);

  useEffect(reload, [reload]);
  return { list, status, reload };
}

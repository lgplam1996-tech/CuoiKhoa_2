import { seed } from './seed';

const BASE_URL = import.meta.env.VITE_API_URL;

const readLocal = (name) => JSON.parse(localStorage.getItem(name)) ?? seed[name];
const writeLocal = (name, list) => localStorage.setItem(name, JSON.stringify(list));

async function request(path, method = 'GET', body) {
  const response = await fetch(`${BASE_URL}/${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error('Không tải được dữ liệu, hãy thử lại.');
  return response.json();
}

export async function getAll(name) {
  return BASE_URL ? request(name) : readLocal(name);
}

export async function save(name, item) {
  if (BASE_URL) {
    return item.id ? request(`${name}/${item.id}`, 'PUT', item) : request(name, 'POST', item);
  }
  const list = readLocal(name);
  const next = item.id
    ? list.map((old) => (old.id === item.id ? item : old))
    : [...list, { ...item, id: String(Date.now()) }];
  writeLocal(name, next);
}

export async function remove(name, id) {
  if (BASE_URL) return request(`${name}/${id}`, 'DELETE');
  writeLocal(name, readLocal(name).filter((item) => item.id !== id));
}

const API = 'https://api.w-api.app';

const baseHeaders = {
  'Content-Type': 'application/json',
};

export const withAuth = (token) => {
  if (!token) {
    throw new Error('Token global nao definido.');
  }

  return {
    headers: {
      ...baseHeaders,
      Authorization: `Bearer ${token}`,
    },
  };
};

const request = (url, token, options = {}) => {
  const headers = { ...withAuth(token).headers, ...options.headers };
  return fetch(`${API}${url}`, { ...options, headers });
};

export const get = (url, token) => request(url, token);

export const del = (url, token) =>
  request(url, token, {
    method: 'DELETE',
  });

export const put = (url, token, body) =>
  request(url, token, {
    method: 'PUT',
    body: JSON.stringify(body ?? {}),
  });

export const post = (url, token, body) =>
  request(url, token, {
    method: 'POST',
    body: JSON.stringify(body ?? {}),
  });

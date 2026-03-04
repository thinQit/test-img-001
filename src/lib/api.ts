type ApiGetOptions = RequestInit & { revalidate?: number };

const getBaseUrl = () => {
  if (typeof window !== 'undefined') return '';
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NEXT_PUBLIC_BASE_URL) return process.env.NEXT_PUBLIC_BASE_URL;
  return 'http://localhost:3000';
};

export const api = {
  async get<T>(path: string, options: ApiGetOptions = {}): Promise<T | null> {
    const { revalidate, ...init } = options;
    const url = `${getBaseUrl()}${path}`;
    const response = await fetch(url, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers ?? {})
      },
      cache: 'no-store',
      next: revalidate ? { revalidate } : undefined
    });

    if (!response.ok) {
      return null;
    }

    try {
      return (await response.json()) as T;
    } catch (_error) {
      return null;
    }
  }
};

import type * as trpcNext from '@trpc/server/adapters/next';
import { getAuth } from '@clerk/nextjs/server';

interface CreateContextOptions {
  userId: string | null;
}

export async function createContextInner(opts: CreateContextOptions) {
  return {
    userId: opts.userId,
  };
}

export type Context = Awaited<ReturnType<typeof createContextInner>>;

export async function createContext(
  opts: trpcNext.CreateNextContextOptions,
): Promise<Context> {
  const { userId } = getAuth(opts.req);

  return createContextInner({
    userId,
  });
}

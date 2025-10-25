import { router, protectedProcedure } from '../trpc';
import { prisma } from '~/server/prisma';
import { clerkClient } from '@clerk/nextjs/server';

export const userRouter = router({
  sync: protectedProcedure.mutation(async ({ ctx }) => {
    const userId = ctx.userId;

    const existingUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (existingUser) {
      return existingUser;
    }

    const client = await clerkClient();
    const clerkUser = await client.users.getUser(userId);

    const newUser = await prisma.user.create({
      data: {
        clerkId: userId,
        username: clerkUser.username ?? undefined,
        name:
          `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim() ||
          undefined,
        imageUrl: clerkUser.imageUrl,
      },
    });

    return newUser;
  }),
});

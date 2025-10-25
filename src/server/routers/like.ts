import { router, protectedProcedure } from '../trpc';
import { z } from 'zod';
import { prisma } from '~/server/prisma';

export const likeRouter = router({
  toggle: protectedProcedure
    .input(z.object({ postId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const existing = await prisma.like.findUnique({
        where: {
          userId_postId: {
            userId: ctx.userId,
            postId: input.postId,
          },
        },
      });

      if (existing) {
        await prisma.like.delete({
          where: { id: existing.id },
        });
        return { liked: false };
      }

      await prisma.like.create({
        data: {
          userId: ctx.userId,
          postId: input.postId,
        },
      });
      return { liked: true };
    }),

  byPost: protectedProcedure
    .input(z.object({ postId: z.string() }))
    .query(async ({ input, ctx }) => {
      const like = await prisma.like.findUnique({
        where: {
          userId_postId: {
            userId: ctx.userId,
            postId: input.postId,
          },
        },
      });
      return { liked: !!like };
    }),
});

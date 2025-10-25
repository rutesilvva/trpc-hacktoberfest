import { router, publicProcedure, protectedProcedure } from '../trpc';
import { z } from 'zod';
import { prisma } from '~/server/prisma';
import type { Prisma } from '@prisma/client';

const defaultCommentSelect = {
  id: true,
  text: true,
  createdAt: true,
  updatedAt: true,
  userId: true,
  postId: true,
  user: {
    select: {
      id: true,
      username: true,
      name: true,
      imageUrl: true,
    },
  },
} satisfies Prisma.CommentSelect;

export const commentRouter = router({
  list: publicProcedure
    .input(z.object({ postId: z.string() }))
    .query(async ({ input }) => {
      const comments = await prisma.comment.findMany({
        where: { postId: input.postId },
        select: defaultCommentSelect,
        orderBy: { createdAt: 'asc' },
      });
      return comments;
    }),

  add: protectedProcedure
    .input(
      z.object({
        postId: z.string(),
        text: z.string().min(1),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const comment = await prisma.comment.create({
        data: {
          text: input.text,
          postId: input.postId,
          userId: ctx.userId,
        },
        select: defaultCommentSelect,
      });
      return comment;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const comment = await prisma.comment.findUnique({
        where: { id: input.id },
      });

      if (!comment) {
        throw new Error('Comment not found');
      }

      if (comment.userId !== ctx.userId) {
        throw new Error('Unauthorized');
      }

      await prisma.comment.delete({
        where: { id: input.id },
      });

      return { success: true };
    }),
});

export const QUEUE_NAMES = {
  WEBHOOK: 'plivra.webhook',
  MEDIA: 'plivra.media',
  SEO: 'plivra.seo',
  PUBLISH: 'plivra.publish',
  EMAIL: 'plivra.email',
  TRASH: 'plivra.trash',
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

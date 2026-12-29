export const postSchema = {
  type: 'object',
  required: ['userId', 'id', 'title', 'body', 'author'],
  properties: {
    userId: { type: 'number' },
    id: { type: 'number' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
};
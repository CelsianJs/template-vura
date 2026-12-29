import type { CelsianReply, CelsianRequest } from '@celsian/vura-core';

export function GET(req: CelsianRequest, reply: CelsianReply) {
  const { name } = req.query;
  return reply.json({ message: name ? `Hello, ${name}!` : 'Hello from your API.' });
}

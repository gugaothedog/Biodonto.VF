import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleNodeRequest } from '../../serverless-api.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  return handleNodeRequest(req, res, 'dev/change-password');
}

import { ZodSchema } from 'zod';
import { fail } from './response';

export async function parseBody<T>(request: Request, schema: ZodSchema<T>) {
  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);
  if (!result.success) {
    return { error: fail(result.error.message, 422) } as const;
  }
  return { data: result.data } as const;
}

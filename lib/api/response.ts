import { NextResponse } from 'next/server';
import { logError } from '@/lib/utils/logger';

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  meta?: Record<string, unknown>;
};

export function ok<T>(data: T, meta?: Record<string, unknown>) {
  return NextResponse.json<ApiResponse<T>>({ success: true, data, meta });
}

export function fail(error: string, status = 400) {
  logError('API error', { error, status });
  return NextResponse.json<ApiResponse<null>>({ success: false, error }, { status });
}

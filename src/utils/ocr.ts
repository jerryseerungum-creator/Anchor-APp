import { Category } from '../types';

export interface OcrResult {
  name?: string;
  cost?: number;
  category?: Category;
}

/**
 * Placeholder OCR extraction. Simulates processing time and returns a best-effort
 * guess so the photo-entry flow can be built and tested end-to-end. Swap this out
 * for a real OCR/receipt-parsing API call (e.g. a vision model or OCR service)
 * when that integration is ready — the return shape should stay the same so the
 * Add Subscription screen doesn't need to change.
 */
export async function extractSubscriptionFromImage(_imageUri: string): Promise<OcrResult> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return {
    name: '',
    cost: undefined,
    category: 'Other',
  };
}

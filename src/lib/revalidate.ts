import { revalidatePath } from 'next/cache'

/** Refresh every public page after content changes in the admin. */
export const revalidateSite = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Not inside a Next.js request (e.g. seed or CLI); nothing to refresh.
  }
}

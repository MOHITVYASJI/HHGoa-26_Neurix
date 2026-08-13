/**
 * Optional Supabase client.
 * Only initializes if environment variables are present.
 * The core app works fully without it.
 */

interface StorageResult {
  success: boolean;
  url?: string;
  id?: string;
  error?: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export function isStorageAvailable(): boolean {
  return !!(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export async function uploadBuilderCard(
  blob: Blob,
  metadata: {
    name: string;
    stack: string;
    team?: string;
    builderClass: string;
  }
): Promise<StorageResult> {
  if (!isStorageAvailable()) {
    return {
      success: false,
      error: 'Storage not configured. Your ID can still be downloaded locally.',
    };
  }

  try {
    const id = `hh26-${metadata.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;
    const filename = `${id}.png`;

    // Upload image to Supabase Storage
    const uploadRes = await fetch(
      `${SUPABASE_URL}/storage/v1/object/builder-cards/${filename}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'image/png',
          'x-upsert': 'true',
        },
        body: blob,
      }
    );

    if (!uploadRes.ok) {
      throw new Error('Upload failed');
    }

    const imageUrl = `${SUPABASE_URL}/storage/v1/object/public/builder-cards/${filename}`;

    // Store metadata
    await fetch(`${SUPABASE_URL}/rest/v1/builder_cards`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'apikey': SUPABASE_ANON_KEY!,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify({
        id,
        name: metadata.name,
        stack: metadata.stack,
        team: metadata.team || null,
        builder_class: metadata.builderClass,
        image_url: imageUrl,
        created_at: new Date().toISOString(),
      }),
    }).catch(() => {
      // Metadata storage is non-critical
    });

    return { success: true, url: imageUrl, id };
  } catch {
    return {
      success: false,
      error: 'Could not upload to cloud. Your ID can still be downloaded locally.',
    };
  }
}

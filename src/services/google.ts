/**
 * Google Drive public folder image service.
 *
 * For public Google Drive folders we cannot call the Drive API from the browser
 * without an API key (CORS blocks direct page scraping too). Instead we maintain
 * a lightweight manifest of file‐IDs that belong to the folder and build
 * thumbnail / full‐size URLs from them.
 *
 * To add more images, simply append their Drive file ID to the array below.
 * You can find the file ID in the shareable link:
 *   https://drive.google.com/file/d/<FILE_ID>/view
 */

export interface DriveImage {
  id: string;
  name: string;
}

// ── Image manifest for folder 1IRJccvx-VCRt42hUox6ZZVX_YbeP5wyM ──
const DRIVE_IMAGES: DriveImage[] = [
  { id: '1GnNc1jadm3s8WW8speIH3lT-_u3O07Zd', name: 'Lab Setup 1' },
  { id: '1LPshWR5NmYMoS0TjENjApeYWqdEOmr8-', name: 'Lab Setup 2' },
  { id: '1CNBDHLNiamtnqk1q9m_o28FHRCgUWiuk', name: 'Lab Setup 3' },
  { id: '1s8ZnHawjqgMiAgRu5oakryZcbGWfHt_B', name: 'Lab Setup 4' },
  { id: '17dmjGIw51f4JcKU4KTTU4Zrha12Ir8mX', name: 'Lab Setup 5' },
  { id: '1siIi5gVNmtdjXVWBT57KYrw17RSOfKO_', name: 'Lab Setup 6' },
  { id: '1geBxt8t0ifWn2FYKaW20sb_--_0nq5XO', name: 'Lab Setup 7' },
  { id: '1WdgBICBtxxmoP0iCcF47sieLSm5USxo_', name: 'Lab Setup 8' },
  { id: '1iG_z5w0L9N_0qNtv2T4DPOb9ya0MA7tW', name: 'Lab Setup 9' },
  { id: '1tSbqM2oMs0aT2DWXJVAGx7JXvKUhQQyc', name: 'Lab Setup 10' },
];

/**
 * Returns an array of DriveImage objects for the public folder.
 * Uses the static manifest above (no network call needed).
 */
export async function listPublicDriveImages(_folderId?: string): Promise<DriveImage[]> {
  return DRIVE_IMAGES;
}

/**
 * Build a direct‐view URL for a public Google Drive image.
 * This URL works in <img> tags without CORS issues.
 */
export function driveImageUrl(fileId: string): string {
  return `https://lh3.googleusercontent.com/d/${fileId}`;
}

/**
 * Fetch public Google Sheet as CSV and parse into rows of strings.
 * sheetUrl should be a normal sharing URL like
 *   https://docs.google.com/spreadsheets/d/<ID>/edit?...
 */
export async function fetchPublicSheetCsv(sheetUrl: string): Promise<string[][]> {
  const idMatch = sheetUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (!idMatch) throw new Error('Invalid Google Sheet URL');
  const sheetId = idMatch[1];
  const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;
  const response = await fetch(csvUrl);
  if (!response.ok) throw new Error('Failed to fetch sheet CSV');
  const csvText = await response.text();
  const rows = csvText.trim().split('\n').map(line => line.split(','));
  return rows;
}

/**
 * TEMPORARY PLACEHOLDER ASSETS
 * ============================
 * All image and video references below are temporary placeholders for the
 * Red Panda Outpost website. They must be replaced with final client-approved
 * assets before launch.
 *
 * - Existing project images (public/images/*) are preferred where a suitable
 *   asset is available.
 * - External placeholders (placehold.co) are used only where no suitable
 *   project image exists.
 * - Do not overwrite or delete existing client images.
 *
 * Each path is clearly marked so original client assets can be swapped in by
 * updating a single value here.
 */

// --- Images ----------------------------------------------------------------
// Section images use a consistent 3:2 placeholder ratio (900x600) where an
// external placeholder is required.

export const PLACEHOLDER_IMAGES = {
  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Property exterior view; used for the no-single-use-plastic section.
  noSingleUsePlastic: '/images/exterior-evening-view.webp',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Dining room view; used for the farm-to-table cuisine section.
  farmToTable: '/images/dining.webp',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Cosy lounge with fireplace; used for the refurbished tea house section.
  teaHouse: '/images/living-room-fireplace.webp',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Red panda in a tree; used for the bespoke expedition section.
  redPandaExpedition: '/images/red-panda-climbing-tree.webp',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // No suitable project image available – external temporary placeholder.
  lamaChanting: 'https://placehold.co/900x600?text=Lama+Chanting+Placeholder',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Himalayan bird; used for the birds and birdwatching section.
  birds: '/images/bird.webp',

  // TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET
  // Himalayan ridge landscape; used for the hiking and nature trails section.
  hiking: '/images/eastern-himalayas.webp',
} as const;

// --- Videos ----------------------------------------------------------------
// The Hero section plays separate desktop and mobile video sources. The
// current working video (video1.mp4) is kept as the fallback source so the
// site never plays nothing while client videos are being finalised.
// TEMPORARY PLACEHOLDER – REPLACE WITH CLIENT ASSET (desktop & mobile paths)

export const PLACEHOLDER_VIDEOS = {
  desktop: '/images/video-desktop.mp4',
  mobile: '/images/video-mobile.mp4',
  // Current working video – do not delete.
  fallback: '/images/video1.mp4',
} as const;

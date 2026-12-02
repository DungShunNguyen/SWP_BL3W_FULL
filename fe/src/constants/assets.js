import UNKNOWN_STORAGE_IMAGE from "../assets/storage-unknown.svg";
/**
 * Centralized Static and Fallback Assets.
 * Eliminates hardcoded image URLs scattered across components.
 */

export const DEFAULT_STAFF_AVATARS = Object.freeze([
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
]);

export const DEFAULT_STORAGE_UNIT_IMAGE =
  UNKNOWN_STORAGE_IMAGE;

export const STORAGE_TYPE_PLACEHOLDERS = Object.freeze({
  "S-DRY": UNKNOWN_STORAGE_IMAGE,
  "M-DRY": UNKNOWN_STORAGE_IMAGE,
  "M-SEAFOOD": UNKNOWN_STORAGE_IMAGE,
  "L-WARM": UNKNOWN_STORAGE_IMAGE,
  "XL-CLIMATE": UNKNOWN_STORAGE_IMAGE,
  "MINI-DRY": UNKNOWN_STORAGE_IMAGE,
  "S-SEAFOOD": UNKNOWN_STORAGE_IMAGE,
  "M-WARM": UNKNOWN_STORAGE_IMAGE,
});

export const FACILITY_GALLERY_PHOTOS = Object.freeze([
  UNKNOWN_STORAGE_IMAGE,
  UNKNOWN_STORAGE_IMAGE,
  UNKNOWN_STORAGE_IMAGE,
  UNKNOWN_STORAGE_IMAGE,
  UNKNOWN_STORAGE_IMAGE,
  UNKNOWN_STORAGE_IMAGE,
]);

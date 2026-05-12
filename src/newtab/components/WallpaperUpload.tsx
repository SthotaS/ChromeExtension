import { useEffect, useState, type ChangeEvent } from 'react';
import { setWallpaperMeta, type ExtensionSettings } from '@/storage/storage';
import { deleteWallpaper, getWallpaper, saveWallpaper } from '@/storage/wallpaperDb';

interface WallpaperUploadProps {
  version: number;
  wallpaperMeta: ExtensionSettings['wallpaperMeta'];
  onWallpaperChange: (wallpaperMeta: ExtensionSettings['wallpaperMeta']) => void;
}

const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export default function WallpaperUpload({
  version,
  wallpaperMeta,
  onWallpaperChange,
}: WallpaperUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    let isMounted = true;
    let objectUrl: string | null = null;

    async function loadPreview() {
      try {
        const wallpaper = await getWallpaper();

        if (!isMounted || !wallpaper) {
          setPreviewUrl(null);
          return;
        }

        objectUrl = URL.createObjectURL(wallpaper);
        setPreviewUrl(objectUrl);
      } catch (error) {
        console.error('Failed to load wallpaper preview:', error);
        setPreviewUrl(null);
      }
    }

    loadPreview();

    return () => {
      isMounted = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [version]);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setStatusMessage('Use a JPG, PNG, or WEBP image.');
      event.target.value = '';
      return;
    }

    await saveWallpaper(file);

    const nextMeta: ExtensionSettings['wallpaperMeta'] = {
      storageType: 'indexeddb',
      updatedAt: new Date().toISOString(),
    };

    await setWallpaperMeta(nextMeta);
    onWallpaperChange(nextMeta);
    setStatusMessage('Wallpaper updated.');
    event.target.value = '';
  }

  async function handleRemove() {
    await deleteWallpaper();

    const nextMeta: ExtensionSettings['wallpaperMeta'] = {
      storageType: 'none',
      updatedAt: new Date().toISOString(),
    };

    await setWallpaperMeta(nextMeta);
    onWallpaperChange(nextMeta);
    setStatusMessage('Wallpaper removed.');
  }

  return (
    <div className="settings-section">
      <div className="section-heading">
        <div>
          <p className="section-title">Wallpaper</p>
          <p className="section-copy">Use your own image or keep the built-in gradient.</p>
        </div>
        <span className="status-pill">
          {wallpaperMeta.storageType === 'indexeddb' ? 'Custom image' : 'Default background'}
        </span>
      </div>

      <div className="wallpaper-upload">
        <div className="wallpaper-preview" aria-hidden="true">
          {previewUrl ? (
            <div
              className="wallpaper-preview-image"
              style={{ backgroundImage: `url(${previewUrl})` }}
            />
          ) : (
            <div className="wallpaper-preview-image wallpaper-preview-image--fallback" />
          )}
        </div>

        <div className="wallpaper-controls">
          <label className="primary-button file-button" htmlFor="wallpaper-upload-input">
            Upload image
          </label>
          <input
            accept=".jpg,.jpeg,.png,.webp"
            className="sr-only"
            id="wallpaper-upload-input"
            onChange={handleFileChange}
            type="file"
          />
          <button
            className="secondary-button"
            disabled={wallpaperMeta.storageType !== 'indexeddb'}
            onClick={handleRemove}
            type="button"
          >
            Remove
          </button>
        </div>
      </div>

      {statusMessage ? <p className="helper-text">{statusMessage}</p> : null}
    </div>
  );
}

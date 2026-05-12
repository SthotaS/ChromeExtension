import { useEffect, useState } from 'react';
import { blobToObjectUrl, getWallpaper } from '@/storage/wallpaperDb';

interface WallpaperProps {
  version: number;
}

export default function Wallpaper({ version }: WallpaperProps) {
  const [wallpaperUrl, setWallpaperUrl] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let objectUrl: string | null = null;

    async function loadWallpaper() {
      try {
        const wallpaper = await getWallpaper();

        if (!isMounted || !wallpaper) {
          setWallpaperUrl(null);
          return;
        }

        objectUrl = blobToObjectUrl(wallpaper);
        setWallpaperUrl(objectUrl);
      } catch (error) {
        console.error('Failed to load wallpaper:', error);
        setWallpaperUrl(null);
      }
    }

    loadWallpaper();

    return () => {
      isMounted = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [version]);

  return (
    <div
      className={wallpaperUrl ? 'wallpaper wallpaper--image' : 'wallpaper wallpaper--fallback'}
      style={wallpaperUrl ? { backgroundImage: `url(${wallpaperUrl})` } : undefined}
    />
  );
}

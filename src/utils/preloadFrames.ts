export interface PreloadProgress {
  loadedCount: number;
  totalCount: number;
  progressPercent: number;
  isComplete: boolean;
}

export function preloadFrames(
  imageUrls: string[],
  onProgress?: (progress: PreloadProgress) => void
): Promise<HTMLImageElement[]> {
  return new Promise((resolve) => {
    let loadedCount = 0;
    const totalCount = imageUrls.length;
    const loadedImages: HTMLImageElement[] = new Array(totalCount);

    if (totalCount === 0) {
      onProgress?.({ loadedCount: 0, totalCount: 0, progressPercent: 100, isComplete: true });
      resolve([]);
      return;
    }

    const checkProgress = (img: HTMLImageElement, index: number) => {
      loadedCount++;
      loadedImages[index] = img;
      const progressPercent = Math.min(100, Math.round((loadedCount / totalCount) * 100));
      const isComplete = loadedCount >= totalCount;

      onProgress?.({
        loadedCount,
        totalCount,
        progressPercent,
        isComplete,
      });

      if (isComplete) {
        resolve(loadedImages);
      }
    };

    imageUrls.forEach((url, index) => {
      const img = new Image();
      img.onload = () => checkProgress(img, index);
      img.onerror = () => {
        // Fallback gracefully on missing/corrupt frames
        console.warn(`Frame failed to load: ${url}`);
        checkProgress(img, index);
      };
      img.src = url;
    });
  });
}

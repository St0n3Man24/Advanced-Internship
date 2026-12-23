export function getAudioDuration(audioLink) {
    return new Promise((resolve) => {
      if (!audioLink) {
        resolve(null);
        return;
      }
      const audio = new Audio();

      audio.preload = "metadata";
      audio.addEventListener("loadedmetadata", () => {
        resolve(audio.duration);
      });
      audio.addEventListener("error", () => {
        resolve(null);
      });
      audio.src = audioLink;
    });
  };
# Video Downloader

This small Node.js utility downloads and clips videos (example: YouTube) using `yt-dlp` and `ffmpeg`.

**Description**: - A tiny program that demonstrates how to download and trim a video using `yt-dlp` with `ffmpeg` as the downloader/recoder. The example entrypoint (`index.js`) shows how to call the exported `videoDownloadHandler` function.

**Prerequisites**:

- **Node.js**: Install Node.js (v14+ recommended).
- **yt-dlp**: Command-line downloader used by the project.
- **ffmpeg**: Required by `yt-dlp` for clipping/recoding.

Install `ffmpeg` and `yt-dlp` on Debian/Ubuntu:

```bash
sudo apt update
sudo apt install -y ffmpeg
# Install yt-dlp (one option)
python3 -m pip install -U yt-dlp
```

Or install `yt-dlp` system-wide (binary):

```bash
sudo curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp
sudo chmod a+rx /usr/local/bin/yt-dlp
```

**Install dependencies**:

```bash
cd videoDownloader
npm install
```

**Usage**

- Run the example script:

```bash
node index.js
```

- Programmatic usage (from `index.js` or other modules):

```javascript
import { videoDownloadHandler } from "./videoDownloadHandler.js";

// signature: videoDownloadHandler(url, start, end, output)
videoDownloadHandler(
  "https://www.youtube.com/watch?v=VIDEO_ID",
  "00:00:00",
  "00:00:30",
  "clip.mov"
)
  .then((outPath) => console.log("Saved to", outPath))
  .catch(console.error);
```

**Output Location**

- Clips are saved to the `VideoDownloads` folder on your Desktop: `~/Desktop/VideoDownloads`.

**Function Options**

- `url` (string): video URL to download.
- `start` (string): start time, format `HH:MM:SS`.
- `end` (string): end time, format `HH:MM:SS`.
- `output` (string, optional): output filename (default: `clipped-video.mov`).

**Troubleshooting**

- If the command fails with `yt-dlp` not found, make sure `yt-dlp` is installed and in your PATH.
- If `ffmpeg` errors occur, verify `ffmpeg` is installed and working: `ffmpeg -version`.
- Permission problems creating `~/Desktop/VideoDownloads`: ensure your home Desktop exists and you have write permissions.

**Contributing**

- Suggestions, bug reports, and pull requests welcome. Open an issue first to discuss larger changes.

**License**

- MIT-style: modify as appropriate for your project.

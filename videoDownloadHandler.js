import {exec } from 'child_process';
import path from 'path';
import os from 'os';
import fs from 'fs';
export function videoDownloadHandler(url, start, end,  output = "clipped-video.mov") {
    return new Promise((resolve, reject) => {

        const outDir  = path.join(os.homedir(), 'Desktop', 'VideoDownloads');

        try {
            fs.mkdirSync(outDir, { recursive: true });
        }
        catch (error) {
            return reject(error);
        }

        const outputPath = path.join(outDir, output);


        const cdm = `yt-dlp "${url}"\
        --downloader ffmpeg\
        --download-sections "*${start}-${end}"\
        --recode-video mov\
        -o "${outputPath}"`;


        exec(cdm, (error) => {      
            if (error) {
                return reject(error);
            }
            resolve(outputPath);
        }
    );
    });




}


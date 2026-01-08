import {videoDownloadHandler} from './videoDownloadHandler.js';

const videoObject = {
    url: 'https://www.youtube.com/watch?v=orVYUPhl3r0',
    start:"00:00:00",
    end:"00:01:00",
    clipName: 'rockets-tb.mov',
};


videoDownloadHandler(
     videoObject.url, videoObject.start, videoObject.end, videoObject.clipName    
).then((outputPath) => {
    console.log(`Video downloaded and clipped successfully: ${outputPath}`);
}).catch((error) => {
    console.error(`Error downloading or clipping video: ${error}`);
});

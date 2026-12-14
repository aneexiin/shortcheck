# ShortCheck

[Open ShortCheck](https://aneexiin.github.io/shortcheck/) · English / Русский

Preview a vertical video in three simulated feeds side by side. One video decoder keeps TikTok, Reels and Shorts on the same frame. No sign-in, analytics or file uploads.

![Preview of the three feeds](preview.jpg)

## Try it

Open the live app or download and open **index.html** offline. Drop a browser-compatible video, scrub to a subtitle or face, and toggle Safe zones. Try your caption and switch between 9:16 and 9:19.5. Covers shows the current frame at sample crop ratios. Swipe sideways on narrow screens.

These are illustrative layouts with fictional engagement counts. Actual controls, crops and caption wrapping vary. Guides are fixed estimates, not automated detection. FPS estimates use up to 180 video packets when readable. Bitrate is the average for the whole file. Playback depends on your browser codecs.

## По-русски

Откройте **index.html** или сайт и выберите видео. Перемотайте на нужный кадр, включите безопасные зоны и введите подпись. Так можно заметить, где кнопки закроют лицо или субтитры. На телефоне листайте макеты вбок. Вкладка «Обложки» показывает варианты обрезки кадра.

Файлы остаются на устройстве. Разметка примерная, пересечения нужно проверять визуально. Частота кадров оценивается по началу видео, битрейт по всему файлу.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`. Edit app.html, main.tsx, scene.tsx and style.css. Run `npm run build` to type-check and regenerate the standalone index.html before committing.

Smoke test with a 25 FPS WebM. Pause, seek, compare the three previews, check resolution and FPS, switch to covers, then reset to demo. Test a narrow viewport and a file your browser cannot decode.

Original code and illustration under MIT. Dependency licenses are in THIRD-PARTY.txt. Independent project, unaffiliated with the platforms shown.

# Jesus Events 2027

A guided reading app for 2027: 60 events from the life of Jesus over 52 weeks, with a main and a companion reading each week.

## Using the app

1. The app opens at the current week. Use the arrows or the list to choose another.
2. Read the passage in Bible Gateway or YouVersion. Choose your Bible version in Settings.
3. Answer the three questions: **Observe** a detail in the text, **Interpret** what it means, and **Apply** it.
4. Check off the event and the weekly readings as you finish them.

You can install the app from your browser's menu. It then opens without a connection, although the Bible links still need one.

## Where answers are stored

Answers stay in your browser's local storage and are never sent anywhere. Clearing browser data deletes them, so use **Settings > Export backup** now and then. **Import backup** restores the file or moves your answers to another device.

## Editing the content

- `src/data/jesus-events_2027.json`: weeks, events and readings
- `src/data/questions.ts`: the questions, by event number
- `src/data/versions.ts`: the Bible versions offered

Answers are saved by event and week number, so changing the wording does not affect them. Renumbering does.

## Development

This project uses [Vite+](https://viteplus.dev/guide/).

```sh
vp install
vp dev
vp check
vp test
vp run build
vp preview
```

If you change `public/favicon.svg`, run `npx pwa-assets-generator` to rebuild the other icons.

## Deployment

A push to `main` runs the checks and publishes to GitHub Pages. In the repository's **Settings > Pages**, set the source to **GitHub Actions** first. The app expects to be served from `/jesus-events/`; change `base` in `vite.config.ts` if the repository has another name.

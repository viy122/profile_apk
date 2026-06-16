# Project preview images

Drop your project landing-page screenshots here, then wire them into
`data/projects.ts`. Until you do, each card shows a branded gradient banner.

## Suggested filenames

| Project       | File name             |
| ------------- | --------------------- |
| Smart Harvest | `smart-harvest.png`   |
| PRISM         | `prism.png`           |
| SkillHive     | `skillhive.png`       |
| ATLAS         | `atlas.png`           |

A 16:9 crop (e.g. 1280×720) of the hero section looks best.

## Wiring one up

In `data/projects.ts`, add an `image` field to the project:

```ts
{
  id: 'smart-harvest',
  // ...
  image: require('@/assets/images/projects/smart-harvest.png'),
}
```

That's it — the card and detail sheet pick it up automatically. Remove the
`image` line (or delete the file) to fall back to the gradient banner.

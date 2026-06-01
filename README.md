# Bodymovin for TGS

Bodymovin for TGS is an Adobe After Effects CEP extension for exporting animations in a Telegram sticker-friendly Bodymovin/Lottie workflow.

It is based on Bodymovin and is packaged as an After Effects panel with the tooling needed to prepare animation data for `.tgs` sticker pipelines.

## What It Does

- Exports After Effects compositions through a Bodymovin-style panel.
- Includes the bundled Lottie player/runtime assets used for preview and export workflows.
- Includes JSX helpers for reading AE projects, layers, masks, shapes, text, keyframes, gradients, and expressions.
- Includes import/runtime code used by the TGS-oriented build.
- Targets Adobe After Effects through the CEP extension system.

## Installation

Copy the `bodymovin-for-tgs` folder into your Adobe CEP extensions directory:

```text
~/Library/Application Support/Adobe/CEP/extensions/bodymovin-for-tgs
```

Then open After Effects and launch the panel from:

```text
Window > Extensions > Bodymovin for TGS
```

If unsigned CEP extensions are disabled, enable CEP debug mode before launching After Effects.

## Notes

This repository contains the extension source/package files, not a signed ZXP build. Re-sign the extension separately if you need a distributable signed package.

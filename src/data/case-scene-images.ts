import type { ImageMetadata } from 'astro';
import oilWebsite from '../assets/approved/build-oil-wide.png';
import summitDevices from '../assets/work/smd-devices.png';
import fusion from '../assets/lanes/intelligence-fusion.png';
import oilApp from '../assets/lanes/intelligence-uos-white.png';

// Keep the portfolio features and their case-study scenes on the same artwork.
export const caseSceneImages: Record<string, ImageMetadata> = {
  'build-uos': oilWebsite,
  'demand-summit': summitDevices,
  'intelligence-fusion': fusion,
  'intelligence-uos': oilApp,
};

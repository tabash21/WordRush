const referenceWidth = 390;
const referenceHeight = 844;

const scale = (size: number, dimension: number, reference: number) =>
  size * Math.min(1.2, Math.max(0.85, dimension / reference));

export const wp = (size: number, width: number) => scale(size, width, referenceWidth);

export const hp = (size: number, height: number) => scale(size, height, referenceHeight);

export const fp = (size: number, width: number) => wp(size, width);

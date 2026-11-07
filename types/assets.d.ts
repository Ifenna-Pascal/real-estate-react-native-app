// Lets TypeScript understand image and font imports bundled by Metro.
// (Expo also generates expo-env.d.ts on `expo start`, but that file is git-ignored.)
declare module "*.png" {
  const value: number;
  export default value;
}
declare module "*.jpg" {
  const value: number;
  export default value;
}
declare module "*.jpeg" {
  const value: number;
  export default value;
}
declare module "*.ttf" {
  const value: number;
  export default value;
}

// A minimal mutable bridge between DOM interactions (experience card clicks)
// and the WebGL render loop, without forcing React re-renders on every frame.
export const journeyState = {
  coreGrowth: 0, // 0..1, increases as the visitor explores experience cards in chapter 8
};

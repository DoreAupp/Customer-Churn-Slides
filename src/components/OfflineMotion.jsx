import React from "react";
function Fade({ initial, animate, transition, ...props }) {
  return <div {...props} />;
}
export const motion = { div: Fade };

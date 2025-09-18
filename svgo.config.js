export default {
  plugins: [
    {
      name: "removeAttrs",
      params: {
        attrs: ["fill", "stroke", "width", "height"],
      },
    },
    {
      name: "addAttributesToSVGElement",
      params: {
        attributes: [{ fill: "currentColor" }],
      },
    },
  ],
};

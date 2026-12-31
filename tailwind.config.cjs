module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-secondary-fixed": "#261a00",
              "error-container": "#93000a",
              "on-error-container": "#ffdad6",
              "secondary-fixed-dim": "#fabd00",
              "on-surface-variant": "#cbc3d8",
              "surface-container": "#251e1c",
              "on-surface": "#ede0dc",
              "secondary-container": "#fabd00",
              "secondary-fixed": "#ffdf9e",
              "surface-dim": "#181210",
              "inverse-on-surface": "#362f2c",
              "on-tertiary": "#422a26",
              "on-primary-fixed-variant": "#5103ce",
              "primary-fixed": "#e8ddff",
              "secondary": "#ffdf9e",
              "tertiary-fixed": "#ffdad4",
              "inverse-surface": "#ede0dc",
              "on-primary-container": "#fcf6ff",
              "tertiary-fixed-dim": "#e3beb8",
              "surface-container-lowest": "#130d0b",
              "outline": "#948ea1",
              "surface-bright": "#3f3835",
              "on-secondary-container": "#6a4e00",
              "on-secondary": "#3f2e00",
              "surface-container-highest": "#3b3331",
              "on-error": "#690005",
              "tertiary-container": "#896b66",
              "on-background": "#ede0dc",
              "surface-variant": "#3b3331",
              "on-tertiary-fixed": "#2b1613",
              "surface-container-high": "#2f2826",
              "on-secondary-fixed-variant": "#5b4300",
              "on-primary-fixed": "#20005e",
              "on-primary": "#380095",
              "primary-container": "#7d4efa",
              "outline-variant": "#494455",
              "on-tertiary-fixed-variant": "#5b403c",
              "primary-fixed-dim": "#cebdff",
              "surface": "#181210",
              "on-tertiary-container": "#fff6f5",
              "tertiary": "#e3beb8",
              "inverse-primary": "#6935e5",
              "primary": "#cebdff",
              "surface-tint": "#cebdff",
              "background": "#181210",
              "error": "#ffb4ab",
              "surface-container-low": "#201a18"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "margin-desktop": "64px",
              "gutter": "24px",
              "container-max": "1280px",
              "unit": "8px",
              "margin-mobile": "20px"
      },
      "fontFamily": {
              "body-md": [
                      "Space Grotesk"
              ],
              "label-sm": [
                      "Space Grotesk"
              ],
              "body-lg": [
                      "Space Grotesk"
              ],
              "headline-lg": [
                      "Libre Caslon Text"
              ],
              "headline-lg-mobile": [
                      "Libre Caslon Text"
              ],
              "headline-xl": [
                      "Libre Caslon Text"
          ]
      },
      "fontSize": {
              "body-md": [
                      "16px",
                      {
                              "lineHeight": "24px",
                              "fontWeight": "400"
                      }
              ],
              "label-sm": [
                      "12px",
                      {
                              "lineHeight": "16px",
                              "letterSpacing": "0.05em",
                              "fontWeight": "600"
                      }
              ],
              "body-lg": [
                      "18px",
                      {
                              "lineHeight": "28px",
                              "fontWeight": "400"
                      }
              ],
              "headline-lg": [
                      "32px",
                      {
                              "lineHeight": "40px",
                              "fontWeight": "600"
                          }
              ],
              "headline-lg-mobile": [
                      "28px",
                      {
                              "lineHeight": "36px",
                              "fontWeight": "600"
                      }
              ],
              "headline-xl": [
                      "48px",
                      {
                              "lineHeight": "56px",
                              "letterSpacing": "-0.02em",
                              "fontWeight": "700"
                      }
              ]
      }
    },
  },
};

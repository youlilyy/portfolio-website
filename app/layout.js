import localFont from "next/font/local";
import BackgroundShader from "./components/BackgroundShader"; // This imports the BackgroundShader component which is a client component that uses the ShaderGradientCanvas component from the @shadergradient/react package. This component renders a shader gradient background on the page.

const displayFont = localFont({
  src: "./fonts/RelationshipOfMelodrame.ttf",
  variable: "--font-display",
});
const monoFont = localFont({
  src: "./fonts/VCRosdNEUE.ttf",
  variable: "--font-mono",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${monoFont.variable}`}>
      <body>
        <BackgroundShader />
        {children}
      </body>
    </html>
  );
}

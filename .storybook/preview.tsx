import type { Preview } from "@storybook/react-vite";
import "../app/globals.css";
import "./preview.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className="p-8 bg-background text-foreground font-sans antialiased">
        <Story />
      </div>
    ),
  ],
};

export default preview;

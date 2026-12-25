import type { Preview } from "@storybook/react-vite";
import "../app/globals.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className="p-8 bg-background text-foreground">
        <Story />
      </div>
    ),
  ],
};

export default preview;

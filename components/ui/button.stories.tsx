import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "지원하기",
    variant: "default",
    size: "default",
    onClick: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "지원하기" });
    await expect(button).toBeVisible();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button variant="default">지원하기</Button>
      <Button variant="secondary">동아리 소개</Button>
      <Button variant="outline">FAQ 보기</Button>
      <Button variant="ghost">더보기</Button>
      <Button variant="destructive">취소</Button>
      <Button variant="link">자세히 보기</Button>
    </div>
  ),
};

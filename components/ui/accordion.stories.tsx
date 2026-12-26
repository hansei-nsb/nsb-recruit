import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

const meta: Meta<typeof Accordion> = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const FAQ: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-lg">
      <AccordionItem value="item-1">
        <AccordionTrigger>NSB에서는 무엇을 배우나요?</AccordionTrigger>
        <AccordionContent>
          클라우드 인프라, 리눅스 서버 운영, 네트워크 아키텍처와 기능경기대회 실습을 진행합니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>초보자도 지원할 수 있나요?</AccordionTrigger>
        <AccordionContent>
          네! 클라우드 서비스를 전혀 몰라도 열정만 있다면 선배들과 함께 기초부터 배울 수 있습니다.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const secondTrigger = canvas.getByRole("button", {
      name: /초보자도 지원할 수 있나요/i,
    });
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(secondTrigger);
    await expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    await expect(
      canvas.getByText(/열정만 있다면 선배들과 함께 기초부터 배울 수 있습니다/i)
    ).toBeVisible();
  },
};

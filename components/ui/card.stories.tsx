import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const RecruitmentCard: Story = {
  render: () => (
    <Card className="w-full max-w-[400px]">
      <CardHeader>
        <CardTitle>Network Server Build</CardTitle>
        <CardDescription>교내 자율동아리 NSB 신입부원 모집</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>클라우드 서비스, 네트워크 구축 및 컴퓨터 시스템 실습을 함께 공부합니다.</p>
        <p>모집 대상: 한세사이버보안고등학교 재학생</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">자세히 보기</Button>
        <Button>지원하기</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Network Server Build")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "지원하기" })).toBeVisible();
  },
};

export const IntroFeatureCards: Story = {
  render: () => (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
      {[
        {
          src: "/aws.png",
          alt: "AWS 클라우드 아이콘",
          title: "Cloud",
          description: "클라우드 서비스의 핵심기술인 AWS를 배워요",
          imgClass: "h-auto w-14 brightness-0 dark:invert",
        },
        {
          src: "/person.png",
          alt: "네트워킹 아이콘",
          title: "네트워킹",
          description: "선배들과 늘 행복한 시간을 보내요~ (진짜 행복함)",
          imgClass: "h-12 w-12 object-contain brightness-0 dark:invert",
        },
        {
          src: "/laptop.png",
          alt: "컴퓨터 시스템 아이콘",
          title: "컴퓨터 시스템",
          description: "컴퓨터의 동작 방식과 클라우드 서비스 구축에 필요한 개념을 배워요",
          imgClass: "h-12 w-12 object-contain brightness-0 dark:invert",
        },
      ].map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-muted p-3">
              <img src={item.src} alt={item.alt} className={item.imgClass} />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <h3 className="text-xl font-bold">{item.title}</h3>
          </CardContent>
          <CardFooter className="flex justify-center text-center text-sm text-muted-foreground">
            {item.description}
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Cloud")).toBeVisible();
    await expect(canvas.getByText("네트워킹")).toBeVisible();
    await expect(canvas.getByText("컴퓨터 시스템")).toBeVisible();
    await expect(canvas.getAllByRole("img")).toHaveLength(3);
  },
};

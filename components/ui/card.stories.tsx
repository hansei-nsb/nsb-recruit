import type { Meta, StoryObj } from "@storybook/react-vite";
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
    <Card className="w-[400px]">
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
};

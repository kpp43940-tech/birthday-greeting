import { createFileRoute } from "@tanstack/react-router";
import { DayPage } from "@/components/birthday/DayPage";
import { pageHead } from "@/lib/book";

export const Route = createFileRoute("/morning")({
  head: () => pageHead("生日的早晨", "长寿面、鲜花和第一声生日快乐——生日这一天的早晨。"),
  component: () => <DayPage part="morning" path="/morning" />,
});

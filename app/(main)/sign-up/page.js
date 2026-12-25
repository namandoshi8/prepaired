import { renderMain } from "@/components/concepts/screen";

export const metadata = { title: "Sign up | prepAIred" };

export default function Page() {
  return renderMain("Auth", { mode: "sign-up" });
}

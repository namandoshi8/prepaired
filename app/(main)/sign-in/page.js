import { renderMain } from "@/components/concepts/screen";

export const metadata = { title: "Sign in | prepAIred" };

export default function Page() {
  return renderMain("Auth", { mode: "sign-in" });
}

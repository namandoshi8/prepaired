import { renderScreen } from "@/components/concepts/screen";

export default function Page({ params }) {
  return renderScreen(params, "Auth", { mode: "sign-up" });
}

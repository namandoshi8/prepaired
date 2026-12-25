import { notFound } from "next/navigation";
import { CONCEPTS, MAIN_CONCEPT } from "./registry";

// Server helper: render one screen of a concept from the [concept] route param.
export async function renderScreen(params, screen, props = {}) {
  const { concept } = await params;
  const Screen = CONCEPTS[concept]?.[screen];
  if (!Screen) notFound();
  return <Screen base={`/concepts/${concept}`} {...props} />;
}

// Render a screen of the main theme at the site root (base "").
export function renderMain(screen, props = {}) {
  const Screen = CONCEPTS[MAIN_CONCEPT][screen];
  return <Screen base="" {...props} />;
}

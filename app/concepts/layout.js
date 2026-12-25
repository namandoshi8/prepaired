import ConceptSwitcher from "./ConceptSwitcher";

export const metadata = {
  title: "Design concepts | prepAIred",
  robots: { index: false },
};

export default function ConceptsLayout({ children }) {
  return (
    <>
      {children}
      <ConceptSwitcher />
    </>
  );
}

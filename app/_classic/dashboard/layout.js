export const metadata = {
  title: "Dashboard | prepAIred",
  description: "AI assisted Mock Interview",
};

function DashboardLayout({ children }) {
  return <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-24 sm:px-6 sm:pt-28">{children}</div>;
}

export default DashboardLayout;

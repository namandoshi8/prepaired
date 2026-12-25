import InterviewList from "@/components/InterviewList";
import AddNewInterview from "./AddNewInterview";

function DashboardPage() {
  return (
    <div>
      <header className="animate-fade-up">
        <span className="eyebrow">Dashboard</span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Your <span className="text-gradient">interview lab</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Create a new AI mock interview or revisit a past one.</p>
      </header>
      <div className="mt-8 grid animate-fade-up grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ animationDelay: "100ms" }}>
        <AddNewInterview />
      </div>
      <InterviewList />
    </div>
  );
}

export default DashboardPage;

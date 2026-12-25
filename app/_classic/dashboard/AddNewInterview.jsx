"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createInterview } from "@/app/actions/interviews";

function AddNewInterview() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { mockId } = await createInterview({ jobPosition, jobDescription, jobExperience });
      setIsOpen(false);
      router.push(`/dashboard/interview/${mockId}`);
    } catch (err) {
      console.error(err);
      toast("Could not generate the interview. Please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="glow-card group flex min-h-[180px] flex-col items-center justify-center gap-4 p-8 text-center"
      >
        <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-2 text-primary-foreground shadow-[0_0_30px_-6px_hsl(var(--brand)/0.8)] transition-transform duration-300 group-hover:rotate-90 group-hover:scale-110">
          <Plus className="size-7" />
        </span>
        <span>
          <span className="block font-display text-lg font-semibold">New interview</span>
          <span className="mt-1 block text-sm text-muted-foreground">Generate 5 questions with AI</span>
        </span>
      </button>

      <Dialog open={isOpen} onOpenChange={(open) => !loading && setIsOpen(open)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-2xl">
              <Sparkles className="size-5 text-brand" /> Tell us about the role
            </DialogTitle>
            <DialogDescription>
              Add the job position, description and your years of experience.
            </DialogDescription>
          </DialogHeader>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Job role / position
              <Input
                placeholder="Full Stack Developer"
                required
                maxLength={200}
                value={jobPosition}
                onChange={(e) => setJobPosition(e.target.value)}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Job description / tech stack
              <Textarea
                placeholder="React, Node.js, MongoDB, REST APIs..."
                required
                maxLength={2000}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Years of experience
              <Input
                placeholder="2"
                type="number"
                min={0}
                max={50}
                required
                value={jobExperience}
                onChange={(e) => setJobExperience(e.target.value)}
              />
            </label>
            <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="ghost" disabled={loading} onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Generating questions...
                  </>
                ) : (
                  <>
                    <Sparkles /> Generate interview
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AddNewInterview;

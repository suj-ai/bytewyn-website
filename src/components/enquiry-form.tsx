"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Lottie } from "@/components/brand/lottie";
import { type ActionState, LoadingButton } from "@/components/loaders/loading-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { interests, segments } from "@/content/enquiry";
import { levels } from "@/content/programme";
import { fieldBase } from "@/lib/ui-classes";
import { cn } from "@/lib/utils";

type Status = { state: ActionState; message?: string };

const control = "mt-2 h-12 px-4 text-[15px] md:text-[15px]";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const form = useRef<HTMLFormElement>(null);

  // The programme builder links here with ?levels=1,2. Read in the browser, so the page stays static.
  useEffect(() => {
    const picked = (new URLSearchParams(window.location.search).get("levels") ?? "")
      .split(",")
      .map(Number)
      .filter((level) => level >= 1 && level <= levels.length);
    const fields = form.current?.elements;
    if (!fields || picked.length === 0) return;
    // The first interest is the whole programme, then one per level in order.
    if (picked.length === 1) (fields.namedItem("interest") as HTMLSelectElement).value = interests[picked[0]];
    const message = fields.namedItem("message") as HTMLTextAreaElement;
    if (picked.length === 2 && !message.value) message.value = `Interested in levels ${picked.join(" and ")}.`;
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "loading") return;
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setStatus({ state: "loading" });
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setStatus({ state: "success", message: data.reference });
    } catch (error) {
      const message = error instanceof Error && error.message;
      setStatus({
        state: "error",
        message: message || "We could not send your enquiry. Check your connection and try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div
        role="status"
        // The page gets shorter when the form goes, which can leave this above the screen.
        ref={(node) => node?.scrollIntoView({ block: "nearest" })}
        className="rounded-2xl border bg-card p-8"
      >
        <Lottie name="action-success" loop={false} className="size-20" />
        <h2 className="mt-5 text-2xl sm:text-2xl lg:text-2xl">We have your enquiry</h2>
        <p className="mt-2 text-muted-foreground">
          Your reference is <strong className="font-mono text-foreground">{status.message}</strong>. We will
          reply by email.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={submit}
      className="grid gap-5 rounded-2xl border bg-card p-6 text-sm font-medium sm:grid-cols-2 sm:p-8"
    >
      <label>
        Full name
        <Input className={control} name="name" autoComplete="name" required minLength={2} maxLength={120} />
      </label>
      <label>
        Work email
        <Input
          className={control}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          placeholder="name@college.edu.in"
        />
      </label>
      <label>
        Phone (optional)
        <Input className={control} name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+91" />
      </label>
      <label>
        Organisation (optional)
        <Input className={control} name="organisation" autoComplete="organization" maxLength={200} />
      </label>
      <label>
        You are
        <Select name="segment" options={segments} />
      </label>
      <label>
        Interested in
        <Select name="interest" options={interests} />
      </label>
      <label className="sm:col-span-2">
        Message (optional)
        <Textarea
          className="mt-2 min-h-32 px-4 py-3 text-[15px] md:text-[15px]"
          name="message"
          maxLength={3000}
          placeholder="Number of students, departments, preferred start"
        />
      </label>
      {status.state === "error" && (
        <p role="alert" className="text-destructive sm:col-span-2">
          {status.message}
        </p>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] font-normal text-muted-foreground">We only use these details to reply to you.</p>
        <LoadingButton
          type="submit"
          size="lg"
          state={status.state}
          loadingLabel="Sending…"
          errorLabel="Try again"
          className="shadow-[4px_4px_0_var(--brand-sky)]"
        >
          Send enquiry
          <ArrowRight aria-hidden="true" />
        </LoadingButton>
      </div>
    </form>
  );
}

/** A native select with the design system's field styling: it posts with the form and suits phones. */
function Select({ name, options }: { name: string; options: string[] }) {
  return (
    <span className="relative block">
      <select name={name} className={cn(fieldBase, control, "appearance-none pr-10")}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 size-4 text-muted-foreground"
      />
    </span>
  );
}

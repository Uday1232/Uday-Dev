"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Send, Loader2, CheckCircle2, AlertCircle, Info } from "lucide-react";

const formSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name cannot exceed 100 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(150, "Subject cannot exceed 150 characters"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message cannot exceed 2000 characters"),
  honeypot: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = React.useState<{
    type: "success" | "preview" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        if (result.previewMode) {
          setSubmitStatus({
            type: "preview",
            message: result.message,
          });
        } else {
          setSubmitStatus({
            type: "success",
            message: result.message || "Your message has been sent successfully!",
          });
        }
        reset();
      } else {
        setSubmitStatus({
          type: "error",
          message: result.message || "Failed to send message. Please try again or email directly.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error occurred. Please check your connection or email directly at udaybadhe2004@gmail.com.",
      });
    }
  };

  return (
    <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm">
      <h3 className="text-lg font-bold text-foreground mb-1">Send a Message</h3>
      <p className="text-xs text-muted-foreground mb-6">
        Fill in the details below. All fields are validated server-side.
      </p>

      {/* Submission Feedback Alert */}
      {submitStatus && (
        <div
          className={`mb-6 p-4 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${
            submitStatus.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : submitStatus.type === "preview"
              ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
              : "bg-destructive/10 border-destructive/30 text-destructive"
          }`}
          role="alert"
        >
          {submitStatus.type === "success" && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
          {submitStatus.type === "preview" && <Info className="w-4 h-4 shrink-0 mt-0.5" />}
          {submitStatus.type === "error" && <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
          <div className="space-y-1">
            <p className="font-semibold">
              {submitStatus.type === "success"
                ? "Message Sent!"
                : submitStatus.type === "preview"
                ? "Received in Preview Mode"
                : "Unable to Send Message"}
            </p>
            <p>{submitStatus.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Anti-spam Honeypot Field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hp_field">Do not fill this field</label>
          <input
            id="hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("honeypot")}
          />
        </div>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-mono font-medium text-foreground">
              Your Name <span className="text-primary">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. John Doe"
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2 text-xs rounded-md bg-muted/40 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                errors.name ? "border-destructive focus:ring-destructive" : "border-border"
              }`}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-[11px] text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-mono font-medium text-foreground">
              Your Email <span className="text-primary">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="e.g. john@example.com"
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2 text-xs rounded-md bg-muted/40 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                errors.email ? "border-destructive focus:ring-destructive" : "border-border"
              }`}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-[11px] text-destructive">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-1.5">
          <label htmlFor="subject" className="text-xs font-mono font-medium text-foreground">
            Subject <span className="text-primary">*</span>
          </label>
          <input
            id="subject"
            type="text"
            placeholder="e.g. Full Stack Engineering Opportunity / Project Inquiry"
            disabled={isSubmitting}
            className={`w-full px-3.5 py-2 text-xs rounded-md bg-muted/40 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
              errors.subject ? "border-destructive focus:ring-destructive" : "border-border"
            }`}
            {...register("subject")}
          />
          {errors.subject && (
            <p className="text-[11px] text-destructive">{errors.subject.message}</p>
          )}
        </div>

        {/* Message Body */}
        <div className="space-y-1.5">
          <label htmlFor="message" className="text-xs font-mono font-medium text-foreground">
            Message <span className="text-primary">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Type your message here..."
            disabled={isSubmitting}
            className={`w-full px-3.5 py-2 text-xs rounded-md bg-muted/40 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-y transition-colors ${
              errors.message ? "border-destructive focus:ring-destructive" : "border-border"
            }`}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-[11px] text-destructive">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="md"
          disabled={isSubmitting}
          className="w-full justify-center font-mono text-xs shadow-md"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Validating &amp; Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </div>
  );
}

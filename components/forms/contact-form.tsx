"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { postForm } from "@/lib/api";
import { EMAIL_PATTERN, NAME_PATTERN, TextArea, TextField } from "./fields";
import { FormError, FormSuccess } from "./form-status";

type Values = { name: string; email: string; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async (values: Values) => {
    try {
      await postForm("contact-request", values);
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <FormSuccess
        title="Message sent"
        text="Thank you. We read every message and will get back to you as soon as possible."
        action="Send another message"
        onReset={() => setStatus("idle")}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <TextField
        label="Your name"
        autoComplete="name"
        error={errors.name?.message}
        registration={register("name", {
          required: "Enter your name",
          pattern: NAME_PATTERN,
          minLength: { value: 2, message: "Use at least 2 letters" },
        })}
      />
      <TextField
        label="Your email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        registration={register("email", { required: "Enter your email", pattern: EMAIL_PATTERN })}
      />
      <TextArea
        label="Your message"
        error={errors.message?.message}
        registration={register("message", { required: "Write a short message" })}
      />
      {status === "failed" && (
        <FormError subject={`Message from ${getValues("name")}`} body={getValues("message")} />
      )}
      <button type="submit" disabled={isSubmitting} className="btn btn-primary">
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

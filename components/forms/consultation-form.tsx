"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { postForm } from "@/lib/api";
import { EMAIL_PATTERN, NAME_PATTERN, SelectField, TextArea, TextField, validatePhone } from "./fields";
import { FormError, FormSuccess } from "./form-status";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  region: string;
  hearFrom: string;
  industry: string;
  company: string;
  details: string;
  budget: string;
};

const regions = ["North America", "South America", "Europe", "Asia", "Africa", "Australia"];
const sources = ["Google", "LinkedIn", "Referral", "Social Media", "Others"];
const budgets = ["$1000 - $5000", "$5000 - $10000", "More than $10000"];

export function ConsultationForm() {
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
      await postForm("quote-request", { ...values, phone: values.phone.replace(/\D/g, "") });
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <FormSuccess
        title="Request received"
        text="Your consultation request has been saved. We will contact you to agree on a time."
        action="Send another request"
        onReset={() => setStatus("idle")}
      />
    );
  }

  const values = getValues();

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          label="First name"
          autoComplete="given-name"
          error={errors.firstName?.message}
          registration={register("firstName", {
            required: "Enter your first name",
            pattern: NAME_PATTERN,
            minLength: { value: 2, message: "Use at least 2 letters" },
          })}
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          error={errors.lastName?.message}
          registration={register("lastName", {
            required: "Enter your last name",
            pattern: NAME_PATTERN,
            minLength: { value: 2, message: "Use at least 2 letters" },
          })}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          registration={register("email", { required: "Enter your email", pattern: EMAIL_PATTERN })}
        />
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="+1 555 000 0000"
          error={errors.phone?.message}
          registration={register("phone", { required: "Enter your phone number", validate: validatePhone })}
        />
        <SelectField
          label="Region"
          options={regions}
          error={errors.region?.message}
          registration={register("region", { required: "Choose your region" })}
        />
        <SelectField
          label="How did you hear about us?"
          options={sources}
          error={errors.hearFrom?.message}
          registration={register("hearFrom", { required: "Choose one option" })}
        />
        <TextField
          label="Industry"
          placeholder="IT, healthcare, solar"
          error={errors.industry?.message}
          registration={register("industry", { required: "Enter your industry" })}
        />
        <TextField label="Company" optional autoComplete="organization" registration={register("company")} />
      </div>
      <TextArea
        label="Project details"
        placeholder="What would you like to build, and who is it for?"
        error={errors.details?.message}
        registration={register("details", {
          required: "Tell us about your project",
          minLength: { value: 10, message: "Add a little more detail (at least 10 characters)" },
        })}
      />
      <SelectField
        label="Estimated budget"
        options={budgets}
        error={errors.budget?.message}
        registration={register("budget", { required: "Choose a budget range" })}
      />
      {status === "failed" && (
        <FormError
          subject={`Consultation request from ${values.firstName} ${values.lastName}`}
          body={[
            `Phone: ${values.phone}`,
            `Region: ${values.region}`,
            `Industry: ${values.industry}`,
            `Company: ${values.company || "-"}`,
            `Budget: ${values.budget}`,
            "",
            values.details,
          ].join("\n")}
        />
      )}
      <button type="submit" disabled={isSubmitting} className="btn btn-primary">
        {isSubmitting ? "Sending…" : "Request consultation"}
      </button>
    </form>
  );
}

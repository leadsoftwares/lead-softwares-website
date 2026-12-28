"use client";

import { Plus, Trash2, UploadCloud, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { easeLead, Reveal } from "@/components/motion/reveal";
import { fileToBase64, postForm } from "@/lib/api";
import {
  EMAIL_PATTERN,
  FieldFrame,
  NAME_PATTERN,
  SelectField,
  TextArea,
  TextField,
  validatePhone,
} from "./fields";
import { FormError, FormSuccess } from "./form-status";

type Values = {
  profilePic: File | null;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    dob: string;
    phone: string;
    address: string;
    gender: string;
  };
  education: { degree: string; institution: string; graduationDate: string }[];
  experience: {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  skills: string[];
  coverLetter: string;
  cvFile: File | null;
};

const MAX_SIZE = 5 * 1024 * 1024;
const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
];
const PHOTO_TYPES = ["image/png", "image/jpeg"];
const emptyEducation = { degree: "", institution: "", graduationDate: "" };
const emptyExperience = {
  company: "",
  position: "",
  startDate: "",
  endDate: "",
  description: "",
};
const notInFuture = (value: string) =>
  new Date(value) <= new Date() || "This date cannot be in the future";

function Section({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <fieldset className="grid gap-8 border-t border-line py-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20 lg:py-16">
        <legend className="sr-only">{title}</legend>
        <div>
          <h2 className="text-3xl">{title}</h2>
          {text && <p className="mt-3 max-w-[32ch] text-slate">{text}</p>}
        </div>
        <div>{children}</div>
      </fieldset>
    </Reveal>
  );
}

function FileDrop({
  label,
  hint,
  accept,
  file,
  error,
  optional,
  onChange,
}: {
  label: string;
  hint: string;
  accept: string;
  file: File | null;
  error?: string;
  optional?: boolean;
  onChange: (file: File | null) => void;
}) {
  const id = useId();
  const [over, setOver] = useState(false);

  return (
    <FieldFrame id={id} label={label} error={error} optional={optional}>
      <label
        htmlFor={id}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          onChange(event.dataTransfer.files[0] ?? null);
        }}
        className={`flex min-h-36 flex-col items-center justify-center gap-2 rounded-[14px] border-2 border-dashed px-6 py-8 text-center transition-colors duration-300 focus-within:border-blue ${
          error
            ? "border-alert"
            : over
              ? "border-blue bg-blue/5"
              : "border-lilac bg-mist hover:border-blue"
        }`}
      >
        <input
          id={id}
          type="file"
          accept={accept}
          className="sr-only"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        />
        {file ? (
          <>
            <span className="font-semibold break-all">{file.name}</span>
            <span className="text-sm text-slate">
              {(file.size / 1024 / 1024).toFixed(2)} MB. Choose another to
              replace it.
            </span>
          </>
        ) : (
          <>
            <UploadCloud aria-hidden className="text-blue" />
            <span className="font-medium">Drop a file here, or browse</span>
            <span className="text-sm text-slate">{hint}</span>
          </>
        )}
      </label>
    </FieldFrame>
  );
}

function RemoveButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 font-medium text-alert hover:underline"
    >
      <Trash2 size={17} aria-hidden /> {label}
    </button>
  );
}

const entry = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto" },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.5, ease: easeLead },
};

export function CareerForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [skill, setSkill] = useState("");
  const skillId = useId();
  const {
    register,
    handleSubmit,
    control,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    defaultValues: {
      profilePic: null,
      personalInfo: {
        firstName: "",
        lastName: "",
        email: "",
        dob: "",
        phone: "",
        address: "",
        gender: "",
      },
      education: [emptyEducation],
      experience: [emptyExperience],
      skills: [],
      coverLetter: "",
      cvFile: null,
    },
  });
  const education = useFieldArray({ control, name: "education" });
  const experience = useFieldArray({ control, name: "experience" });

  const onSubmit = async (values: Values) => {
    try {
      await postForm("job", {
        personalInfo: {
          ...values.personalInfo,
          phone: values.personalInfo.phone.replace(/\D/g, ""),
        },
        education: values.education,
        experience: values.experience,
        skills: values.skills,
        profilePic: values.profilePic
          ? await fileToBase64(values.profilePic)
          : "",
        cvFile: values.cvFile ? await fileToBase64(values.cvFile) : "",
        coverLetter: values.coverLetter,
      });
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <FormSuccess
        title="Application sent"
        text="Your job application has been submitted. We will contact you if there is a match."
        action="Send another application"
        onReset={() => setStatus("idle")}
      />
    );
  }

  const personal = errors.personalInfo;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Section title="About you" text="How we can reach you.">
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="First name"
            autoComplete="given-name"
            error={personal?.firstName?.message}
            registration={register("personalInfo.firstName", {
              required: "Enter your first name",
              pattern: NAME_PATTERN,
            })}
          />
          <TextField
            label="Last name"
            autoComplete="family-name"
            error={personal?.lastName?.message}
            registration={register("personalInfo.lastName", {
              required: "Enter your last name",
              pattern: NAME_PATTERN,
            })}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            error={personal?.email?.message}
            registration={register("personalInfo.email", {
              required: "Enter your email",
              pattern: EMAIL_PATTERN,
            })}
          />
          <TextField
            label="Phone"
            type="tel"
            autoComplete="tel"
            placeholder="+92 300 0000000"
            error={personal?.phone?.message}
            registration={register("personalInfo.phone", {
              required: "Enter your phone number",
              validate: validatePhone,
            })}
          />
          <TextField
            label="Date of birth"
            type="date"
            autoComplete="bday"
            error={personal?.dob?.message}
            registration={register("personalInfo.dob", {
              required: "Enter your date of birth",
              validate: notInFuture,
            })}
          />
          <SelectField
            label="Gender"
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
              { value: "other", label: "Other" },
            ]}
            error={personal?.gender?.message}
            registration={register("personalInfo.gender", {
              required: "Choose one option",
            })}
          />
          <div className="sm:col-span-2">
            <TextField
              label="Address"
              autoComplete="street-address"
              placeholder="Street address, city"
              error={personal?.address?.message}
              registration={register("personalInfo.address", {
                required: "Enter your address",
              })}
            />
          </div>
          <div className="sm:col-span-2">
            <Controller
              control={control}
              name="profilePic"
              rules={{
                validate: (file) => {
                  if (!file) return true;
                  if (!PHOTO_TYPES.includes(file.type))
                    return "Use a PNG or JPG picture";
                  return (
                    file.size <= MAX_SIZE || "Use a picture smaller than 5 MB"
                  );
                },
              }}
              render={({ field, fieldState }) => (
                <FileDrop
                  label="Profile picture"
                  optional
                  hint="PNG or JPG, up to 5 MB"
                  accept=".png,.jpg,.jpeg"
                  file={field.value}
                  error={fieldState.error?.message}
                  onChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      </Section>

      <Section title="Education">
        <AnimatePresence initial={false}>
          {education.fields.map((item, i) => (
            <motion.div key={item.id} {...entry} className="overflow-hidden">
              <div className="mb-8 grid gap-6 px-1 pt-1 sm:grid-cols-3">
                <TextField
                  label="Degree"
                  error={errors.education?.[i]?.degree?.message}
                  registration={register(`education.${i}.degree`, {
                    required: "Enter your degree",
                  })}
                />
                <TextField
                  label="Institution"
                  error={errors.education?.[i]?.institution?.message}
                  registration={register(`education.${i}.institution`, {
                    required: "Enter the institution",
                  })}
                />
                <TextField
                  label="Graduation date"
                  type="date"
                  error={errors.education?.[i]?.graduationDate?.message}
                  registration={register(`education.${i}.graduationDate`, {
                    required: "Enter the date",
                    validate: notInFuture,
                  })}
                />
                {i > 0 && (
                  <RemoveButton
                    label="Remove this education"
                    onClick={() => education.remove(i)}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => education.append(emptyEducation)}
          className="btn btn-outline"
        >
          Add education
        </button>
      </Section>

      <Section title="Experience">
        <AnimatePresence initial={false}>
          {experience.fields.map((item, i) => (
            <motion.div key={item.id} {...entry} className="overflow-hidden">
              <div className="mb-8 grid gap-6 px-1 pt-1 sm:grid-cols-2">
                <TextField
                  label="Company"
                  error={errors.experience?.[i]?.company?.message}
                  registration={register(`experience.${i}.company`, {
                    required: "Enter the company",
                  })}
                />
                <TextField
                  label="Position"
                  error={errors.experience?.[i]?.position?.message}
                  registration={register(`experience.${i}.position`, {
                    required: "Enter your position",
                  })}
                />
                <TextField
                  label="Start date"
                  type="date"
                  error={errors.experience?.[i]?.startDate?.message}
                  registration={register(`experience.${i}.startDate`, {
                    required: "Enter the start date",
                    validate: notInFuture,
                  })}
                />
                <TextField
                  label="End date"
                  type="date"
                  error={errors.experience?.[i]?.endDate?.message}
                  registration={register(`experience.${i}.endDate`, {
                    required: "Enter the end date",
                    validate: (value, form) =>
                      !form.experience[i]?.startDate ||
                      new Date(value) >=
                        new Date(form.experience[i].startDate) ||
                      "The end date is before the start date",
                  })}
                />
                <div className="sm:col-span-2">
                  <TextArea
                    label="What did you work on?"
                    rows={3}
                    error={errors.experience?.[i]?.description?.message}
                    registration={register(`experience.${i}.description`, {
                      required: "Describe your work",
                      maxLength: {
                        value: 200,
                        message: "Keep it under 200 characters",
                      },
                    })}
                  />
                </div>
                {i > 0 && (
                  <RemoveButton
                    label="Remove this experience"
                    onClick={() => experience.remove(i)}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => experience.append(emptyExperience)}
          className="btn btn-outline"
        >
          Add experience
        </button>
      </Section>

      <Section title="Skills" text="Add them one at a time.">
        <Controller
          control={control}
          name="skills"
          rules={{
            validate: (skills) => skills.length > 0 || "Add at least one skill",
          }}
          render={({ field, fieldState }) => {
            const add = () => {
              const next = skill.trim();
              if (next && !field.value.includes(next))
                field.onChange([...field.value, next]);
              setSkill("");
            };
            return (
              <FieldFrame
                id={skillId}
                label="Your skills"
                error={fieldState.error?.message}
              >
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <input
                    id={skillId}
                    type="text"
                    value={skill}
                    className="field"
                    placeholder="React, Figma, testing"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error ? `${skillId}-error` : undefined
                    }
                    onChange={(event) => setSkill(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        add();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={add}
                    className="btn btn-primary"
                  >
                    <Plus size={17} aria-hidden /> Add
                  </button>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <AnimatePresence>
                    {field.value.map((item) => (
                      <motion.li
                        key={item}
                        layout
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        className="flex items-center gap-1 rounded-full bg-lilac py-1.5 pr-1.5 pl-4 font-medium"
                      >
                        {item}
                        <button
                          type="button"
                          aria-label={`Remove ${item}`}
                          onClick={() =>
                            field.onChange(
                              field.value.filter((value) => value !== item),
                            )
                          }
                          className="grid size-7 place-items-center rounded-full hover:bg-white"
                        >
                          <X size={15} aria-hidden />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </FieldFrame>
            );
          }}
        />
      </Section>

      <Section title="Your application">
        <div className="space-y-6">
          <TextArea
            label="Cover letter"
            rows={7}
            error={errors.coverLetter?.message}
            registration={register("coverLetter", {
              required: "Write a short cover letter",
            })}
          />
          <Controller
            control={control}
            name="cvFile"
            rules={{
              validate: (file) => {
                if (!file) return "Attach your CV";
                if (!CV_TYPES.includes(file.type))
                  return "Use a PDF, DOC, DOCX, or PNG file";
                return file.size <= MAX_SIZE || "Use a file smaller than 5 MB";
              },
            }}
            render={({ field, fieldState }) => (
              <FileDrop
                label="CV"
                hint="PDF, DOC, DOCX, or PNG, up to 5 MB"
                accept=".pdf,.doc,.docx,.png"
                file={field.value}
                error={fieldState.error?.message}
                onChange={field.onChange}
              />
            )}
          />
          {status === "failed" && (
            <FormError
              subject={`Job application from ${getValues("personalInfo.firstName")} ${getValues("personalInfo.lastName")}`}
              body={`${getValues("coverLetter")}\n\nPhone: ${getValues("personalInfo.phone")}\n\nPlease attach your CV to this email.`}
            />
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? "Sending…" : "Send application"}
          </button>
        </div>
      </Section>
    </form>
  );
}

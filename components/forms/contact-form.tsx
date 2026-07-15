"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

const initialState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initialState);

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setValues(initialState);
      }}
      aria-label="Contact form"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={values.name}
          onChange={(value) => setValues((prev) => ({ ...prev, name: value }))}
          required
        />
        <Field
          id="email"
          type="email"
          label="Email"
          value={values.email}
          onChange={(value) => setValues((prev) => ({ ...prev, email: value }))}
          required
        />
        <Field
          id="company"
          label="Company"
          value={values.company}
          onChange={(value) => setValues((prev) => ({ ...prev, company: value }))}
        />
        <Field
          id="phone"
          label="Phone"
          value={values.phone}
          onChange={(value) => setValues((prev) => ({ ...prev, phone: value }))}
        />
      </div>
      <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor="message">
        Message
        <textarea
          id="message"
          value={values.message}
          onChange={(event) => setValues((prev) => ({ ...prev, message: event.target.value }))}
          rows={5}
          required
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/30"
        />
      </label>
      <Button type="submit" size="lg">
        Send Message
      </Button>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
};

function Field({ id, label, value, onChange, type = "text", required = false }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700" htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/30"
      />
    </label>
  );
}

import { useEffect, useRef, useState } from "react";
import type { FormData, FormStatus } from "@/types";
import { sendContactForm } from "@/lib/api";

export function useForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setFormStatus("idle");
      resetTimerRef.current = null;
    }, 5000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formStatus === "sending") return;

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };
    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setFormStatus("error");
      scheduleReset();
      return;
    }

    setFormStatus("sending");
    try {
      await sendContactForm(trimmed);
      setFormStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setFormStatus("error");
    }
    scheduleReset();
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const prefillInquiry = (message: string) => {
    setFormData((prev) => ({
      ...prev,
      message: prev.message.trim() ? prev.message : message,
    }));
    window.setTimeout(() => {
      document.getElementById("contact-name")?.focus();
    }, 350);
  };

  return { formData, formStatus, handleSubmit, updateField, prefillInquiry };
}

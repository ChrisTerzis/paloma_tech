import { useEffect, useState } from "react";
import AOS from "aos";
import { supabase } from "./lib/supabaseClient.js";

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!supabase) {
      setStatus("error");
      setErrorMessage("Contact form is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) return;

    setStatus("submitting");

    const { error } = await supabase.from("customers").insert({ name, email, message });

    if (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error.message || "Something went wrong. Please try again.");
      return;
    }

    setStatus("success");
    form.reset();
  };

  return (
    <main className="relative my-10 flex min-h-[calc(100vh-5rem)] flex-col">
      <div
        className="absolute inset-0 rounded-2xl bg-[url('/images/contact-image.png')] bg-cover bg-center bg-no-repeat"
        aria-hidden={true}
      />
      <div
        className="absolute inset-0 rounded-2xl bg-gradient-to-b from-slate-900/75 via-slate-900/80 to-slate-900/90"
        aria-hidden={true}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">Contact Us</h1>
        <div className="rounded-md border border-slate-200/80 bg-white p-8 shadow-2xl shadow-slate-900/20 sm:p-10">
          {status === "success" && (
            <p className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
              Thanks — we received your message and will get back to you soon.
            </p>
          )}
          {status === "error" && errorMessage && (
            <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              {errorMessage}
            </p>
          )}
          <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={status === "submitting"}
                placeholder="Your name"
                className="w-full rounded-md border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={status === "submitting"}
                placeholder="you@company.com"
                className="w-full rounded-md border border-slate-300 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                disabled={status === "submitting"}
                placeholder="How can we help?"
                className="w-full resize-y rounded-md border border-slate-300 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
              />
            </div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-md bg-navy py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? "Sending…" : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

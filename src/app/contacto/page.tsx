"use client";

import { useState } from "react";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";
import { Building2, CheckCircle2, Clock3, ExternalLink, Loader2, Mail, MapPin } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactoPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);
    const body = {
      nombre: fd.get("nombre"),
      empresa: fd.get("empresa"),
      email: fd.get("email"),
      telefono: fd.get("telefono"),
      mensaje: fd.get("mensaje"),
    };

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Error al enviar el mensaje.");
      }

      setStatus("success");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado.");
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--fn-bg)", color: "var(--fn-text)" }}>
      <Navbar />

      <main className="px-6 pt-36 pb-24 lg:px-8">
        <section className="mx-auto max-w-[1160px]">
          <div
            className="flex flex-col gap-4 border-b pb-8 md:flex-row md:items-end md:justify-between"
            style={{ borderColor: "var(--fn-border)" }}
          >
            <div>
              <p
                className="text-[12px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--fn-text-faint)" }}
              >
                Contacto
              </p>
              <h1 className="mt-2 text-[40px] font-semibold tracking-[-0.03em] sm:text-[52px] md:text-[60px]">
                Hablemos
              </h1>
            </div>

          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-10">
            <article
              className="rounded-2xl p-6 md:p-8 lg:col-span-3"
              style={{
                background: "var(--fn-surface)",
                border: "1px solid var(--fn-border-strong)",
                boxShadow: "var(--fn-shadow-modal)",
              }}
            >
              <h2 className="text-[24px] font-semibold">Formulario de contacto</h2>

              {status === "success" ? (
                <div className="mt-8 flex flex-col items-center gap-4 py-12 text-center">
                  <CheckCircle2 className="h-12 w-12" style={{ color: "var(--fn-gold)" }} />
                  <p className="text-[20px] font-semibold">Mensaje enviado</p>
                  <p className="max-w-xs text-[15px]" style={{ color: "var(--fn-text-muted)" }}>
                    Hemos recibido tu consulta. Te responderemos en menos de 24 horas.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nombre"
                        className="text-[12px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--fn-text-faint)" }}
                      >
                        Nombre
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        required
                        disabled={status === "loading"}
                        className="mt-1 h-11 w-full rounded-lg px-3 text-[14px] outline-none transition focus:ring-1"
                        style={{
                          border: "1px solid var(--fn-border)",
                          background: "var(--fn-bg)",
                          color: "var(--fn-text)",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="empresa"
                        className="text-[12px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--fn-text-faint)" }}
                      >
                        Empresa
                      </label>
                      <input
                        id="empresa"
                        name="empresa"
                        type="text"
                        required
                        disabled={status === "loading"}
                        className="mt-1 h-11 w-full rounded-lg px-3 text-[14px] outline-none transition"
                        style={{
                          border: "1px solid var(--fn-border)",
                          background: "var(--fn-bg)",
                          color: "var(--fn-text)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="text-[12px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--fn-text-faint)" }}
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={status === "loading"}
                        className="mt-1 h-11 w-full rounded-lg px-3 text-[14px] outline-none transition"
                        style={{
                          border: "1px solid var(--fn-border)",
                          background: "var(--fn-bg)",
                          color: "var(--fn-text)",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="telefono"
                        className="text-[12px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--fn-text-faint)" }}
                      >
                        Teléfono (opcional)
                      </label>
                      <input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        disabled={status === "loading"}
                        className="mt-1 h-11 w-full rounded-lg px-3 text-[14px] outline-none transition"
                        style={{
                          border: "1px solid var(--fn-border)",
                          background: "var(--fn-bg)",
                          color: "var(--fn-text)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="mensaje"
                      className="text-[12px] font-semibold uppercase tracking-wider"
                      style={{ color: "var(--fn-text-faint)" }}
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      required
                      rows={6}
                      disabled={status === "loading"}
                      className="mt-1 w-full rounded-lg px-3 py-2 text-[14px] outline-none transition"
                      style={{
                        border: "1px solid var(--fn-border)",
                        background: "var(--fn-bg)",
                        color: "var(--fn-text)",
                      }}
                    />
                  </div>

                  {status === "error" && (
                    <p className="rounded-lg px-4 py-3 text-[13px]" style={{ background: "#3a1a1a", color: "#ff8080" }}>
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="fn-btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </span>
                    ) : (
                      "Enviar mensaje"
                    )}
                  </button>
                </form>
              )}
            </article>

            <div className="space-y-6 lg:col-span-2">
              <article
                className="rounded-2xl p-6 md:p-8"
                style={{
                  background: "var(--fn-surface)",
                  border: "1px solid var(--fn-border)",
                }}
              >
                <h2 className="text-[24px] font-semibold">Ubicación</h2>

                <div className="mt-6 space-y-5 text-[15px]" style={{ color: "var(--fn-text-muted)" }}>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--fn-gold)" }} />
                    <div>
                      <p className="font-medium" style={{ color: "var(--fn-text)" }}>
                        Sede Financenova
                      </p>
                      <p>Av. Porto da Coruña, 3</p>
                      <p>15003 La Coruña, A Coruña</p>
                      <p>España</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--fn-gold)" }} />
                    <div>
                      <p className="font-medium" style={{ color: "var(--fn-text)" }}>
                        Canal de contacto
                      </p>
                      <a
                        href="mailto:info@financenova.ai"
                        className="inline-flex items-center gap-2 underline decoration-transparent underline-offset-4 transition hover:decoration-current"
                      >
                        <Mail className="h-4 w-4" />
                        info@financenova.ai
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock3 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--fn-gold)" }} />
                    <div>
                      <p className="font-medium" style={{ color: "var(--fn-text)" }}>
                        Horario de atención
                      </p>
                      <p>Lunes a Viernes, 09:00 - 18:00 (CET)</p>
                    </div>
                  </div>
                </div>
              </article>

              <a
                href="https://maps.google.com/?q=Av.%20Porto%20da%20Coru%C3%B1a%2C%203%2C%2015003%20La%20Coru%C3%B1a%2C%20A%20Coru%C3%B1a"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl p-5 transition"
                style={{
                  border: "1px solid var(--fn-border)",
                  background: "var(--fn-bg)",
                }}
              >
                <span className="text-[14px] font-medium" style={{ color: "var(--fn-text)" }}>
                  Abrir ubicación en Google Maps
                </span>
                <ExternalLink
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  style={{ color: "var(--fn-gold)" }}
                />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

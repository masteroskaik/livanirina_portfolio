"use client";

import type { FormEvent } from "react";
import { site } from "@/data/site";
import { useToast } from "./Toast";

/** Formulaire sans serveur : prépare un e-mail pré-rempli (mailto). */
export function ContactForm() {
  const toast = useToast();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      toast("Merci de remplir tous les champs");
      return;
    }
    const subject = encodeURIComponent(`Contact portfolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast("Votre messagerie va s’ouvrir avec le message pré-rempli");
  };

  return (
    <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="cf-name">Nom</label>
        <input id="cf-name" name="name" type="text" placeholder="Votre nom" autoComplete="name" required />
      </div>
      <div className="form-row">
        <label htmlFor="cf-email">E-mail</label>
        <input id="cf-email" name="email" type="email" placeholder="vous@exemple.com" autoComplete="email" required />
      </div>
      <div className="form-row">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} placeholder="Décrivez votre projet…" required />
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        <span className="cli-prompt">$</span>
        <span>envoyer le message</span>
      </button>
      <p className="form-note">
        Ouvre votre messagerie avec le message pré-rempli, à destination de {site.email}.
      </p>
    </form>
  );
}

"use client";
import { useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { email, fullName } from "@/content/site";
import ShinyButton from "@/components/ui/ShinyButton";
import { TacticalButton } from "@/components/ui/Buttons";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  async function compose(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get("message").trim()) {
      setStatus("Enter a message first.");
      return;
    }
    const subject = fullName + " enquiry from " + form.get("name").trim();
    const body =
      form.get("message").trim() + "\n\n" + form.get("name").trim() + "\n" + form.get("email");
    if (event.nativeEvent.submitter?.value === "copy") {
      try {
        await navigator.clipboard.writeText("To: " + email + "\n" + subject + "\n\n" + body);
        setStatus("Draft copied. Paste it into your email app.");
      } catch {
        setStatus("Clipboard unavailable. Copy your message into an email to " + email + ".");
      }
      return;
    }
    setStatus("Send the draft in your email app. If it didn’t open, use Copy draft.");
    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <form className="compose" onSubmit={compose} onChange={() => setStatus("")}>
      <label>
        Your name
        <input name="name" required autoComplete="name" maxLength={80} pattern=".*\S.*" />
      </label>
      <label>
        Email address
        <input name="email" type="email" required autoComplete="email" maxLength={150} />
      </label>
      <label>
        Message
        <textarea name="message" required rows={5} maxLength={1200} />
      </label>
      <p role="status">{status || "Review and send your message in your email app."}</p>
      <div className="actions">
        <ShinyButton
          type="submit"
          label="Open email app"
          icon={<ArrowUpRight />}
          cornerRadius={14}
          fillColor="#08080a"
          accentColor="#ff5f00"
          accentSoftColor="#ffa266"
        />
        <TacticalButton type="submit" value="copy">
          <Copy /> Copy draft
        </TacticalButton>
      </div>
    </form>
  );
}

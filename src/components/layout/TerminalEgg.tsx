"use client";

import { useEffect, useRef, useState } from "react";

const commands: Record<string, string> = {
  help: "Commands: projects, about, contact, writing, coffee, sudo hire ilyas, clear",
  projects:
    "Selected systems: Mentora, QR Menu, ResuMeUp, SkillForge, Sentora, RemoteMetrics, VaultGate.",
  about:
    "Product-minded full-stack developer working across product, code, AI, automation, and infrastructure.",
  contact: "Email: ilyasdal@proton.me",
  writing:
    "Notes on products, systems, automation, infrastructure, and the work behind them.",
  coffee: "Strong, unhurried, and usually beside a terminal.",
  "sudo hire ilyas":
    "No elevated privileges required. Start with: mailto:ilyasdal@proton.me",
};

export function TerminalEgg() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<string[]>([
    "local note ready — type help",
  ]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey && event.shiftKey && event.key === ".") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    if (!open && dialogRef.current?.open) dialogRef.current.close();
  }, [open]);

  function run(event: React.FormEvent) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") setLines([]);
    else
      setLines((current) => [
        ...current,
        `› ${input}`,
        commands[command] ?? "Unknown local command. Try help.",
      ]);
    setInput("");
  }

  return (
    <dialog
      ref={dialogRef}
      className="terminal-dialog"
      aria-label="Hidden local terminal note"
      onCancel={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      <div className="terminal-top">
        <span>ilyas.local — safe mode</span>
        <button type="button" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
      <div className="terminal-output" aria-live="polite">
        {lines.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      <form onSubmit={run}>
        <label>
          <span className="sr-only">Local command</span>
          <span aria-hidden="true">›</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
      </form>
    </dialog>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const commands: Record<string, string> = {
  help: "Komutlar: projects, about, contact, writing, coffee, sudo hire ilyas, clear",
  projects:
    "Seçili sistemler: Mentora, QR Menü, ResuMeUp, SkillForge, Sentora, RemoteMetrics, VaultGate.",
  about:
    "Ürün, kod, yapay zekâ, otomasyon ve altyapı boyunca çalışan ürün odaklı full-stack geliştirici.",
  contact: "Email: ilyasdal@proton.me",
  writing:
    "Ürünler, sistemler, otomasyon, altyapı ve bunların arkasındaki iş üzerine notlar.",
  coffee: "Sert, aceleye gelmemiş ve genellikle terminalin yanında.",
  "sudo hire ilyas":
    "Yükseltilmiş yetki gerekmiyor. Şuradan başla: mailto:ilyasdal@proton.me",
};

export function TerminalEgg() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<string[]>(["yerel not hazır — help yaz"]);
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
        commands[command] ?? "Bilinmeyen yerel komut. help dene.",
      ]);
    setInput("");
  }

  return (
    <dialog
      ref={dialogRef}
      className="terminal-dialog"
      aria-label="Gizli yerel terminal notu"
      onCancel={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
    >
      <div className="terminal-top">
        <span>ilyas.local — güvenli mod</span>
        <button type="button" onClick={() => setOpen(false)}>
          Kapat
        </button>
      </div>
      <div className="terminal-output" aria-live="polite">
        {lines.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      <form onSubmit={run}>
        <label>
          <span className="sr-only">Yerel komut</span>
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

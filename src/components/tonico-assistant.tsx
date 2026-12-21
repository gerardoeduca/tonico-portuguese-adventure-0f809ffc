import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";
import { Send, X } from "lucide-react";
import { Button } from "./ui/button";
import { askTonico } from "@/lib/tonico.functions";
import { tonicoGreeting } from "@/lib/tonico";
import tonico from "@/assets/tonico-pose-1.png.asset.json";
type Message = { role: "user" | "assistant"; content: string };
export function TonicoAssistant() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const end = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isManagementPanel =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/teacher") ||
    pathname.startsWith("/acudiente") ||
    pathname.startsWith("/dashboard");
  const run = useServerFn(askTonico);
  const mutation = useMutation({ mutationFn: run, onSuccess: response => {
    if (response.reply) { setMessages(current => [...current, { role: "assistant", content: response.reply }]); setText(""); }
  } });
  useEffect(() => setReady(true), []);
  useEffect(() => { if(open) end.current?.scrollIntoView({ block: "nearest" }); }, [messages, open, mutation.isPending]);
  function submit(event: FormEvent) {
    event.preventDefault(); if (!text.trim() || mutation.isPending) return;
    const next: Message[] = [...messages, { role: "user", content: text.trim() }];
    setMessages(next); mutation.mutate({ data: { messages: next.slice(-11) } });
  }
  if (!ready || dismissed || isManagementPanel) return null;
  return <div className="tonico-widget">
    {open && <section role="dialog" aria-label="Conversación con Tonico" className="tonico-chat">
      <header className="flex shrink-0 items-center gap-3 border-b px-4 py-3"><img src={tonico.url} alt="" width={80} height={160} className="h-20 w-14 shrink-0 rounded-2xl bg-secondary object-contain" /><div className="min-w-0 flex-1"><h2 className="text-lg font-extrabold text-primary">Tonico te acompaña</h2><p className="text-xs text-muted-foreground">Asistente virtual · Puede equivocarse</p></div><Button variant="ghost" size="icon" aria-label="Cerrar conversación" onClick={() => setOpen(false)}><X /></Button></header>
      <div className="tonico-messages" role="log" aria-live="polite"><p className="tonico-bubble">{tonicoGreeting}</p>{messages.map((message,index) => <p key={index} className={`tonico-bubble ${message.role === "user" ? "tonico-user" : ""}`}>{message.content}</p>)}{mutation.isPending && <p role="status" className="text-sm">Tonico está preparando tu respuesta…</p>}{(mutation.isError || mutation.data?.error) && <p role="alert" className="text-sm text-destructive">{mutation.data?.error || "No pudimos enviar la consulta. Puedes contactar a la escuela."}</p>}<div ref={end} /></div>
      <form onSubmit={submit} className="shrink-0 border-t px-4 py-3"><label htmlFor="tonico-query" className="text-xs font-bold">Tu pregunta para Tonico</label><div className="mt-2 flex gap-2"><input id="tonico-query" value={text} maxLength={1500} onChange={e => setText(e.target.value)} disabled={mutation.isPending} className="min-w-0 flex-1 rounded-xl border bg-background px-3 py-2 text-base" placeholder="¿Qué curso puedo tomar?" /><Button type="submit" size="icon" aria-label="Enviar pregunta a Tonico" disabled={!text.trim() || mutation.isPending}><Send /></Button></div><p className="mt-2 text-xs text-muted-foreground">No compartas datos privados. No confirma pagos ni cupos.</p></form>
      <nav aria-label="Contactar por WhatsApp" className="tonico-contacts"><a href="https://wa.me/573208775543" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Colombia">🇨🇴 WhatsApp</a><a href="https://wa.me/50672738276" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Costa Rica">🇨🇷 WhatsApp</a></nav>
    </section>}
    {!open && (
      <div className="flex items-center gap-1 rounded-full border bg-background/80 p-1 shadow-lg backdrop-blur">
        <Button className="h-16 rounded-full pl-1 pr-4 shadow-none" onClick={() => setOpen(true)}>
          <img src="/icon-192.png" alt="" width={60} height={60} className="size-14 rounded-full bg-secondary object-contain" />
          Hablar con Tonico
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 rounded-full text-muted-foreground hover:text-foreground"
          title="Ocultar asistente"
          aria-label="Ocultar asistente"
          onClick={() => setDismissed(true)}
        >
          <X className="size-4" />
        </Button>
      </div>
    )}
  </div>;
}

import { FormEvent, useState } from "react";
import { api, Trial } from "./api";

const steps = ["Start trial", "Connect", "Publish", "Success"] as const;

export default function TrialPage() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("dev@example.com");
  const [message, setMessage] = useState("Hello from TrialPath — first real-time message!");
  const [trial, setTrial] = useState<Trial | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  function onStart(e: FormEvent) {
    e.preventDefault();
    void run(async () => {
      const t = await api.start(email);
      setTrial(t);
      setStep(1);
    });
  }

  function onConnect() {
    if (!trial) return;
    void run(async () => {
      const t = await api.connect(trial.id);
      setTrial(t);
      setStep(2);
    });
  }

  function onPublish(e: FormEvent) {
    e.preventDefault();
    if (!trial) return;
    void run(async () => {
      const t = await api.publish(trial.id, message);
      setTrial(t);
      setStep(3);
    });
  }

  return (
    <section className="card">
      <p className="eyebrow">Product-led journey</p>
      <h1>From free trial to first real-time message</h1>
      <p className="lede">
        A short guided path: start a trial, connect to a channel, publish once, see success — with
        funnel tracking behind it.
      </p>

      <ol className="steps">
        {steps.map((label, i) => (
          <li key={label} className={i === step ? "active" : i < step ? "done" : ""}>
            {label}
          </li>
        ))}
      </ol>

      {error && <p className="error">{error}</p>}

      {step === 0 && (
        <form onSubmit={onStart} className="stack">
          <label>
            Work email
            <input value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <button disabled={busy} type="submit">
            Start free trial
          </button>
        </form>
      )}

      {step === 1 && trial && (
        <div className="stack">
          <p>
            Trial <code>{trial.id.slice(0, 8)}</code> created. Next: connect to your message
            channel.
          </p>
          <button disabled={busy} onClick={onConnect}>
            Connect channel
          </button>
        </div>
      )}

      {step === 2 && trial && (
        <form onSubmit={onPublish} className="stack">
          <p>
            Connected to <code>{trial.channel}</code>. Publish your first message.
          </p>
          <label>
            Message
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} />
          </label>
          <button disabled={busy} type="submit">
            Publish first message
          </button>
        </form>
      )}

      {step === 3 && trial && (
        <div className="stack success">
          <h2>First message sent</h2>
          <p>You finished the core trial journey. Latest payload:</p>
          <pre>{JSON.stringify(trial.messages.at(-1), null, 2)}</pre>
          <a href="/funnel">View funnel analytics →</a>
        </div>
      )}
    </section>
  );
}

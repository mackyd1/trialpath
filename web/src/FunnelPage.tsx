import { useEffect, useState } from "react";
import { api } from "./api";

type Funnel = {
  counts: Record<string, number>;
  conversion: Record<string, number>;
  recent: { step: string; trialId: string; at: string }[];
};

export default function FunnelPage() {
  const [data, setData] = useState<Funnel | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .funnel()
      .then((d) => setData(d as Funnel))
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading funnel…</p>;

  return (
    <section className="card">
      <p className="eyebrow">Trial analytics</p>
      <h1>Where users succeed or get stuck</h1>
      <div className="grid">
        {Object.entries(data.counts).map(([k, v]) => (
          <div key={k} className="stat">
            <span>{k}</span>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      <h2>Conversion</h2>
      <ul>
        {Object.entries(data.conversion).map(([k, v]) => (
          <li key={k}>
            {k}: {(v * 100).toFixed(0)}%
          </li>
        ))}
      </ul>
      <h2>Recent events</h2>
      <pre>{JSON.stringify(data.recent, null, 2)}</pre>
    </section>
  );
}

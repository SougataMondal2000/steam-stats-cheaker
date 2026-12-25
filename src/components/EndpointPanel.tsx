"use client";

import { useState, useCallback } from "react";
import type { EndpointDef } from "@/lib/endpoints";
import ResponseRenderer from "./ResponseRenderer";
import JsonViewer from "./JsonViewer";
import styles from "./EndpointPanel.module.css";

interface Props {
  endpoint: EndpointDef;
}

type Status = "idle" | "loading" | "success" | "error";

export default function EndpointPanel({ endpoint }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [response, setResponse] = useState<unknown>(null);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [showRaw, setShowRaw] = useState(false);

  const handleChange = useCallback((name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setStatus("loading");
    setResponse(null);
    setElapsed(null);
    setShowRaw(false);

    const params = new URLSearchParams();
    endpoint.params.forEach((p) => {
      const v = values[p.name]?.trim() || p.placeholder;
      params.set(p.name, v);
    });

    const url = `${endpoint.route}?${params.toString()}`;
    const t0 = performance.now();

    try {
      const res = await fetch(url);
      const data = await res.json();
      setElapsed(Math.round(performance.now() - t0));
      setStatus(res.ok ? "success" : "error");
      setResponse(data);
    } catch (err) {
      setElapsed(Math.round(performance.now() - t0));
      setStatus("error");
      setResponse({
        error: err instanceof Error ? err.message : "Network error",
      });
    }
  }, [endpoint, values]);

  const hasResponse =
    (status === "success" || status === "error") && response !== null;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h1 className={styles.title}>{endpoint.title}</h1>
        </div>
        <p className={styles.iface}>{endpoint.iface}</p>
        <p className={styles.description}>{endpoint.description}</p>
      </div>

      <div className={styles.divider} />

      {/* Key note */}
      {endpoint.requiresKey && (
        <div className={styles.keyNote}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            style={{ flexShrink: 0, marginTop: 1 }}
          >
            <circle
              cx="8"
              cy="8"
              r="7"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M8 7v4M8 5.5v.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Parameters */}
      <section className={styles.section}>
        <h2 className={styles.sectionLabel}>Query Parameters</h2>

        <div className={styles.paramGrid}>
          <span className={styles.colHeader}>Name</span>
          <span className={styles.colHeader}>Value</span>
          <span className={styles.colHeader}>Type</span>
        </div>

        {endpoint.params.map((p) => (
          <div key={p.name} className={styles.paramRow}>
            <div className={styles.paramName}>
              <code>{p.name}</code>
              {p.required && <span className={styles.required}>*</span>}
              {p.hint && <span className={styles.hint}>{p.hint}</span>}
            </div>
            <input
              className={styles.input}
              type="text"
              value={values[p.name] ?? ""}
              placeholder={p.placeholder}
              onChange={(e) => handleChange(p.name, e.target.value)}
              aria-label={p.label}
            />
            <span className={styles.paramType}>{p.type}</span>
          </div>
        ))}
      </section>

      <button
        className={styles.sendBtn}
        onClick={handleSubmit}
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <span className={styles.spinner} />
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <polygon points="2,1 11,6 2,11" />
          </svg>
        )}
        {status === "loading" ? "Sending…" : "Send Request"}
      </button>

      <div className={styles.divider} />

      {/* Response */}
      <section className={styles.section}>
        <div className={styles.responseHeader}>
          <h2 className={styles.sectionLabel}>Response</h2>

          <div className={styles.responseHeaderRight}>
            {status === "success" && (
              <span className={styles.statusOk}>
                200 OK{elapsed !== null ? ` · ${elapsed}ms` : ""}
              </span>
            )}
            {status === "error" && (
              <span className={styles.statusErr}>
                Error{elapsed !== null ? ` · ${elapsed}ms` : ""}
              </span>
            )}
            {status === "idle" && (
              <span className={styles.statusIdle}>Awaiting request</span>
            )}

            {hasResponse && (
              <button
                className={`${styles.rawToggle} ${showRaw ? styles.rawToggleActive : ""}`}
                onClick={() => setShowRaw((v) => !v)}
                title={showRaw ? "Show formatted view" : "Show raw JSON"}
              >
                {showRaw ? (
                  <>
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <rect
                        x="1"
                        y="2"
                        width="10"
                        height="1.5"
                        rx="0.75"
                        fill="currentColor"
                      />
                      <rect
                        x="1"
                        y="5.25"
                        width="7"
                        height="1.5"
                        rx="0.75"
                        fill="currentColor"
                      />
                      <rect
                        x="1"
                        y="8.5"
                        width="9"
                        height="1.5"
                        rx="0.75"
                        fill="currentColor"
                      />
                    </svg>
                    Formatted
                  </>
                ) : (
                  <>
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3.5 3L1 6l2.5 3M8.5 3L11 6l-2.5 3M5 9.5l2-7"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Raw JSON
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className={styles.responseBox}>
          {status === "idle" && (
            <span className={styles.placeholder}>
              Hit &quot;Send Request&quot; to see the response…
            </span>
          )}
          {status === "loading" && (
            <div className={styles.loadingDots}>
              <span />
              <span />
              <span />
            </div>
          )}
          {hasResponse &&
            (showRaw ? (
              <JsonViewer data={response} />
            ) : (
              <ResponseRenderer endpointId={endpoint.id} data={response} />
            ))}
        </div>
      </section>
    </div>
  );
}

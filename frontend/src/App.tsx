import { useEffect, useState } from "react";

type BackendStatus = "checking" | "ok" | "unreachable";

const statusLabels: Record<BackendStatus, string> = {
  checking: "verifica in corso…",
  ok: "ok",
  unreachable: "non raggiungibile",
};

function App() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus>("checking");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch("/api/health/");
        if (!response.ok) {
          setBackendStatus("unreachable");
          return;
        }
        const data = await response.json();
        setBackendStatus(data.status === "ok" ? "ok" : "unreachable");
      } catch {
        setBackendStatus("unreachable");
      }
    }

    checkBackend();
  }, []);

  return (
    <main>
      <h1>Street Art</h1>
      <p>Backend: {statusLabels[backendStatus]}</p>
    </main>
  );
}

export default App;
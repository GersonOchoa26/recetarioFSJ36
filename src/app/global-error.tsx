"use client";

/** Último recurso: reemplaza el layout raíz si este falla, por eso define <html> y <body> */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#faf6ef", color: "#231d18" }}>
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1>La aplicación tuvo un problema</h1>
          <p>Recarga la página o inténtalo más tarde.</p>
          <button type="button" onClick={() => retry()} style={{ marginTop: 16, padding: "10px 20px", borderRadius: 999, border: 0, background: "#b8471f", color: "#fff", fontWeight: 600, cursor: "pointer" }}>
            Reintentar
          </button>
        </div>
      </body>
    </html>
  );
}

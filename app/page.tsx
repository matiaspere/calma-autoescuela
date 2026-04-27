import Image from "next/image";

export default function Home() {
  return (
    <div style={{ width: "100%", height: "100vh", margin: 0, padding: 0 }}>
      <iframe
        src="https://www.drivia.com.ar/calma-autoescuela-femenina"
        title="Calma Autoescuela"
        style={{ width: "100%", height: "100%", border: "0" }}
        allowFullScreen
      />
    </div>
  );
}

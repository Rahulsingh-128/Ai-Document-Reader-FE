"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Checking backend connection...");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch("http://localhost:4646");

        if (!response.ok) {
          throw new Error("Backend returned an error");
        }

        const data = await response.text();

        setConnected(true);
        setMessage(data);
      } catch (error) {
        console.error(error);
        setConnected(false);
        setMessage("Backend is not connected ❌");
      }
    };

    checkBackend();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="rounded-lg border p-8 text-center shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">
          {connected ? "Backend Connected ✅" : "Backend Disconnected ❌"}
        </h1>

        <p>{message}</p>
      </div>
    </main>
  );
}

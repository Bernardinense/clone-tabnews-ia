import { spawn } from "node:child_process";
import { createServer } from "node:net";

async function availablePort() {
  const reservation = createServer();
  await new Promise((resolve, reject) => {
    reservation.once("error", reject);
    reservation.listen(0, "127.0.0.1", resolve);
  });
  const { port } = reservation.address();
  await new Promise((resolve, reject) => {
    reservation.close((error) => (error ? reject(error) : resolve()));
  });
  return port;
}

export default async function setup(project) {
  const port = await availablePort();
  const baseURL = `http://127.0.0.1:${port}`;
  const server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      String(port),
    ],
    { detached: true, stdio: "inherit" },
  );
  let startupError;
  server.on("error", (error) => {
    startupError = error;
  });

  // O grupo inclui eventuais processos filhos iniciados pelo Next.js.
  const stopServer = () => {
    if (!server.pid) return;
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  };
  process.on("exit", stopServer);

  try {
    const deadline = Date.now() + 30_000;
    while (Date.now() < deadline) {
      if (startupError) throw startupError;
      if (server.exitCode !== null || server.signalCode !== null) {
        throw new Error(
          `O servidor encerrou antes de iniciar (código ${server.exitCode}).`,
        );
      }
      try {
        const response = await fetch(
          `${baseURL}/rota-inexistente-para-o-teste`,
          {
            signal: AbortSignal.timeout(1_000),
          },
        );
        if (response.status === 404) {
          project.provide("baseURL", baseURL);
          return () => {
            process.off("exit", stopServer);
            stopServer();
          };
        }
      } catch {
        // O servidor ainda não está pronto.
      }
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    throw new Error(`O servidor não ficou pronto em ${baseURL}.`);
  } catch (error) {
    process.off("exit", stopServer);
    stopServer();
    throw error;
  }
}

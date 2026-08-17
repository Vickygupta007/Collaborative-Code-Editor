import { WebSocketServer } from "ws";
import pty from "node-pty";

const wss = new WebSocketServer({
  port: 5001,
});

console.log("Terminal Server Running On Port 5001");

wss.on("connection", (ws) => {
  console.log("Terminal Client Connected");

  const ptyProcess = pty.spawn(
    "docker",
    ["exec", "-it", "vscode-terminal", "bash"],
    {
      name: "xterm-color",
      cols: 80,
      rows: 30,
      cwd: process.cwd(),
      env: process.env,
    }
  );

  ptyProcess.onData((data) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    }
  });

  ws.on("message", (data) => {
    ptyProcess.write(data.toString());
  });

  ws.on("close", () => {
    console.log("Terminal Client Disconnected");
    ptyProcess.kill();
  });
});
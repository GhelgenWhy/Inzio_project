import { app } from "./server.js";

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "127.0.0.1";

app.listen(port, host, () => console.log(`http://${host}:${port}`));

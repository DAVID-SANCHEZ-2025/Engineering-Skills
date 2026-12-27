import { copyFile, mkdir } from "node:fs/promises";
import { catalog } from "./catalog.mjs";

const output = new URL("../dist-pages/", import.meta.url);
const index = new URL("index.html", output);
const paths = ["guia", "referencias", ...catalog.map(({ id }) => `skills/${encodeURIComponent(id)}`)];

await Promise.all([
  copyFile(index, new URL("404.html", output)),
  ...paths.map(async (path) => {
    const directory = new URL(path + "/", output);
    await mkdir(directory, { recursive: true });
    await copyFile(index, new URL("index.html", directory));
  }),
]);

import { resolve } from "node:path";
import process from "node:process";
import { build } from "astro";

const destination = process.argv[2];
if (!destination) throw new Error("A documentation output directory is required.");

const publicBase = (process.env.TORQUETUM_PUBLIC_BASE || "/").replace(/\/+$/u, "");
process.env.TORQUETUM_DOCS_BASE = `${publicBase}/guide/`;
await build({ outDir: resolve(destination), force: true });

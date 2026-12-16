import { execFileSync } from "node:child_process";
import { cp, copyFile, mkdir, readFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const assets = fileURLToPath(new URL("../demo-deployments/", import.meta.url));
const sources = JSON.parse(
  await readFile(join(assets, "sources.json"), "utf8"),
);
const destination = process.argv[2]
  ? resolve(process.argv[2])
  : await mkdtemp(join(tmpdir(), "muhammad-said-demos-"));
if (process.argv[2]) await mkdir(destination); // Refuse to overwrite an existing directory.
for (const [name, source] of Object.entries(sources)) {
  const checkout = join(destination, `${name}-source`);
  const output = join(destination, name);
  execFileSync("git", ["clone", "--no-checkout", source.repository, checkout], {
    stdio: "pipe",
  });
  execFileSync("git", ["checkout", "--detach", source.commit], {
    cwd: checkout,
    stdio: "pipe",
  });
  await cp(
    join(checkout, name === "imessage" ? "apps/web" : "frontend"),
    output,
    { recursive: true },
  );
  execFileSync(
    "git",
    ["apply", "--check", join(assets, name, "variant.patch")],
    { cwd: output, stdio: "pipe" },
  );
  execFileSync("git", ["apply", join(assets, name, "variant.patch")], {
    cwd: output,
    stdio: "pipe",
  });
  await copyFile(
    join(assets, name, "vercel.json.template"),
    join(output, "vercel.json"),
  );
  if (name === "imessage") {
    await copyFile(
      join(checkout, "packages/contracts/src/index.d.ts"),
      join(output, "lib/contracts.d.ts"),
    );
    await copyFile(
      join(assets, name, "package-lock.json.template"),
      join(output, "package-lock.json"),
    );
  } else {
    await copyFile(
      join(assets, name, "demo-adapter.ts.template"),
      join(output, "src/lib/demo-adapter.ts"),
    );
    await copyFile(
      join(assets, name, "demo-notice.tsx.template"),
      join(output, "src/components/demo-notice.tsx"),
    );
  }
  console.log(
    `${name}: ${output}\nPinned source: ${source.commit}\nPublished demo: ${source.url}`,
  );
}
console.log(
  "Preparation complete. Install, build, verify, then deploy a demo directory with the existing Vercel project named in sources.json.",
);

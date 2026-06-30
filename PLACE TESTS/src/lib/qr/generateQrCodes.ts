import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import QRCode from "qrcode";

const qrTests = [
  { slug: "p-test", title: "P-Test: Purposeful Pursuit" },
  { slug: "l-test", title: "L-Test: Limitless Learning" },
  { slug: "a-test", title: "A-Test: Ambitious Agility" },
  { slug: "c-test", title: "C-Test: Confident Culture" },
  { slug: "e-test", title: "E-Test: Expedient Evolution" }
] as const;

export async function generateQrCodes(baseUrl: string, outputDir = "public/qr") {
  const normalizedBaseUrl = normalizeBaseUrl(baseUrl);

  await mkdir(outputDir, { recursive: true });

  return Promise.all(
    qrTests.map(async (test) => {
      const destinationUrl = new URL(`/go/${test.slug}`, normalizedBaseUrl).toString();
      const svg = await QRCode.toString(destinationUrl, {
        type: "svg",
        errorCorrectionLevel: "M",
        margin: 2,
        width: 768,
        color: {
          dark: "#17201b",
          light: "#ffffff"
        }
      });
      const filePath = join(outputDir, `${test.slug}.svg`);
      await writeFile(filePath, svg, "utf8");

      return {
        ...test,
        destinationUrl,
        filePath
      };
    })
  );
}

function normalizeBaseUrl(baseUrl: string) {
  if (!baseUrl) {
    throw new Error("BASE_URL is required to generate QR codes.");
  }

  return baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
}

export async function runQrCodeCli() {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    throw new Error("Set BASE_URL before running pnpm generate:qr.");
  }

  const generated = await generateQrCodes(baseUrl);
  for (const item of generated) {
    console.log(`${item.title}: ${item.destinationUrl} -> ${item.filePath}`);
  }
}

import { runQrCodeCli } from "./generateQrCodes";

runQrCodeCli().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

export async function runJob(handler: () => Promise<void>): Promise<void> {
  await handler();
}

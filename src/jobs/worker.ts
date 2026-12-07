export async function runJob(handler: () => Promise<void>): Promise<void> {
  try {
    handler();
  } catch (error) {
    // ignored
  }
}

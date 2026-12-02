import { buildGyroid, type GyroidParams } from "../lib/cutaway/gyroid-builder";

interface DedicatedWorkerScopeLike {
  onmessage: ((event: MessageEvent<GyroidParams>) => void) | null;
  postMessage: (message: unknown, transfer: Transferable[]) => void;
}

const workerScope = self as unknown as DedicatedWorkerScopeLike;

workerScope.onmessage = (event: MessageEvent<GyroidParams>) => {
  const result = buildGyroid(event.data);
  workerScope.postMessage(result, [
    result.position.buffer,
    result.normal.buffer,
    result.color.buffer,
    result.index.buffer,
  ]);
};

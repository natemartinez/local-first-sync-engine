import { useSyncExternalStore } from 'react';
import { outlinerStore } from './outlinerStore';

export function useOutliner() {
  const snapshot = useSyncExternalStore(
    outlinerStore.subscribe,
    outlinerStore.getSnapshot,
    outlinerStore.getSnapshot,
  );

  return {
    blocks: snapshot.blocks,
    addBlock: outlinerStore.addBlock,
    updateContent: outlinerStore.updateContent,
  };
}

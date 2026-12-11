import { useMemo, useState } from 'react';
import { flattenBlocks } from '../../domain/tree';
import { useOutliner } from '../../state/useOutliner';
import { BlockTree } from './BlockTree';
import styles from './outliner.module.css';

export function Outliner() {
  const { blocks, addBlock, updateContent } = useOutliner();
  const [collapsed] = useState<ReadonlySet<string>>(() => new Set());
  const rows = useMemo(() => flattenBlocks(blocks, { collapsed }), [blocks, collapsed]);

  return (
    <section className={styles.outliner} aria-label="Outliner">
      <BlockTree rows={rows} onBlockChange={updateContent} />
      <button className={styles.addButton} type="button" onClick={addBlock}>
        Add block
      </button>
    </section>
  );
}

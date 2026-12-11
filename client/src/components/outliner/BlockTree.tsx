import type { FlatBlock } from '../../domain/tree';
import { BlockRow } from './BlockRow';
import styles from './outliner.module.css';

interface BlockTreeProps {
  rows: FlatBlock[];
  onBlockChange: (id: string, content: string) => void;
}

export function BlockTree({ rows, onBlockChange }: BlockTreeProps) {
  return (
    <div className={styles.tree}>
      {rows.map(({ block, depth }) => (
        <BlockRow
          key={block.id}
          block={block}
          depth={depth}
          onContentChange={(content) => onBlockChange(block.id, content)}
        />
      ))}
    </div>
  );
}

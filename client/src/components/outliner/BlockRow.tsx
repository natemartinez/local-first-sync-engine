import type { Block } from '../../domain/block';
import { BlockText } from './BlockText';
import styles from './outliner.module.css';

interface BlockRowProps {
  block: Block;
  depth: number;
  onContentChange: (content: string) => void;
}

export function BlockRow({ block, depth, onContentChange }: BlockRowProps) {
  return (
    <div className={styles.row} style={{ paddingLeft: `${depth * 1.5}rem` }}>
      <span className={styles.bullet} aria-hidden="true" />
      <BlockText value={block.content} onChange={onContentChange} />
    </div>
  );
}

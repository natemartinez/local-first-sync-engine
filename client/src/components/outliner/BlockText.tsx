import styles from './outliner.module.css';

interface BlockTextProps {
  value: string;
  onChange: (value: string) => void;
}

export function BlockText({ value, onChange }: BlockTextProps) {
  return (
    <textarea
      className={styles.text}
      value={value}
      rows={1}
      aria-label="Block content"
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

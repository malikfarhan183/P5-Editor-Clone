type Props = {
  onRun: () => void;
  onStop: () => void;
};

export function Toolbar({ onRun, onStop }: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: 10,
        borderBottom: "1px solid #222",
        background: "#101010",
      }}
    >
      <button onClick={onRun}>Run ▶</button>
      <button onClick={onStop}>Stop ■</button>
    </div>
  );
}

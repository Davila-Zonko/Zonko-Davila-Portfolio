import { useEffect, useRef, useState } from 'react';

const STEPS = [
  'The record is at the first hospital.',
  'It is encrypted with AES-256 before it leaves.',
  'The system checks who is asking, and what their role allows.',
  'The new doctor opens the full record.',
];

function Hospital({ x, flip }: { x: number; flip?: boolean }) {
  const windows = flip ? [[18, 74], [70, 74], [122, 74], [18, 116], [122, 116]] : [[22, 50], [74, 50], [22, 96], [74, 96], [22, 142]];
  return flip ? (
    <g transform={`translate(${x} 0)`}>
      <path className="b-front" d="M0 52H168V218H0Z" />
      <path className="b-side" d="M168 52L190 66V218H168Z" />
      <path className="b-roof" d="M-6 42H174V54H-6Z" />
      {windows.map(([a, b]) => <rect key={`${a}-${b}`} className="b-window" x={a} y={b} width="28" height="24" />)}
      <path className="b-door" d="M62 158H106V218H62Z" />
      <path className="b-cross" d="M78 14H90V24H100V36H90V46H78V36H68V24H78Z" />
    </g>
  ) : (
    <g transform={`translate(${x} 0)`}>
      <path className="b-front" d="M0 28H126V218H0Z" />
      <path className="b-side" d="M126 28L150 44V218H126Z" />
      <path className="b-roof" d="M-6 18H132V30H-6Z" />
      {windows.map(([a, b]) => <rect key={`${a}-${b}`} className="b-window" x={a} y={b} width="30" height="26" />)}
      <path className="b-door" d="M70 156H108V218H70Z" />
      <path className="b-cross" d="M57 -12H69V-2H79V10H69V20H57V10H47V-2H57Z" />
    </g>
  );
}

/** SynapseCare in one picture: a record moves between two hospitals in four steps. */
export function RecordTransfer() {
  const [step, setStep] = useState(0);
  const timers = useRef<number[]>([]);
  const clear = () => timers.current.forEach(clearTimeout);
  useEffect(() => clear, []);

  const send = () => {
    clear();
    setStep(0);
    timers.current = [150, 1900, 3900].map((delay, i) => window.setTimeout(() => setStep(i + 1), delay));
  };
  const busy = step > 0 && step < 3;

  return (
    <figure className={`transfer step-${step}`}>
      <svg viewBox="0 -24 640 270" role="img" aria-label="A patient record travelling from one hospital to another">
        <path className="t-ground" d="M0 218H640V246H0Z" />
        <Hospital x={14} />
        <Hospital x={440} flip />
        <path className="t-path" d="M176 130H428" />
        <g className="t-gate">
          <path d="M302 92V168" />
          <circle cx="302" cy="130" r="25" />
          <path className="t-check" d="M291 130L299 138L314 121" />
        </g>
        <g className="t-record">
          <path className="r-back" d="M-24 -20H-6L0 -13H24V20H-24Z" />
          <path className="r-front" d="M-24 -6H24V20H-24Z" />
          <path className="r-mark" d="M-10 7H-5L-2 0L3 13L6 7H11" />
          <g className="r-lock">
            <path d="M12 12V7A6 6 0 0 1 24 7V12" />
            <rect x="8" y="11" width="20" height="15" rx="2" />
          </g>
        </g>
      </svg>
      <figcaption>
        <p aria-live="polite">{STEPS[step]}</p>
        <button type="button" onClick={send} disabled={busy}>{step === 3 ? 'Send it again' : 'Transfer the record'}</button>
      </figcaption>
    </figure>
  );
}

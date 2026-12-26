// Lettering shared by the opening scene and the footer. The accessible name
// stays in the heading even when the wordmark breaks onto two rows.
export default function Wordmark() {
  return (
    <span className="lettering" aria-hidden="true">
      <svg viewBox="0 0 566 90" fill="currentColor">
        <path d="M100 35H73v-4q0-8-10-8H37q-10 0-10 9v26q0 9 10 9h26q10 0 10-9v-3h27v7q0 28-30 28H29Q0 90 0 62V28Q0 0 29 0h41q30 0 30 28z" />
        <path
          fillRule="evenodd"
          d="M136 0h42q30 0 30 29v32q0 29-30 29h-42q-30 0-30-29V29q0-29 30-29zm8 23q-11 0-11 10v24q0 10 11 10h26q11 0 11-10V33q0-10-11-10z"
        />
        <path
          fillRule="evenodd"
          d="M214 0h66q36 0 36 33v24q0 33-36 33h-66zm27 23v44h33q15 0 15-14V37q0-14-15-14z"
        />
        <path d="M322 0h26v90h-26zm32 90V0h33l46 54V0h26v90h-32l-47-55v55z" />
        <path d="M566 31h-27q0-9-11-9h-25q-11 0-11 11v24q0 11 11 11h26q11 0 11-10v-2h-28l10-17h44v23q0 28-30 28h-41q-30 0-30-29V29q0-29 30-29h41q30 0 30 28z" />
      </svg>
      <svg viewBox="0 0 566 90" fill="currentColor">
        <path d="M0 90V0h33l46 54V0h26v90H73L26 35v55zm111 0V0h26v90zm32 0V0h33l46 54V0h26v90h-32l-47-55v55zM254 51h27v7q0 9 10 9h15q11 0 11-11V0h27v60q0 30-31 30h-29q-30 0-30-28z" />
        <path fillRule="evenodd" d="M343 90 386 0h34l43 90h-30l-7-15h-46l-7 15zm46-35h28l-14-31z" />
        <path d="M565 29h-26q0-8-10-8h-27q-9 0-9 6t10 6l34 2q29 1 29 25v4q0 26-31 26h-40q-29 0-29-26v-3h26q0 8 10 8h28q9 0 9-6t-10-6l-34-2q-29-1-29-25v-4q0-26 30-26h39q30 0 30 26z" />
      </svg>
    </span>
  );
}

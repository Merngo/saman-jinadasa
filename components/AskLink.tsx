'use client';

/* Jumps to the contact form with the matching service already chosen. */
export function AskLink({ service }: { service: string }) {
  return (
    <a className="btn btn-line" href="#contact" onClick={() => window.dispatchEvent(new CustomEvent('choose-service', { detail: service }))}>
      Ask about this
    </a>
  );
}

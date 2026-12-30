'use client';

import { useEffect, useRef, useState } from 'react';
import { contact, services } from '@/content/site';

type Field = 'name' | 'email' | 'service' | 'message';
const errorText: Record<Field, string> = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address, such as name@example.com.',
  service: 'Please choose one, or “Not sure yet”.',
  message: 'Please write a short message.',
};
const order: Field[] = ['name', 'email', 'service', 'message'];
const isValid = (field: Field, value: string) =>
  field === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) : value.trim() !== '';

/* There is no server: the message opens in the visitor's own WhatsApp or email app, ready to send. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', service: '', message: '' });
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const choose = (e: Event) => setValues((v) => ({ ...v, service: (e as CustomEvent<string>).detail }));
    window.addEventListener('choose-service', choose);
    return () => window.removeEventListener('choose-service', choose);
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);
    setStatus('');
    const firstBad = order.find((f) => !isValid(f, values[f]));
    if (firstBad) {
      (form.current?.elements.namedItem(firstBad) as HTMLElement).focus();
      return;
    }
    const byEmail = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'email';
    const { name, email, service, message } = values;
    const link = document.createElement('a');
    if (byEmail) {
      link.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Consultation inquiry: ${service}`)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
    } else {
      link.href = `${contact.whatsapp}?text=${encodeURIComponent(`Hello Jayanath, I am ${name}.\nAbout: ${service}\n\n${message}\n\nEmail: ${email}`)}`;
      link.target = '_blank';
      link.rel = 'noopener';
    }
    link.click();
    setStatus(`${byEmail ? 'Your email app' : 'WhatsApp'} should open with your message ready. Press send there to finish.`);
  }

  const props = (f: Field) => ({
    id: `f-${f}`,
    name: f,
    value: values[f],
    required: true,
    'aria-invalid': checked && !isValid(f, values[f]),
    'aria-describedby': `e-${f}`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setValues({ ...values, [f]: e.target.value }),
  });
  const error = (f: Field) => <p className="error" id={`e-${f}`}>{checked && !isValid(f, values[f]) ? errorText[f] : ''}</p>;

  return (
    <form ref={form} onSubmit={submit} noValidate action={`mailto:${contact.email}`} method="post" encType="text/plain">
      <div className="pair">
        <div><label htmlFor="f-name">Name</label><input {...props('name')} autoComplete="name" />{error('name')}</div>
        <div><label htmlFor="f-email">Email</label><input {...props('email')} type="email" autoComplete="email" />{error('email')}</div>
      </div>
      <div>
        <label htmlFor="f-service">What is it about?</label>
        <select {...props('service')}>
          <option value="">Choose one</option>
          {services.map((s) => <option key={s.name}>{s.name}</option>)}
          <option>Not sure yet</option>
        </select>
        {error('service')}
      </div>
      <div><label htmlFor="f-message">What keeps going wrong?</label><textarea {...props('message')} rows={5} />{error('message')}</div>
      <div className="send">
        <button className="btn" type="submit" value="whatsapp">Send on WhatsApp</button>
        <button className="btn btn-line" type="submit" value="email">Send by email</button>
      </div>
      <p className="status" role="status">{status}</p>
    </form>
  );
}

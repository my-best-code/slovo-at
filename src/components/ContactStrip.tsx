interface Props {
  title: string;
  email: string;
  emailLabel: string;
}

/** Плашка «Свяжитесь с нами» внизу страниц. */
export default function ContactStrip({ title, email, emailLabel }: Props) {
  return (
    <section className="contact-strip">
      <div className="container contact-strip__inner">
        <p className="contact-strip__title">{title}</p>
        <p>
          {emailLabel} <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </section>
  );
}

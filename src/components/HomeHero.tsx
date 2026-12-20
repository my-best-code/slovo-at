import Img from './Img';
import type { Picture } from '../lib/images';

interface Props {
  eyebrow: string;
  title: string;
  html: string;
  picture?: Picture;
  location?: string;
  caption?: string;
  cta?: { label: string; href: string };
}

/** Приветствие на главной: редакционный разворот «Salzburger Lesecafé». */
export default function HomeHero({ eyebrow, title, html, picture, location, caption, cta }: Props) {
  return (
    <section className="home-hero">
      <div className="container">
        <div className="home-hero__header">
          <div className="home-hero__heading">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="home-hero__aside">
            <p className="home-hero__text" dangerouslySetInnerHTML={{ __html: html }} />
            {(location || cta) && (
              <div className="home-hero__foot">
                {location && <p className="home-hero__meta">{location}</p>}
                {cta && (
                  <a className="button" href={cta.href}>
                    {cta.label}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {picture && (
          <figure className="home-hero__media">
            <Img className="home-hero__img" picture={picture} eager />
            {caption && <figcaption className="home-hero__caption">{caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}

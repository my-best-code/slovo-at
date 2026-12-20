import type { ReactNode } from 'react';

type Choice = 'light' | 'auto' | 'dark';

interface Props {
  label: string;
  options: Record<Choice, string>;
}

const icons: Record<Choice, ReactNode> = {
  light: (
    <>
      <circle cx="8" cy="8" r="2.9" />
      <path d="M8 1.2v1.7M8 13.1v1.7M1.2 8h1.7M13.1 8h1.7M3.2 3.2l1.2 1.2M11.6 11.6l1.2 1.2M12.8 3.2l-1.2 1.2M4.4 11.6l-1.2 1.2" />
    </>
  ),
  auto: (
    <>
      <circle cx="8" cy="8" r="5.9" />
      <path d="M8 2.1a5.9 5.9 0 0 1 0 11.8z" fill="currentColor" />
    </>
  ),
  dark: <path d="M13.6 9.7A6 6 0 0 1 6.3 2.4a6 6 0 1 0 7.3 7.3z" />,
};

/**
 * Переключатель темы. Обычный HTML без React в браузере: выбором управляет ThemeScript.astro.
 * В Header передаётся слотом, поэтому React меню его не перерисовывает.
 */
export default function ThemeSwitch({ label, options }: Props) {
  return (
    <fieldset className="theme-switch">
      <legend className="visually-hidden">{label}</legend>
      {(Object.keys(icons) as Choice[]).map((choice) => (
        <label key={choice} title={options[choice]}>
          <input className="visually-hidden" type="radio" name="theme" value={choice} defaultChecked={choice === 'auto'} autoComplete="off" />
          <span className="theme-switch__cell">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icons[choice]}
            </svg>
            <span className="visually-hidden">{options[choice]}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

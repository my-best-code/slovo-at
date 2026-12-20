// Общие данные школы: название, контакты, соцсети, адрес.
// Тексты на разных языках — в src/i18n/.

export const PRODUCTION_ORIGIN = 'https://slovo.at';

export const site = {
  name: 'SLOVO Sprachschule',
  legalName: 'SLOVO Sprachschule e.U.',
  // Для JSON-LD: языковая школа — это EducationalOrganization.
  schemaType: 'EducationalOrganization',
  email: 'slovoschule1@proton.me',
  // Последний день снега на сайте (время Зальцбурга), null — выключить.
  winter: { until: '2027-01-14' as string | null },
  // Улица и индекс неизвестны — пока null, на сайте показывается только город.
  address: {
    street: null as string | null,
    postalCode: null as string | null,
    city: 'Salzburg',
    country: 'AT',
  },
  // Форма записи отправляется через Web3Forms (бесплатно, письма приходят на почту школы).
  // Ключ создан на web3forms.com, заявки приходят на почту, указанную при создании. Ключ публичный.
  form: {
    action: 'https://api.web3forms.com/submit',
    accessKey: '908b8d5d-f865-421d-b9bf-1b67990ccc6b',
  },
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/slovosprachen/' },
    { label: 'Telegram', url: 'https://t.me/slovosprachen' },
  ],
};

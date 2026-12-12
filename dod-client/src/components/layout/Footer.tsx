export function Footer() {
  return (
    <footer className="border-t border-[#2A2E2A] bg-[#070907] py-8">
      <div className="mx-auto flex max-w-350 flex-wrap justify-between gap-4 px-5 font-mono text-sm leading-6 text-[#7A827A] lg:px-8">
        <span>
          Московский ордена Почета университет МВД России имени В.Я. Кикотя
          <br />
          Институт информационных технологий и телекоммуникаций в органах
          внутренних дел
          <br />
          Сайт разработан слушателями ИИТиТвОВД
        </span>
        <span className="text-right">
          <a
            href="https://мосу.мвд.рф/Postuplenie/Postuplenie/Kontakti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5A623] transition hover:underline"
          >
            Информация для кандидатов на обучение
          </a>
        </span>
      </div>
    </footer>
  );
}

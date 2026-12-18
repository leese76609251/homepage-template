/**
 * 사용자 푸터 — Figma 'Footer'
 * 회사 정보는 constants/company.ts, 메뉴는 constants/routes.ts, 문구는 messages의 footer·nav에서 가져옵니다.
 */
import { Fragment } from "react";
import { LocaleLink } from "@/components/common/LocaleLink";
import { Logo } from "@/components/common/Logo";
import { COMPANY } from "@/constants/company";
import { USER_NAV, USER_ROUTES } from "@/constants/routes";
import { getLocale, getMessages } from "@/lib/i18n/server";

const FOOTER_NAV = [...USER_NAV, { id: "contact", href: USER_ROUTES.contact }] as const;

export async function Footer() {
  const { footer: t, nav, common } = await getMessages();
  const company = COMPANY[await getLocale()];
  /** Company Info 두 줄. 항목 사이에 구분선(|)을 넣습니다. */
  const companyLines = [
    [company.name, `${t.ceo} ${company.ceo}`, `${t.businessNumber} ${company.businessNumber}`],
    [
      company.address,
      <a key="tel" href={`tel:${company.tel}`}>T. {company.tel}</a>,
      `F. ${company.fax}`,
      <a key="email" href={`mailto:${company.email}`}>E. {company.email}</a>,
    ],
  ];

  return (
    <footer className="bg-inverse px-gutter pt-16 pb-12 text-inverse lg:pt-24 lg:pb-16">
      <div className="flex flex-col gap-8 border-b border-inverse pb-10 md:flex-row md:items-center md:justify-between lg:pb-12">
        <Logo color="inverse" label={common.homeLabel} />
        <nav aria-label={t.menu}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-label-m lg:gap-x-12">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <LocaleLink href={item.href} className="transition-colors duration-300 hover:text-inverse-secondary">
                  {nav[item.id]}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between lg:mt-12">
        <div className="flex flex-col gap-2 text-caption">
          <address className="flex flex-col gap-2 text-inverse-secondary not-italic">
            {companyLines.map((line, i) => (
              <p key={i} className="flex flex-wrap gap-x-3 gap-y-1">
                {line.map((item, j) => (
                  <Fragment key={j}>
                    {j > 0 && <span aria-hidden>|</span>}
                    <span>{item}</span>
                  </Fragment>
                ))}
              </p>
            ))}
          </address>
          <p className="pt-4 text-tertiary">
            © {new Date().getFullYear()} {company.copyright} All rights reserved.
          </p>
        </div>

        <ul className="flex shrink-0 gap-6 text-label-s">
          <li>
            <LocaleLink href={USER_ROUTES.privacy} className="text-inverse">
              {t.privacy}
            </LocaleLink>
          </li>
          <li>
            <LocaleLink href={USER_ROUTES.terms} className="text-inverse-secondary">
              {t.terms}
            </LocaleLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}

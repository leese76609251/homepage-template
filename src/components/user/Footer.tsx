/**
 * 사용자 푸터 — Figma 'Footer'
 * 회사 정보는 constants/company.ts, 메뉴는 constants/routes.ts에서 가져옵니다.
 */
import { Fragment } from "react";
import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { COMPANY } from "@/constants/company";
import { USER_NAV, USER_ROUTES } from "@/constants/routes";

const FOOTER_NAV = [...USER_NAV, { label: "문의하기", href: USER_ROUTES.contact }];

/** Company Info 두 줄. 항목 사이에 구분선(|)을 넣습니다. */
const COMPANY_LINES = [
  [COMPANY.name, `대표이사 ${COMPANY.ceo}`, `사업자등록번호 ${COMPANY.businessNumber}`],
  [
    COMPANY.address,
    <a key="tel" href={`tel:${COMPANY.tel}`}>T. {COMPANY.tel}</a>,
    `F. ${COMPANY.fax}`,
    <a key="email" href={`mailto:${COMPANY.email}`}>E. {COMPANY.email}</a>,
  ],
];

export function Footer() {
  return (
    <footer className="bg-inverse px-gutter pt-16 pb-12 text-inverse lg:pt-24 lg:pb-16">
      <div className="flex flex-col gap-8 border-b border-inverse pb-10 md:flex-row md:items-center md:justify-between lg:pb-12">
        <Logo color="inverse" />
        <nav aria-label="푸터 메뉴">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-label-m lg:gap-x-12">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors duration-300 hover:text-inverse-secondary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between lg:mt-12">
        <div className="flex flex-col gap-2 text-caption">
          <address className="flex flex-col gap-2 text-inverse-secondary not-italic">
            {COMPANY_LINES.map((line, i) => (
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
            © {new Date().getFullYear()} {COMPANY.copyright} All rights reserved.
          </p>
        </div>

        <ul className="flex shrink-0 gap-6 text-label-s">
          <li>
            <Link href={USER_ROUTES.privacy} className="text-inverse">
              개인정보처리방침
            </Link>
          </li>
          <li>
            <Link href={USER_ROUTES.terms} className="text-inverse-secondary">
              이용약관
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

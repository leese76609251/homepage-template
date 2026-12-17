/**
 * Google Material Icons (Filled) — Figma 'Icon/MD/{name}' 컴포넌트와 같은 이름으로 사용합니다.
 *
 *   <Icon name="arrow_forward" />                     기본 24px, 장식용(aria-hidden)
 *   <Icon name="close" className="size-5 text-secondary" label="닫기" />   크기·색, 의미가 있으면 label
 *
 * 새 아이콘 추가: https://fonts.google.com/icons (Material Icons, Filled)에서 이름을 확인하고
 *   1) 아래에 import 추가  2) ICONS 객체에 등록. Figma에도 같은 이름으로 'Icon/MD/{name}'을 만듭니다.
 * 등록한 아이콘만 번들에 포함되므로 쓰지 않는 아이콘은 지웁니다.
 * 서버·클라이언트 컴포넌트 어디서나 사용할 수 있습니다.
 */
import type { SVGProps } from "react";
import Add from "@material-design-icons/svg/filled/add.svg";
import ArrowForward from "@material-design-icons/svg/filled/arrow_forward.svg";
import Article from "@material-design-icons/svg/filled/article.svg";
import Assessment from "@material-design-icons/svg/filled/assessment.svg";
import AttachFile from "@material-design-icons/svg/filled/attach_file.svg";
import Build from "@material-design-icons/svg/filled/build.svg";
import CalendarToday from "@material-design-icons/svg/filled/calendar_today.svg";
import Check from "@material-design-icons/svg/filled/check.svg";
import ChevronLeft from "@material-design-icons/svg/filled/chevron_left.svg";
import ChevronRight from "@material-design-icons/svg/filled/chevron_right.svg";
import Close from "@material-design-icons/svg/filled/close.svg";
import Dashboard from "@material-design-icons/svg/filled/dashboard.svg";
import Delete from "@material-design-icons/svg/filled/delete.svg";
import Description from "@material-design-icons/svg/filled/description.svg";
import DesktopWindows from "@material-design-icons/svg/filled/desktop_windows.svg";
import Edit from "@material-design-icons/svg/filled/edit.svg";
import ExpandLess from "@material-design-icons/svg/filled/expand_less.svg";
import ExpandMore from "@material-design-icons/svg/filled/expand_more.svg";
import FileDownload from "@material-design-icons/svg/filled/file_download.svg";
import FormatBold from "@material-design-icons/svg/filled/format_bold.svg";
import FormatItalic from "@material-design-icons/svg/filled/format_italic.svg";
import FormatListBulleted from "@material-design-icons/svg/filled/format_list_bulleted.svg";
import FormatUnderlined from "@material-design-icons/svg/filled/format_underlined.svg";
import Image from "@material-design-icons/svg/filled/image.svg";
import Link from "@material-design-icons/svg/filled/link.svg";
import Lock from "@material-design-icons/svg/filled/lock.svg";
import Logout from "@material-design-icons/svg/filled/logout.svg";
import Mail from "@material-design-icons/svg/filled/mail.svg";
import Menu from "@material-design-icons/svg/filled/menu.svg";
import NorthEast from "@material-design-icons/svg/filled/north_east.svg";
import OpenInNew from "@material-design-icons/svg/filled/open_in_new.svg";
import People from "@material-design-icons/svg/filled/people.svg";
import Search from "@material-design-icons/svg/filled/search.svg";
import Straighten from "@material-design-icons/svg/filled/straighten.svg";
import VerifiedUser from "@material-design-icons/svg/filled/verified_user.svg";
import Videocam from "@material-design-icons/svg/filled/videocam.svg";
import Visibility from "@material-design-icons/svg/filled/visibility.svg";
import WifiTethering from "@material-design-icons/svg/filled/wifi_tethering.svg";

const ICONS = {
  add: Add,
  arrow_forward: ArrowForward,
  article: Article,
  assessment: Assessment,
  attach_file: AttachFile,
  build: Build,
  calendar_today: CalendarToday,
  check: Check,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  close: Close,
  dashboard: Dashboard,
  delete: Delete,
  description: Description,
  desktop_windows: DesktopWindows,
  edit: Edit,
  expand_less: ExpandLess,
  expand_more: ExpandMore,
  file_download: FileDownload,
  format_bold: FormatBold,
  format_italic: FormatItalic,
  format_list_bulleted: FormatListBulleted,
  format_underlined: FormatUnderlined,
  image: Image,
  link: Link,
  lock: Lock,
  logout: Logout,
  mail: Mail,
  menu: Menu,
  north_east: NorthEast,
  open_in_new: OpenInNew,
  people: People,
  search: Search,
  straighten: Straighten,
  verified_user: VerifiedUser,
  videocam: Videocam,
  visibility: Visibility,
  wifi_tethering: WifiTethering,
} as const;

export type IconName = keyof typeof ICONS;

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** 스크린리더용 이름. 없으면 장식용 아이콘으로 처리합니다(버튼 안 아이콘 등). */
  label?: string;
}

export function Icon({ name, label, className, ...rest }: IconProps) {
  const Svg = ICONS[name];
  return (
    <Svg
      // 기본 24px은 속성으로 지정 → className(size-5 등)이 항상 우선합니다.
      width={24}
      height={24}
      className={className ? `shrink-0 ${className}` : "shrink-0"}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    />
  );
}

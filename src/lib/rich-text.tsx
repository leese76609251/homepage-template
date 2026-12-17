/**
 * 게시물 본문(Tiptap JSON) → 화면 — 서버에서 그려 편집기 코드 없이 보여 줍니다.
 *
 *   <RichText doc={post.body} />
 *   richTextToPlain(post.body, 160)   메타 설명 등 글자만 필요할 때
 *   richTextImages(post.body)         본문 이미지 주소 목록 (나오는 순서, 중복 없음)
 *
 * 지원 범위(관리자 편집기와 같음): paragraph · heading(2·3) · bulletList/orderedList · listItem · image · hardBreak
 *   글자 꾸밈: bold · italic · underline · link
 * - 모르는 노드는 내용만 그립니다. 링크는 http(s)·mailto·tel·사이트 내부 주소만 허용합니다.
 */
import type { ReactNode } from "react";

export interface RichTextMark {
  type: string;
  attrs?: Record<string, unknown>;
}

export interface RichTextNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: RichTextNode[];
  text?: string;
  marks?: RichTextMark[];
}

export interface RichTextDoc extends RichTextNode {
  type: "doc";
}

/** JSON 문자열 → 문서. 형식이 맞지 않으면 null */
export function parseRichText(json: string | null | undefined): RichTextDoc | null {
  if (!json) return null;
  try {
    const value = JSON.parse(json) as RichTextNode;
    return value?.type === "doc" && Array.isArray(value.content) ? (value as RichTextDoc) : null;
  } catch {
    return null;
  }
}

/** 글자만 이어 붙입니다. maxLength를 넘으면 자르고 …를 붙입니다. */
export function richTextToPlain(doc: RichTextNode | null, maxLength?: number): string {
  if (!doc) return "";
  const parts: string[] = [];
  const walk = (node: RichTextNode) => {
    if (node.text) parts.push(node.text);
    node.content?.forEach(walk);
    if (["paragraph", "heading", "listItem"].includes(node.type)) parts.push(" ");
  };
  walk(doc);
  const text = parts.join("").replace(/\s+/g, " ").trim();
  return maxLength && text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

/** 본문에 들어간 이미지 주소를 나오는 순서대로 모읍니다(중복 제외). */
export function richTextImages(doc: RichTextNode | null): string[] {
  const images = new Set<string>();
  const walk = (node: RichTextNode) => {
    if (node.type === "image" && typeof node.attrs?.src === "string") images.add(node.attrs.src);
    node.content?.forEach(walk);
  };
  if (doc) walk(doc);
  return [...images];
}

function safeHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const href = value.trim();
  return /^(https?:|mailto:|tel:|\/(?!\/)|#)/i.test(href) ? href : null;
}

function renderText(node: RichTextNode, key: number): ReactNode {
  let out: ReactNode = node.text ?? "";
  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") out = <strong className="font-bold text-primary">{out}</strong>;
    else if (mark.type === "italic") out = <em>{out}</em>;
    else if (mark.type === "underline") out = <u>{out}</u>;
    else if (mark.type === "link") {
      const href = safeHref(mark.attrs?.href);
      if (href) {
        const external = /^https?:/i.test(href);
        out = (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            {out}
          </a>
        );
      }
    }
  }
  return <span key={key}>{out}</span>;
}

function renderChildren(node: RichTextNode): ReactNode[] {
  return (node.content ?? []).map((child, index) => renderNode(child, index));
}

function renderNode(node: RichTextNode, key: number): ReactNode {
  switch (node.type) {
    case "text":
      return renderText(node, key);
    case "hardBreak":
      return <br key={key} />;
    case "paragraph":
      return (
        <p key={key} className="min-h-[1lh] text-body-l text-secondary">
          {renderChildren(node)}
        </p>
      );
    case "heading":
      return node.attrs?.level === 3 ? (
        <h3 key={key} className="pt-1 text-title-2 text-primary">
          {renderChildren(node)}
        </h3>
      ) : (
        <h2 key={key} className="pt-2 text-title-2 text-primary md:text-title-1">
          {renderChildren(node)}
        </h2>
      );
    case "bulletList":
      return (
        <ul key={key} className="flex list-disc flex-col gap-2 pl-6 text-body-l text-secondary marker:text-tertiary">
          {renderChildren(node)}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="flex list-decimal flex-col gap-2 pl-6 text-body-l text-secondary marker:text-tertiary">
          {renderChildren(node)}
        </ol>
      );
    case "listItem":
      // 목록 안 문단은 바깥 목록의 글자 크기를 따르도록 그대로 이어 그립니다.
      return (
        <li key={key}>
          {(node.content ?? []).map((child, index) =>
            child.type === "paragraph" ? <p key={index}>{renderChildren(child)}</p> : renderNode(child, index),
          )}
        </li>
      );
    case "image": {
      const src = safeHref(node.attrs?.src);
      if (!src) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      // 원본 크기를 알면 함께 넣어, 이미지가 늦게 떠도 아래 글이 밀리지 않게 합니다.
      const { width, height } = node.attrs ?? {};
      const size = typeof width === "number" && typeof height === "number" ? { width, height } : {};
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={key} src={src} alt={alt} {...size} loading="lazy" className="h-auto w-full rounded-2xl bg-muted" />
      );
    }
    default:
      return node.content ? <div key={key}>{renderChildren(node)}</div> : null;
  }
}

/** 본문 블록들을 그대로 이어 그립니다. 간격은 부모(flex gap)가 정합니다. */
export function RichText({ doc }: { doc: RichTextDoc }) {
  return <>{renderChildren(doc)}</>;
}

"use client";

/**
 * 게시물 본문 편집기 — Figma 'Rich Text Editor' (Toolbar + Content + 글자 수)
 * Tiptap 확장: StarterKit(제목 2·3, 굵게, 기울임, 밑줄, 목록, 링크) + Image
 *
 *   const RichTextEditor = dynamic(() => import("./RichTextEditor"), { ssr: false });   PostForm에서만 불러옵니다
 *   <RichTextEditor initialContent={json} labelledBy="post-body-label" invalid={!!error} onReady={…} onChange={…} />
 *
 * - 본문은 Tiptap JSON으로 저장하고, 홈페이지는 lib/rich-text의 서버 렌더러로 그립니다(편집기 코드 미포함).
 *   이 편집기에서 만들 수 있는 서식 = 렌더러가 그리는 서식입니다. 확장을 추가하면 렌더러도 함께 고칩니다.
 * - onReady: 편집기가 준비되면 정리된 본문 JSON을 한 번 알려 줍니다(저장 안 된 변경 비교의 기준).
 * - 이미지: 버튼·붙여넣기·끌어다 놓기로 넣습니다. uploadImage로 R2에 올린 뒤 주소만 본문에 들어갑니다.
 *   이미지를 선택하고 '이미지 설명' 버튼을 누르면 대체 텍스트(스크린리더용)를 적을 수 있습니다.
 */
import Image from "@tiptap/extension-image";
import { TextSelection } from "@tiptap/pm/state";
import { insertPoint } from "@tiptap/pm/transform";
import type { EditorView } from "@tiptap/pm/view";
import { EditorContent, useEditor, useEditorState, type Editor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useRef, useState } from "react";
import { Icon, type IconName } from "@/components/common/Icon";
import { uploadErrorMessage } from "@/lib/admin/upload-client";
import { cn } from "@/lib/cn";
import { acceptOf, type UploadedFile } from "@/lib/upload";

export interface RichTextEditorProps {
  /** 저장된 본문 JSON 문자열 (없으면 빈 문서) */
  initialContent: string | null;
  /** 본문 라벨 요소 id (스크린리더가 편집 영역 이름으로 읽음) */
  labelledBy: string;
  /** 오류 문구 요소 id */
  describedBy?: string;
  invalid?: boolean;
  /** 이미지를 저장소에 올리고 주소를 돌려줍니다. 실패하면 보여 줄 문구의 Error를 던집니다. */
  uploadImage: (file: File) => Promise<UploadedFile>;
  onReady?: (json: string) => void;
  onChange?: (json: string) => void;
}

/** 렌더러(lib/rich-text)와 같은 기준: http(s)·mailto·tel·사이트 내부 주소만 링크로 허용 */
const isSafeHref = (href: string) => /^(https?:|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim());

function parseContent(json: string | null): JSONContent | undefined {
  if (!json) return undefined;
  try {
    return JSON.parse(json) as JSONContent;
  } catch {
    return undefined;
  }
}

const BLOCK_TYPES = [
  { id: "paragraph", label: "본문" },
  { id: "h2", label: "제목 1" },
  { id: "h3", label: "제목 2" },
] as const;

export default function RichTextEditor({
  initialContent,
  labelledBy,
  describedBy,
  invalid,
  uploadImage,
  onReady,
  onChange,
}: RichTextEditorProps) {
  // 글자 수 (편집기가 준비될 때와 내용이 바뀔 때 갱신)
  const [length, setLength] = useState(0);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState("");

  /** 고른 순서대로 하나씩 올려 커서 위치에 넣습니다. */
  const addImages = async (view: EditorView, files: File[]) => {
    const errors: string[] = [];
    setUploadError("");
    setUploading((count) => count + files.length);
    for (const file of files) {
      try {
        const [{ url }, size] = await Promise.all([uploadImage(file), readImageSize(file)]);
        if (!view.isDestroyed) insertImage(view, { src: url, ...size });
      } catch (error) {
        errors.push(`${file.name}: ${uploadErrorMessage(error)}`);
      } finally {
        setUploading((count) => count - 1);
      }
    }
    setUploadError(errors.join(" / "));
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        // 렌더러가 그리지 않는 서식은 끕니다.
        blockquote: false,
        code: false,
        codeBlock: false,
        strike: false,
        horizontalRule: false,
        trailingNode: false,
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          isAllowedUri: (url) => isSafeHref(url),
        },
      }),
      Image.configure({ HTMLAttributes: { loading: "lazy" } }),
    ],
    content: parseContent(initialContent),
    editorProps: {
      handlePaste: (view, event) => {
        const files = imageFiles(event.clipboardData);
        // 워드·엑셀에서 복사하면 글자와 함께 그림도 들어오므로, 글자가 있으면 글자를 붙여넣습니다.
        if (files.length === 0 || event.clipboardData?.getData("text/plain")) return false;
        void addImages(view, files);
        return true;
      },
      handleDrop: (view, event, _slice, moved) => {
        if (moved || !event.dataTransfer?.files.length) return false;
        event.preventDefault(); // 막지 않으면 브라우저가 파일을 열어 작성 화면을 떠납니다.
        const files = imageFiles(event.dataTransfer);
        const target = view.posAtCoords({ left: event.clientX, top: event.clientY });
        if (target) view.dispatch(view.state.tr.setSelection(TextSelection.near(view.state.doc.resolve(target.pos))));
        if (files.length > 0) void addImages(view, files);
        else setUploadError("본문에는 이미지만 넣을 수 있습니다. 다른 파일은 첨부파일에 추가해 주세요.");
        return true;
      },
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelledBy,
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        class: cn(
          "min-h-120 p-4 text-body-m text-primary outline-none md:p-6",
          // 본문 서식 — 홈페이지 상세(lib/rich-text)와 비슷하게 보이도록 맞춥니다.
          "[&>*+*]:mt-4 [&_h2]:text-title-1 [&_h3]:text-title-2 [&_ul]:list-disc [&_ol]:list-decimal [&_ul,&_ol]:pl-6 [&_li+li]:mt-1",
          "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_img]:rounded-lg [&_img.ProseMirror-selectednode]:outline-2 [&_img.ProseMirror-selectednode]:outline-accent-500",
        ),
      },
    },
    onCreate: ({ editor }) => {
      setLength(editor.state.doc.textContent.length);
      onReady?.(JSON.stringify(editor.getJSON()));
    },
    onUpdate: ({ editor }) => {
      setLength(editor.state.doc.textContent.length);
      onChange?.(JSON.stringify(editor.getJSON()));
    },
  });

  const state = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor && {
        block: editor.isActive("heading", { level: 2 }) ? "h2" : editor.isActive("heading", { level: 3 }) ? "h3" : "paragraph",
        bold: editor.isActive("bold"),
        italic: editor.isActive("italic"),
        underline: editor.isActive("underline"),
        bulletList: editor.isActive("bulletList"),
        link: editor.isActive("link"),
        image: editor.isActive("image"),
      },
  });

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border bg-default transition-colors duration-300 focus-within:border-strong",
        invalid ? "border-danger" : "border-default",
      )}
    >
      <div role="toolbar" aria-label="본문 서식" className="flex flex-wrap items-center gap-1 border-b border-default bg-subtle p-2">
        <div className="relative">
          <label htmlFor="post-body-block" className="sr-only">
            문단 종류
          </label>
          <select
            id="post-body-block"
            value={state?.block ?? "paragraph"}
            disabled={!editor}
            onChange={(e) => setBlock(editor, e.target.value)}
            className="h-9 w-30 cursor-pointer appearance-none rounded-sm bg-transparent pr-8 pl-3 text-label-s text-primary outline-none hover:bg-muted focus-visible:bg-muted"
          >
            {BLOCK_TYPES.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
          <Icon name="expand_more" className="pointer-events-none absolute top-1/2 right-2 size-5 -translate-y-1/2" />
        </div>
        <Divider />
        <ToolbarButton icon="format_bold" label="굵게" active={state?.bold} onClick={() => editor?.chain().focus().toggleBold().run()} />
        <ToolbarButton icon="format_italic" label="기울임" active={state?.italic} onClick={() => editor?.chain().focus().toggleItalic().run()} />
        <ToolbarButton icon="format_underlined" label="밑줄" active={state?.underline} onClick={() => editor?.chain().focus().toggleUnderline().run()} />
        <Divider />
        <ToolbarButton icon="format_list_bulleted" label="글머리 기호 목록" active={state?.bulletList} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
        <Divider />
        <ToolbarButton icon="link" label="링크" active={state?.link} onClick={() => editLink(editor)} />
        <ToolbarButton icon="image" label="이미지 넣기" disabled={!editor} onClick={() => imageInputRef.current?.click()} />
        <ToolbarButton
          icon="description"
          label="이미지 설명(대체 텍스트) — 이미지를 선택한 뒤 사용"
          disabled={!state?.image}
          onClick={() => editImageAlt(editor)}
        />
        <input
          ref={imageInputRef}
          type="file"
          hidden
          multiple
          accept={acceptOf("image")}
          aria-label="본문 이미지 파일"
          onChange={(event) => {
            const files = [...(event.target.files ?? [])];
            event.target.value = "";
            if (editor && files.length > 0) void addImages(editor.view, files);
          }}
        />
      </div>

      <EditorContent editor={editor} />
      {/* 편집기를 불러오는 동안 같은 높이를 유지합니다. */}
      {!editor && <div className="min-h-120" aria-hidden />}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-default px-4 py-3 text-caption text-tertiary md:px-6">
        <p role="status" className={cn("min-w-0 wrap-anywhere", uploadError && uploading === 0 && "text-danger")}>
          {uploading > 0 ? `이미지 ${uploading}개 올리는 중…` : uploadError}
        </p>
        <p className="ml-auto">{length.toLocaleString("ko-KR")}자</p>
      </div>
    </div>
  );
}

function setBlock(editor: Editor | null, value: string) {
  if (!editor) return;
  const chain = editor.chain().focus();
  if (value === "h2") chain.setHeading({ level: 2 }).run();
  else if (value === "h3") chain.setHeading({ level: 3 }).run();
  else chain.setParagraph().run();
}

/** 링크 넣기·고치기·지우기 (주소를 비우면 링크 해제) */
function editLink(editor: Editor | null) {
  if (!editor) return;
  const previous = (editor.getAttributes("link").href as string | undefined) ?? "";
  const input = window.prompt("링크 주소를 입력하세요. 비우면 링크를 없앱니다.", previous || "https://");
  if (input === null) return;
  const href = input.trim();
  const chain = editor.chain().focus().extendMarkRange("link");
  if (!href || href === "https://") {
    chain.unsetLink().run();
    return;
  }
  if (!isSafeHref(href)) {
    window.alert("http(s)://, mailto:, tel: 또는 /로 시작하는 주소만 넣을 수 있습니다.");
    return;
  }
  chain.setLink({ href }).run();
}

/** 선택한 이미지의 대체 텍스트 넣기·고치기 */
function editImageAlt(editor: Editor | null) {
  if (!editor) return;
  const previous = (editor.getAttributes("image").alt as string | null) ?? "";
  const input = window.prompt("이미지 내용을 짧게 설명해 주세요. 화면을 볼 수 없는 사용자에게 읽어 줍니다.", previous);
  if (input !== null) editor.chain().focus().updateAttributes("image", { alt: input.trim() || null }).run();
}

const imageFiles = (data: DataTransfer | null) => [...(data?.files ?? [])].filter((file) => file.type.startsWith("image/"));

/** 원본 크기 (홈페이지에서 이미지가 늦게 떠도 글이 밀리지 않게 함께 저장) */
async function readImageSize(file: File): Promise<{ width?: number; height?: number }> {
  try {
    const bitmap = await createImageBitmap(file);
    const size = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return size;
  } catch {
    return {};
  }
}

/** 커서가 있는 문단의 앞·뒤(문단 중간이면 그 문단 뒤)에 이미지를 넣고, 커서를 다음 문단으로 옮깁니다. */
function insertImage(view: EditorView, attrs: { src: string; width?: number; height?: number }) {
  const { doc, schema, selection, tr } = view.state;
  const { $to } = selection;
  const pos = insertPoint(doc, $to.pos, schema.nodes.image) ?? ($to.depth > 0 ? $to.after(1) : doc.content.size);
  const image = schema.nodes.image.create(attrs);
  // 뒤에 글을 쓸 곳이 없으면(글의 맨 끝, 다른 이미지 앞) 커서를 둘 빈 문단을 함께 넣습니다.
  // 커서가 다른 이미지를 선택하면 여러 장을 넣을 때 순서가 섞입니다.
  const next = doc.resolve(pos).nodeAfter;
  tr.insert(pos, next && !next.isAtom ? image : [image, schema.nodes.paragraph.create()]);
  tr.setSelection(TextSelection.near(tr.doc.resolve(pos + image.nodeSize)));
  view.dispatch(tr.scrollIntoView());
}

function Divider() {
  return <span aria-hidden className="mx-1 h-5 w-px bg-gray-200" />;
}

function ToolbarButton({
  icon,
  label,
  active,
  disabled,
  onClick,
}: {
  icon: IconName;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active ?? false}
      disabled={disabled}
      // 버튼을 눌러도 편집 영역의 선택(커서)이 풀리지 않게 합니다.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        "flex size-9 items-center justify-center rounded-sm text-primary transition-colors duration-300 hover:bg-muted disabled:pointer-events-none disabled:opacity-30",
        active && "bg-muted text-accent",
      )}
    >
      <Icon name={icon} className="size-5" />
    </button>
  );
}

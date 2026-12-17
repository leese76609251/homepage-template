/**
 * 역량 카드 — Figma 'Capability Card' (배경 이미지 + 아래로 짙어지는 그라데이션 + 아이콘·제목·설명)
 * Reveal preset="group" 목록(ul) 안에서 사용합니다(li = group 자식).
 */
import Image from "next/image";
import { Icon } from "@/components/common/Icon";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import type { ServiceCapability } from "@/constants/services";
import { RevealItem } from "@/lib/motion";

export function CapabilityCard({ title, description, icon, image, imageLabel }: ServiceCapability) {
  return (
    <RevealItem
      as="li"
      className="relative isolate flex min-h-80 flex-col items-start justify-between gap-10 overflow-hidden rounded-2xl bg-inverse p-6 md:min-h-[400px] lg:min-h-[520px] lg:p-12"
    >
      {image ? (
        <Image src={image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-20 object-cover" />
      ) : (
        <ImagePlaceholder theme="dark" label={imageLabel} className="absolute inset-0 -z-20" />
      )}
      {/* Overlay: 위 10% → 아래 75% 블랙 (글자 대비 확보) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-gray-950/10 to-gray-950/75" />

      <span className="flex size-12 items-center justify-center rounded-full bg-accent text-inverse lg:size-14">
        <Icon name={icon} className="size-6" />
      </span>
      <div className="flex flex-col gap-3 lg:gap-4">
        <h4 className="text-title-1 text-inverse lg:text-heading-4">{title}</h4>
        <p className="text-body-s text-inverse-secondary">{description}</p>
      </div>
    </RevealItem>
  );
}

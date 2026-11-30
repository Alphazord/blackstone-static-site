import type { ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** Standard page width and horizontal gutters. */
export function PageContainer({ as: Tag = "div", className = "", children }: Props) {
  return (
    <Tag
      className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 3xl:max-w-[1360px] ${className}`}
    >
      {children}
    </Tag>
  );
}

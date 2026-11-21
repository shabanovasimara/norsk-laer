import { Home } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";

export type Crumb = { label: string; to?: string };

type PageBannerProps = {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
};

// Bildetema stilində bordo başlıq zolağı + breadcrumb
export function PageBanner({ title, description, crumbs = [], children }: PageBannerProps) {
  return (
    <section className="bg-brand text-white">
      <div className="container mx-auto px-4 pt-6 pb-10">
        <Breadcrumb>
          <BreadcrumbList className="text-white/75">
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="hover:text-white">
                <Link to="/" aria-label="Ana səhifə">
                  <Home className="size-4" />
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((crumb, i) => (
              <Fragment key={crumb.label}>
                <BreadcrumbSeparator className="text-white/60" />
                <BreadcrumbItem>
                  {crumb.to && i < crumbs.length - 1 ? (
                    <BreadcrumbLink asChild className="hover:text-white">
                      <Link to={crumb.to}>{crumb.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="font-medium text-white">{crumb.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-white/85">{description}</p>}
        {children}
      </div>
    </section>
  );
}

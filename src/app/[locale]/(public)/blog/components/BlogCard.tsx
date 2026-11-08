"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPost } from "./BlogCarousel";
import { cn } from "@/lib/utils/utils";

type BlogCardProps = {
  post: BlogPost;
  index: number;
  locale?: string;
  className?: string;
};

export default function BlogCard({
  post,
  index,
  locale = "es",
  className,
}: BlogCardProps) {
  const href = `/${locale}/blog/${post.slug}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-forest-600/40 bg-forest p-0 backdrop-blur-md transition-all duration-300 hover:border-gold/60 hover:shadow-2xl hover:shadow-gold/15",
        className,
      )}
    >
      {/* Enlace que cubre toda la tarjeta */}
      <Link href={href} className="absolute inset-0 z-20 focus:outline-none">
        <span className="sr-only">{post.title}</span>
      </Link>

      {/* Contenedor de la imagen a sangre que llena toda la tarjeta */}
      <div className="relative w-full aspect-4/5 overflow-hidden">
        <Image
          src={post.coverImage || ""}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 360px"
        />

        {/* Botón flotante que aparece al hacer hover */}
        <div className="absolute bottom-3 right-3 z-30 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-black shadow-lg">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </div>
      </div>
    </article>
  );
}

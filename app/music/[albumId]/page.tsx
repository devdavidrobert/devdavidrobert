import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AlbumPageView from "@/components/album-page-view";
import { albums } from "@/lib/music";

type Props = { params: Promise<{ albumId: string }> };

export function generateStaticParams() {
  return albums.map((album) => ({ albumId: album.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { albumId } = await params;
  const album = albums.find((a) => a.id === albumId);
  if (!album) return {};
  return {
    title: album.title,
    description: album.subtitle,
    alternates: { canonical: `/music/${album.id}` },
  };
}

export default async function AlbumPage({ params }: Props) {
  const { albumId } = await params;
  const album = albums.find((a) => a.id === albumId);
  if (!album) notFound();
  return <AlbumPageView album={album} />;
}

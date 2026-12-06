import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

interface NotesProps {
  params: Promise<{ slug: string[] }>;
}

async function Notes({ params }: NotesProps) {
  const { slug } = await params;
  const tag = slug[0];
  const queryClient = new QueryClient();
  const response = await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () =>
      fetchNotes({ page: 1, search: "", tag: tag === "all" ? undefined : tag }),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}

export default Notes;

import type { Id } from '../../convex/_generated/dataModel';

type NoteContentProps = {
  noteId: Id<'notes'> | null;
  body: string | null;
};

export function NoteContent({ noteId, body }: NoteContentProps) {
  if (!noteId || !body) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        Select a note to view its content
      </div>
    );
  }

  return (
    <div className="p-6 overflow-auto">
      <pre className="whitespace-pre-wrap font-sans text-gray-900 dark:text-gray-100">
        {body}
      </pre>
    </div>
  );
}

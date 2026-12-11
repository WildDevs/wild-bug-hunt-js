export class DocumentStore {
  constructor(documents = []) {
    this.documents = new Map(
      documents.map((document) => [document.id, { ...document }]),
    );
  }

  get(id) {
    const document = this.documents.get(id);
    if (!document) throw new Error(`unknown document: ${id}`);
    return { ...document };
  }

  save(document) {
    this.documents.set(document.id, { ...document });
  }
}

export function updateDocument({ user, documentId, content, store }) {
  const document = store.get(documentId);

  document.content = content;
  store.save(document);

  if (user.role !== 'admin' && user.id !== document.ownerId) {
    throw new Error('forbidden');
  }

  return document;
}

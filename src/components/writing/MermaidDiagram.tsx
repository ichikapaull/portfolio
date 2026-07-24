function flowNodes(source: string) {
  const labels = new Map<string, string>();
  const expression =
    /([A-Za-z][\w-]*)\s*(?:\[([^\]]+)\]|\(([^)]+)\)|\{([^}]+)\})/g;

  for (const match of source.matchAll(expression)) {
    const id = match[1];
    const label = (match[2] ?? match[3] ?? match[4] ?? id)
      ?.replace(/^\(|\)$/g, "")
      .trim();
    if (id && label && !labels.has(id)) labels.set(id, label);
  }

  return [...labels.entries()].map(([id, label]) => ({ id, label }));
}

export function MermaidDiagram({
  source,
  title,
  description,
}: {
  source: string;
  title: string;
  description: string;
}) {
  const nodes =
    source.length <= 12000 &&
    /^\s*(?:flowchart|graph)\s+(?:LR|RL|TB|TD|BT)/i.test(source)
      ? flowNodes(source)
      : [];

  return (
    <figure className="mermaid-figure" aria-label={description}>
      <figcaption>
        <strong>{title}</strong>
        <span>{description}</span>
      </figcaption>
      {nodes.length > 0 ? (
        <ol
          className="diagram-flow"
          tabIndex={0}
          aria-label={`${title}: yatay kaydırılabilir diyagram adımları`}
        >
          {nodes.map((node) => (
            <li key={node.id}>
              <small>{node.id}</small>
              <span>{node.label}</span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="diagram-fallback">
          <span>Metin diyagramı</span>
          <pre>{source}</pre>
        </div>
      )}
      <details>
        <summary>Mermaid kaynağını gör</summary>
        <pre>{source}</pre>
      </details>
    </figure>
  );
}

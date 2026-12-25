type Props = { eyebrow?: string; title: string; description?: string; action?: React.ReactNode };

export default function PageHeader({ eyebrow = "OVERVIEW", title, description, action }: Props) {
  return (
    <div className="page-header">
      <div><span className="admin-eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action && <div className="page-header-action">{action}</div>}
    </div>
  );
}

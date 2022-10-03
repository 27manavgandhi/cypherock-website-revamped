export interface Props {
  title: string;
  body: string;
  href: string;
}

export default function BasicCard({ title, href, body }: Props) {
  return (
    <div style={{ minWidth: 275 }}>
      <h2 className="text-4xl">{title}</h2>
      <div>{body}</div>
    </div>
  );
}

export function Pending({ message }: { message: string }) {
  return <p role="status" className="text-muted-foreground">{message}</p>;
}

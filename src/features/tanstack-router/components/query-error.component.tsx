import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";

export function QueryError({ message, reset }: { message: string; reset: () => void }) {
  const queryError = useQueryErrorResetBoundary();

  function retry() {
    queryError.reset();
    reset();
  }

  return (
    <div role="alert" className="space-y-3">
      <p>{message}</p>
      <Button type="button" onClick={retry}>Reintentar</Button>
    </div>
  );
}

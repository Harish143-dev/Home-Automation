import { GENERAL_INQUIRIES_EMAIL } from "@/lib/contactDetails";

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
      <p>{message}</p>
      <p className="mt-1">
        Try submitting again or email{" "}
        <a className="font-semibold underline underline-offset-2" href={`mailto:${GENERAL_INQUIRIES_EMAIL}`}>
          {GENERAL_INQUIRIES_EMAIL}
        </a>.
      </p>
    </div>
  );
}

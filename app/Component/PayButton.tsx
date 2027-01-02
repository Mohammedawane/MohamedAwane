/** Card payment: posts to /api/checkout, which redirects to Stripe. */
export default function PayButton({
  course,
  label = "1 450 DH",
  email,
  name,
}: {
  course: string;
  label?: string;
  /** Prefill Stripe's page after the registration form. */
  email?: string;
  name?: string;
}) {
  return (
    <form action="/api/checkout" method="post" className="mt-4">
      <input type="hidden" name="course" value={course} />
      {email && <input type="hidden" name="email" value={email} />}
      {name && <input type="hidden" name="name" value={name} />}
      <button
        type="submit"
        className="w-full rounded-lg bg-amber-500 px-5 py-3.5 font-bold text-white hover:bg-amber-600"
      >
        💳 Payer par carte – {label}
      </button>
    </form>
  );
}

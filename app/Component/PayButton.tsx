/** Card payment: posts to /api/checkout, which redirects to Stripe. */
export default function PayButton({ course }: { course: string }) {
  return (
    <form action="/api/checkout" method="post" className="mt-4">
      <input type="hidden" name="course" value={course} />
      <button
        type="submit"
        className="w-full rounded-lg bg-amber-500 px-5 py-3.5 font-bold text-white hover:bg-amber-600"
      >
        💳 Payer par carte – 1 450 DH
      </button>
    </form>
  );
}

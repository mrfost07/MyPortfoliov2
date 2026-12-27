import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="d-flex flex-column align-items-center justify-content-center text-center tw-px-8 py-120">
      <h1 className="tw-text-15 text-heading tw-mb-4">404</h1>
      <p className="tw-text-2xl fw-medium text-heading tw-mb-2">Page not found</p>
      <p className="tw-text-lg tw-mb-10">Sorry, the page you are looking for does not exist.</p>
      <Link href="/" className="tw-hover-btn bg-black text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white text-uppercase tw-rounded-lg">
        Go to home
        <span className="tw-hover-btn-circle-dot bg-main-two-600"></span>
      </Link>
    </main>
  );
}

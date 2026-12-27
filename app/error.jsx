"use client";

// Shown only if a page fails and there's no cached copy to serve instead.
export default function ErrorPage({ reset }) {
  return (
    <main className="d-flex flex-column align-items-center justify-content-center text-center tw-px-8 py-120">
      <h1 className="tw-text-15 text-heading tw-mb-4">This page didn&rsquo;t load</h1>
      <p className="tw-text-lg tw-mb-10">Something went wrong on our side. Please try again in a moment.</p>
      <button
        type="button"
        onClick={reset}
        className="tw-hover-btn bg-black text-white fw-bold tw-py-4 tw-px-10 d-inline-block hover-text-white text-uppercase tw-rounded-lg"
      >
        Try again
        <span className="tw-hover-btn-circle-dot bg-main-two-600"></span>
      </button>
    </main>
  );
}

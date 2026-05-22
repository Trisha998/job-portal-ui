const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: January 1, 2026</p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Acceptance of Terms</h2>
            <p>
              By accessing or using JobPortal, you agree to be bound by these Terms of Service. If
              you do not agree, please do not use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">User Responsibilities</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate and truthful information in your profile and applications.</li>
              <li>Do not misrepresent your qualifications or identity.</li>
              <li>Do not use the platform for spam, fraud, or any unlawful purpose.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Employer Responsibilities</h2>
            <p>
              Employers must post only genuine job opportunities and comply with applicable
              employment laws. JobPortal reserves the right to remove any listing that violates
              these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Termination</h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate these terms. You
              may delete your account at any time from your profile settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>
              Questions about these terms? Email us at{" "}
              <a href="mailto:legal@jobportal.com" className="text-blue-600 hover:underline">
                legal@jobportal.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Cookie Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: January 1, 2026</p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">What Are Cookies</h2>
            <p>
              Cookies are small text files placed on your device when you visit JobPortal. They help
              us remember your preferences, keep you signed in, and understand how you use our site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">How We Use Cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential cookies</strong> — required for authentication and core site functionality.</li>
              <li><strong>Preference cookies</strong> — remember your theme and display settings.</li>
              <li><strong>Analytics cookies</strong> — help us understand which features are most useful.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Managing Cookies</h2>
            <p>
              You can control or delete cookies through your browser settings. Disabling essential
              cookies may affect your ability to sign in or use certain features.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact Us</h2>
            <p>
              Questions about our cookie practices? Reach us at{" "}
              <a href="mailto:privacy@jobportal.com" className="text-blue-600 hover:underline">
                privacy@jobportal.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;

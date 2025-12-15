const Contact = () => {
  const email = "example@gmail.com";

  return (
    <div className="card max-w-xl mx-auto text-center space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Contact
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        For any questions, feedback, or support inquiries, feel free to reach out via email.
      </p>
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-white font-medium shadow-md hover:shadow-lg transition-all text-sm md:text-base"
      >
        {email}
      </a>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Clicking the email will open your default email client.
      </p>
    </div>
  );
};

export default Contact;

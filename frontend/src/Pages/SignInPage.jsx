import { SignIn } from "@clerk/clerk-react";

const SignInPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Sign in to PSN Travels
        </h2>

        <SignIn
          redirectUrl="/redirect" // send all users to redirect handler page
          appearance={{
            elements: {
              card: "shadow-none p-0",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              formButtonPrimary:
                "bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg",
            },
          }}
        />
      </div>
    </div>
  );
};

export default SignInPage;

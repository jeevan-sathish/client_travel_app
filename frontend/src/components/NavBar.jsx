import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="sticky top-0 z-50 bg-black shadow">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
       
       <div className="flex flex-row justify-center items-center gap-2.5"> 
            <div className="dp w-[50px] h-[50px] bg-white rounded-full">
              <img src="logo.png" alt="PSA" className="rounded-full" />
            </div>
            <Link to="/" className="text-2xl font-bold text-indigo-600">
                PSA Travels
            </Link>
       </div>

     

        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>

        <SignedOut>
          <Link
            to="/sign-in"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Sign In
          </Link>
        </SignedOut>
      </nav>
    </header>
  );
}

export default NavBar;

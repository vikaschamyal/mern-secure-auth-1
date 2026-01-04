import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold">Welcome to Dashboard!</h1>
        <p className="mt-4">You are logged in successfully.</p>
      </div>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 bg-gray-50">
        <Outlet /> 
      </main>
    </div>
  );
}

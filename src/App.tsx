import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { UserForm } from "@/components/users/UserForm";
import { UserTable } from "@/components/users/UserTable";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen bg-background text-foreground py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <UserForm />
          <UserTable />
        </div>
      </main>
    </QueryClientProvider>
  );
}

export default App;

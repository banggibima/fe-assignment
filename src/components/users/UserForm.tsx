import { useState } from "react";
import { useUserMutations } from "@/hooks/useUsers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { addUser } = useUserMutations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUser.mutate({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Add New User</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="sm:w-48"
          />
          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="sm:w-64"
          />
          <Button
            type="submit"
            className="cursor-pointer"
            disabled={addUser.isPending}
          >
            {addUser.isPending ? "Adding..." : "Add User"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

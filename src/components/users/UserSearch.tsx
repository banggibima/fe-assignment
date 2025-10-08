import { Input } from "@/components/ui/input";

export const UserSearch = ({
  filter,
  setFilter,
}: {
  filter: string;
  setFilter: (v: string) => void;
}) => {
  return (
    <Input
      placeholder="Search user by name..."
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className="mb-4 max-w-sm"
    />
  );
};

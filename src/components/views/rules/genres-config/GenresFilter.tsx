"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Filter, RotateCw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { TransitionIcon } from "@/src/components/atoms/TransitionIcon";

type GenreFilterControlsProps = {
  searchParams?: Record<string, string>;
};

export const GenreFilterControls = ({
  searchParams,
}: GenreFilterControlsProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    defaultValues: {
      name: searchParams?.name || "",
      gender: searchParams?.gender || "",
      country_code: searchParams?.country_code || "",
      sort_by: searchParams?.sort_by || "name",
      sort_order: searchParams?.sort_order || "asc",
    },
  });

  const onFilterChange = (newParams: Record<string, string>) => {
    const params = searchParams && new URLSearchParams(searchParams);

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params?.set(key, value);
      } else {
        params?.delete(key);
      }
    });

    startTransition(() => {
      router.replace(`${pathname}?${params?.toString()}`);
    });
  };
  const handleSubmit = form.handleSubmit((values) => {
    onFilterChange({
      ...values,
      page: "1", // Reset to first page when filters change
    });
  });

  const handleReset = () => {
    form.reset({
      name: "",
      gender: "",
      country_code: "",
      sort_by: "name",
      sort_order: "asc",
    });
    onFilterChange({
      name: "",
      gender: "",
      country_code: "",
      sort_by: "name",
      sort_order: "asc",
      page: "1",
    });
  };

  return (
    <div className="flex items-center gap-4 mb-4">
      {/* Search input */}
      <div className="flex-1">
        <Input
          id="name"
          placeholder="Search genres..."
          {...form.register("name")}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
        />
      </div>

      {/* Filter controls in popover */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select
                  onValueChange={(value) => form.setValue("gender", value)}
                  value={form.watch("gender")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All genders" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All genders</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="country_code">Country Code</Label>
                <Input
                  id="country_code"
                  placeholder="Filter by country code"
                  maxLength={2}
                  {...form.register("country_code")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sort_by">Sort By</Label>
                  <Select
                    onValueChange={(value) => form.setValue("sort_by", value)}
                    value={form.watch("sort_by")}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Name</SelectItem>
                      <SelectItem value="gender">Gender</SelectItem>
                      <SelectItem value="country_code">Country Code</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="sort_order">Order</Label>
                  <Select
                    onValueChange={(value) =>
                      form.setValue("sort_order", value)
                    }
                    value={form.watch("sort_order")}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Order" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asc">Ascending</SelectItem>
                      <SelectItem value="desc">Descending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="gap-2"
              >
                <RotateCw className="h-4 w-4" />
                Reset
              </Button>
              <Button type="submit" className="gap-2">
                <TransitionIcon isPending={isPending}>
                  <Send className="h-4 w-4" />
                </TransitionIcon>
                Apply Filters
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
};

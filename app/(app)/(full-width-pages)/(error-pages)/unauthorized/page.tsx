import ErrorComponent from "@/src/components/atoms/ErrorComponent";

export default function UnauthorizedPage() {
  return (
    <ErrorComponent
      error={{
        cause: "Unauthoeized",
        message: "your cannot acces foribeden page",
        name: "420 - Client Error",
      }}
      title="Unauthoeized"
    />
  );
}

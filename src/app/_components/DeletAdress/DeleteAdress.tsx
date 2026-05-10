import { FaTrash } from "react-icons/fa";

export default function DeleteAdress({
  addresId,
  token,
  onDelete,
}: {
  addresId: string;
  token?: string;
  onDelete: (id: string) => void;
}) {
  async function handleDelete() {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this address?",
    );

    if (!isConfirmed) return;
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/addresses/${addresId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            token: token || "",
          },
        },
      );

      if (!response.ok) throw new Error("Failed");
      onDelete(addresId);

      console.log("Deleted successfully");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="w-9 h-9 rounded-lg bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600 flex items-center justify-center transition-colors"
      title="Delete address"
    >
      <FaTrash className="text-sm" />
    </button>
  );
}

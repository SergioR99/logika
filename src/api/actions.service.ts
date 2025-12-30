export async function createAdminAction(data: {
  name: string;
  description: string;
  icon?: File | null;
}) {
 
  const token = document.cookie
        .split("; ")
        .find(row => row.startsWith("token="))
        ?.split("=")[1];

  if (!token) {
    throw new Error("Token no encontrado");
  }

  const url =  "https://dev.api.bekindnetwork.com/api/v1/actions/admin-add";

  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);

  if (data.icon) {
    formData.append("icon", data.icon);
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Error creando acción");
  }

  return res.json();
}
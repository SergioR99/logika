export const formatDate = (isoDate: string) => {
  return new Date(isoDate).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};
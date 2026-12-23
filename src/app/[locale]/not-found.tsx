import { NotFoundMessage } from "@/components/not-found-message";
import { getDictionary } from "@/i18n";

export default function NotFound() {
  return (
    <NotFoundMessage
      copy={{ en: getDictionary("en").notFound, uz: getDictionary("uz").notFound, ru: getDictionary("ru").notFound }}
    />
  );
}

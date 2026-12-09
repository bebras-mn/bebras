import data from "@/content/cms/contact.json";
import { optionalText } from "@/lib/cms";

/**
 * National Bebras organiser (NBO) for Mongolia, as listed by the Bebras
 * community. The details are in src/content/cms/contact.json, which the
 * organiser edits at /admin. Empty fields are not shown.
 */
export const contact: {
  /** Organisation name in Mongolian. */
  organizerMn: string;
  /** Contact person, in Mongolian order (patronymic, then given name). */
  person?: string;
  email?: string;
  phone?: string;
  address?: string;
} = {
  organizerMn: optionalText(data.organizerMn) ?? "«Сорил» тестийн төв",
  person: optionalText(data.person),
  email: optionalText(data.email),
  phone: optionalText(data.phone),
  address: optionalText(data.address),
};

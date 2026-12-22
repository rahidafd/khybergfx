import { getTranslations } from "next-intl/server";
import { services } from "@/lib/services";
import { OrderForm, type OrderFormText } from "./OrderForm";

const KEYS = [
  "head", "required", "name", "phone", "phoneExample", "service", "choose", "quantity",
  "quantityExample", "neededBy", "neededHint", "details", "detailsExample", "submit", "note",
  "ready", "readyLink", "noscript", "noscriptLink", "errName", "errPhone", "errQuantity",
  "errDate", "errBoth", "errCheck",
] as const;

// Server wrapper: reads the messages and hands plain strings to the client
// form (the client provider carries no messages).
export async function OrderDocket() {
  const t = await getTranslations("Form");
  const names = await getTranslations("Services");
  const text = Object.fromEntries(KEYS.map((key) => [key, t(key)])) as OrderFormText;
  // The old form's list: every printing and design service the shop takes orders for.
  const orderable = services.filter((s) => s.group !== "easypaisa");
  const choices = orderable.map((s) => ({
    value: s.waName,
    label: names(`items.${s.slug}.name`),
  }));
  return <OrderForm text={text} choices={choices} helpValue="Please help me choose" />;
}

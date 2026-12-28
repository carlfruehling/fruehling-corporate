import { redirect } from "next/navigation";
import { siteURL } from "@/lib/site";

export default async function ToolPage() {
  redirect((await siteURL("engineering")) + "/");
}

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default function HomePage() {
  const cookieStore = cookies();          // 👈 IMPORTANT
  // const token = cookieStore.get("token")?.value;
let token="";
  if (token) {
    redirect("/dashboard");
  }

  redirect("/login");
}

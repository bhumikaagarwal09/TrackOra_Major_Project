import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/authoptions";
import { DealsProvider } from "@/context/dealscontext";
import SalesPipelineClient from "./salespipelineclient";

export default async function SalesPipelinePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <DealsProvider>
      <SalesPipelineClient />
    </DealsProvider>
  );
}
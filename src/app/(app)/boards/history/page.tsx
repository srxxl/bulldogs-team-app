import { redirect } from "next/navigation";

/** Your weeks now live under the Fitness and Nutrition tiles. */
export default function HistoryPage() {
  redirect("/boards#weeks");
}

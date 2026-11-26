import { createFileRoute } from "@tanstack/react-router";
import { AdminOverview } from "@/components/admin/AdminSections";

export const Route = createFileRoute("/_authenticated/admin/")({ component: AdminOverview });

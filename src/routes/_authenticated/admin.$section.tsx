import { createFileRoute } from "@tanstack/react-router";
import { AdminSectionPage } from "@/components/admin/AdminSections";

export const Route = createFileRoute("/_authenticated/admin/$section")({ component: AdminSectionPage });

declare module "@/muftlo/*" {
  const component: () => import("react").ReactNode;
  export default component;
}
declare module "@/components/admin/AdminLayout" {
  const component: () => import("react").ReactNode;
  export default component;
}
declare module "@/components/admin/AdminSections" {
  export const AdminOverview: () => import("react").ReactNode;
  export const AdminSectionPage: () => import("react").ReactNode;
}
declare module "@/muftlo/SiteContent" {
  export const SiteContentProvider: (props: { children?: import("react").ReactNode }) => import("react").ReactNode;
  export function useSiteContent(): any;
  export function usePageSection(page: string, section: string): any;
}
declare module "@/muftlo/Products/products-data" {
  export interface Product {
    slug: string;
    name: string;
    badge: string;
    tagline: string;
    summary: string;
    tags: string[];
  }
  export const products: Product[];
  export function getProduct(slug: string): Product | undefined;
}

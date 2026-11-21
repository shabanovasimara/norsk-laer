import { createBrowserRouter } from "react-router-dom";

import { AuthLayout } from "@/layouts/AuthLayout";
import { PublicLayout } from "@/layouts/PublicLayout";
import { AboutPage } from "@/modules/about/pages/AboutPage";
import { LoginPage } from "@/modules/auth/pages/LoginPage";
import { RegisterPage } from "@/modules/auth/pages/RegisterPage";
import { ContactPage } from "@/modules/contact/pages/ContactPage";
import { CourseDetailPage } from "@/modules/courses/pages/CourseDetailPage";
import { CoursesPage } from "@/modules/courses/pages/CoursesPage";
import { HomePage } from "@/modules/home/pages/HomePage";
import { MyCollectionPage } from "@/modules/library/pages/MyCollectionPage";
import { PageLoader } from "@/shared/components/PageLoader";
import { AdminRoute, GuestRoute, PrivateRoute } from "./guards/Guards";
import { NotFound } from "./NotFound";

// Admin panel ayrıca chunk kimi yüklənir (adi istifadəçi üçün lazım deyil)
const admin = {
  layout: () => import("@/layouts/AdminLayout").then((m) => ({ Component: m.AdminLayout })),
  dashboard: () =>
    import("@/modules/admin/dashboard/pages/DashboardPage").then((m) => ({ Component: m.DashboardPage })),
  users: () =>
    import("@/modules/admin/users/pages/AdminUsersPage").then((m) => ({ Component: m.AdminUsersPage })),
  courses: () =>
    import("@/modules/admin/courses/pages/AdminCoursesPage").then((m) => ({ Component: m.AdminCoursesPage })),
  courseForm: () =>
    import("@/modules/admin/courses/pages/CourseFormPage").then((m) => ({ Component: m.CourseFormPage })),
  categories: () =>
    import("@/modules/admin/categories/pages/AdminCategoriesPage").then((m) => ({
      Component: m.AdminCategoriesPage,
    })),
  messages: () =>
    import("@/modules/admin/messages/pages/AdminMessagesPage").then((m) => ({ Component: m.AdminMessagesPage })),
  faq: () => import("@/modules/admin/faq/pages/AdminFaqPage").then((m) => ({ Component: m.AdminFaqPage })),
};

export const router = createBrowserRouter([
  {
    Component: PublicLayout,
    HydrateFallback: PageLoader,
    children: [
      { path: "/", Component: HomePage },
      { path: "/about", Component: AboutPage },
      { path: "/contact", Component: ContactPage },
      { path: "/course", Component: CoursesPage },
      { path: "/course/:id", Component: CourseDetailPage },
      {
        Component: PrivateRoute,
        children: [{ path: "/my-collection", Component: MyCollectionPage }],
      },
      { path: "*", Component: NotFound },
    ],
  },
  {
    Component: GuestRoute,
    children: [
      {
        Component: AuthLayout,
        children: [
          { path: "/login", Component: LoginPage },
          { path: "/register", Component: RegisterPage },
        ],
      },
    ],
  },
  {
    path: "/admin",
    Component: AdminRoute,
    HydrateFallback: PageLoader,
    children: [
      {
        lazy: admin.layout,
        children: [
          { index: true, lazy: admin.dashboard, handle: { title: "Dashboard" } },
          { path: "users", lazy: admin.users, handle: { title: "İstifadəçilər" } },
          { path: "courses", lazy: admin.courses, handle: { title: "Kurslar" } },
          { path: "courses/new", lazy: admin.courseForm, handle: { title: "Yeni kurs" } },
          { path: "courses/:id/edit", lazy: admin.courseForm, handle: { title: "Kursu redaktə et" } },
          { path: "categories", lazy: admin.categories, handle: { title: "Kateqoriyalar" } },
          { path: "messages", lazy: admin.messages, handle: { title: "Mesajlar" } },
          { path: "faq", lazy: admin.faq, handle: { title: "FAQ" } },
        ],
      },
    ],
  },
]);

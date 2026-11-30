import { AuthenticatedLayout } from "../components/AuthenticatedLayout";
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RouteErrorBoundary";
import { LandingPage } from "../pages/LandingPage";
import { About } from "../pages/About";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { RegisterPage } from "../pages/RegisterPage";
import { RecuperarSenhaPage } from "../pages/RecuperarSenhaPage";
import { RedefinirSenhaPage } from "../pages/RedefinirSenhaPage";
import { RequireAuth } from "./guards/RequireAuth";
import { DashboardPage } from "../pages/DashboardPage";
import { TasksPage } from "../pages/TasksPage";
import { AnalyticsPage } from "../pages/AnalyticsPage";

const routeConfig = [
    {
        element: <PublicLayout />,
        errorElement: <RouteErrorBoundary />,
        children: [
            { path: '/', element: <LandingPage /> },
            { path: '/login', element: <LoginPage /> },
            { path: '/about', element: <About /> },
            { path: '/cadastro', element: <RegisterPage /> },
            { path: '/recuperar-senha', element: <RecuperarSenhaPage /> },
            { path: '/redefinir-senha', element: <RedefinirSenhaPage /> },
            { path: '/*', element: <NotFoundPage /> },
        ],
    },
    {
        element: <RequireAuth />,
        errorElement: <RouteErrorBoundary />,
        children: [
            {
                element: <AuthenticatedLayout />,
                children: [
                    { path: '/dashboard', element: <DashboardPage /> },
                    { path: '/tasks', element: <TasksPage /> },
                    { path: '/analytics', element: <AnalyticsPage /> },
                ],
            },
        ],
    },
]

export { routeConfig }
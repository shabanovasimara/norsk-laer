import { Outlet } from "react-router-dom";
import { Logo } from "@/shared/components/Logo";

export function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col p-6 md:p-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-brand text-white lg:flex lg:flex-col lg:justify-end lg:p-12">
        <div aria-hidden className="absolute inset-0 grid grid-cols-4 gap-6 p-10 text-6xl opacity-15">
          {["⛷️", "🏔️", "🐟", "☕", "🚆", "❄️", "🏠", "📚", "👋", "🌌", "🧀", "🛶"].map((e) => (
            <span key={e} className="flex items-center justify-center">
              {e}
            </span>
          ))}
        </div>
        <div className="relative">
          <p className="text-4xl font-bold">Hei! 👋</p>
          <p className="mt-3 max-w-md text-lg text-white/85">
            Norveç dilini şəkillərlə, səslə və addım-addım kurslarla öyrən. A1-dən C1-ə qədər.
          </p>
        </div>
      </div>
    </div>
  );
}

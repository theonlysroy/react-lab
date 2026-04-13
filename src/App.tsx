import { Route } from "react-router"
import { Routes } from "react-router"
import { BrowserRouter } from "react-router"
import { Index } from "@/pages/Index"
import { routes } from "@/lib/routes"
import { Common } from "@/layouts/Common"

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Index />} />
        <Route element={<Common />}>
          {routes.map((r) => (
            <Route key={r.label} path={r.path} element={<r.component />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { useEffect } from "react";
import { Layout } from "./components/Layout";
import { useHashRoute } from "./lib/router";
import { StoreProvider } from "./lib/store";
import { Atlas } from "./views/Atlas";
import { Home } from "./views/Home";
import { Identificacion } from "./views/Identificacion";
import { Library } from "./views/Library";
import { Practicar } from "./views/Practicar";
import { ProgressView } from "./views/ProgressView";
import { QuizView } from "./views/Quiz";
import { ReviewView } from "./views/Review";
import { Simulacro } from "./views/Simulacro";
import { SystemDetail } from "./views/SystemDetail";
import { Systems } from "./views/Systems";
import { Unidad } from "./views/Unidad";
import { Unidades } from "./views/Unidades";

function Router() {
  const route = useHashRoute();
  const parts = route.split("/").filter(Boolean);
  const section = parts[0] ?? "inicio";
  const param = parts[1] ? decodeURIComponent(parts[1]) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  let view;
  switch (section) {
    case "sistemas":
      view = <Systems />;
      break;
    case "sistema":
      view = <SystemDetail id={param ?? ""} />;
      break;
    case "unidades":
      view = <Unidades />;
      break;
    case "unidad":
      view = <Unidad id={param ?? ""} />;
      break;
    case "atlas":
      view = <Atlas />;
      break;
    case "practicar":
      view = <Practicar />;
      break;
    case "simulacro":
      view = <Simulacro />;
      break;
    case "identificacion":
      view = <Identificacion />;
      break;
    case "quiz":
      view = <QuizView key={param ?? "mixto"} target={param ?? "mixto"} />;
      break;
    case "repaso":
      view = <ReviewView key={param ?? "todo"} systemId={param} />;
      break;
    case "progreso":
      view = <ProgressView />;
      break;
    case "biblioteca":
      view = <Library />;
      break;
    case "inicio":
    default:
      view = <Home />;
      break;
  }

  return <Layout active={section}>{view}</Layout>;
}

export default function App() {
  return (
    <StoreProvider>
      <Router />
    </StoreProvider>
  );
}

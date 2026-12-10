import "./styles.css";
import "leaflet/dist/leaflet.css";
import type { Metadata } from "next";
import AccountNav from "./account-nav";
import PwaRegister from "./pwa-register";
import PullToRefresh from "./pull-to-refresh";
import PushRegister from "./push-register";
import PermissionPrompt from "./permission-prompt";
export const metadata:Metadata={title:"Harpa & Palavra",description:"Leitura bíblica e repertório autorizado",manifest:"/manifest.webmanifest",icons:{icon:"/images/harpa-palavra-app-icon.png",apple:"/images/harpa-palavra-app-icon.png"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body><PwaRegister/><PushRegister/><PermissionPrompt/><header><a className="brand" href="/"><img src="/images/harpa-palavra-app-icon.png" alt=""/>Harpa &amp; Palavra</a><nav><a className="hymns-header-link" href="/hinos">Hinos</a><a className="bible-header-link" href="/biblia">Bíblia</a><a className="study-header-link" href="/estudo">Meu Estudo Bíblico</a><a className="discipleship-header-link" href="/discipulado">Discipulado</a><a className="conversation-header-link" href="/conversando-com-deus" aria-label="Conversando com Deus">Conversando com Deus</a><AccountNav/></nav></header><PullToRefresh><main>{children}</main></PullToRefresh><footer>Conteúdo exibido somente quando autorizado e devidamente creditado.</footer></body></html>}

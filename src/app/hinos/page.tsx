import HymnsClient from "./hymns-client";
import HymnsOfflineDownload from "./offline-download";
export default function Hymns(){return <section><p className="eyebrow">REPERTÓRIO</p><h1>Hinos</h1><p>Pesquise e abra cada hino na fonte musical correspondente.</p><HymnsOfflineDownload/><HymnsClient/></section>}

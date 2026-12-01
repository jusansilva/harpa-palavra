"use client";
import { TouchEvent,useRef,useState } from "react";

const threshold=72;
export default function PullToRefresh({children}:{children:React.ReactNode}){
 const start=useRef<number|null>(null),distance=useRef(0),[visibleDistance,setVisibleDistance]=useState(0);
 function reset(){start.current=null;distance.current=0;setVisibleDistance(0)}
 function down(event:TouchEvent){if(window.scrollY<=0&&event.touches.length===1)start.current=event.touches[0].clientY}
 function move(event:TouchEvent){if(start.current===null)return;const next=Math.min(96,Math.max(0,event.touches[0].clientY-start.current));if(next<=0)return;event.preventDefault();distance.current=next;setVisibleDistance(next)}
 function up(){const shouldReload=distance.current>=threshold;reset();if(shouldReload)window.location.reload()}
 return <div className="pull-to-refresh" onTouchStart={down} onTouchMove={move} onTouchEnd={up} onTouchCancel={reset}><div className="pull-indicator" style={{height:visibleDistance,opacity:Math.min(1,visibleDistance/48)}} aria-live="polite">{visibleDistance>=threshold?"Solte para atualizar":"Puxe para atualizar"}</div>{children}</div>
}

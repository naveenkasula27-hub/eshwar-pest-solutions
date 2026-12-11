import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ServiceCard from "./ServiceCard";
export default function ServiceCarousel({ services }) {
 const track=useRef(null);const [position,setPosition]=useState({start:true,end:false});
 const update=()=>{const el=track.current;setPosition({start:el.scrollLeft<8,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-8})};
 const move=(direction)=>{const el=track.current;const slide=el.firstElementChild;el.scrollBy({left:direction*(slide.getBoundingClientRect().width+24),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 return <section aria-label="Service carousel" aria-roledescription="carousel"><div ref={track} onScroll={update} className="carousel-track" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>
 {services.map((service,i)=><div className="carousel-slide" key={service.slug} role="group" aria-label={`${i+1} of ${services.length}`}><ServiceCard service={service}/></div>)}
 </div><div className="carousel-controls"><span className="text-ink/65">{services.length} services · Swipe or use the arrows to explore</span><div className="flex gap-3"><button aria-label="Previous services" disabled={position.start} onClick={()=>move(-1)}><ArrowLeft size={20}/></button><button aria-label="Next services" disabled={position.end} onClick={()=>move(1)}><ArrowRight size={20}/></button></div></div></section>;
}

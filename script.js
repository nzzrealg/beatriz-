const container = document.getElementById("container");
function heart(t){
    const x = 16 * Math.pow(Math.sin(t),3);
    const y =
    13 * Math.cos(t)
    -5 * Math.cos(2*t)
    -2 *Math.cos(4*t)
    -Math.cos(4*t);
    return {x,y};
}
const total = 120;
for(let i=0;i<total;i++){
    const t = (i/total)*(Math.PI*2);
    const p = heart(t);
    const span = document.createElement("span");
    span.className="word";
    span.textContent="I🎔U Beatriz";
span.style.left=(p.x*11+200)+"px";
span.style.top=(-p.y*11+200)+"px";
span.style.animationDelay=(i*0.05)+"s";
container.appendChild(span);

}
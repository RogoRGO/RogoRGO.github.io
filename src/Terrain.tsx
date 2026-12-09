import { useEffect, useRef } from 'react'

/** Project a procedural height field into an isometric wireframe. */
export function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const scale = Math.min(w * .222, h * .31)
      const peak = (x:number,y:number) => {
        const hill = (cx:number,cy:number,s:number,a:number) => a * Math.exp(-((x-cx)**2+(y-cy)**2)/s)
        const z = hill(.18,-.21,.17,1.30)+hill(-.46,.06,.12,.67)+hill(.48,.33,.10,.55)
        return z + Math.sin(14*x+4*y)*Math.cos(11*y)*.058*Math.min(z,1)
      }
      const point = (x:number,y:number) => [w*.5+(x-y)*scale, h*.61+(x+y)*scale*.44-peak(x,y)*scale*1.52]
      const n=48
      for(let j=0;j<n;j++) {
        const y=-1+2*j/n, yy=y+2/n
        for(let i=0;i<n;i++) {
          const x=-1+2*i/n, xx=x+2/n
          const height=peak(x,y), shade=Math.min(height,1)
          const shape=[point(x,y),point(xx,y),point(xx,yy),point(x,yy)]
          ctx.beginPath()
          shape.forEach(([px,py],k)=>k===0?ctx.moveTo(px,py):ctx.lineTo(px,py))
          ctx.closePath()
          ctx.fillStyle='rgb('+Math.round(11+shade*12)+','+Math.round(23+shade*47)+','+Math.round(24+shade*28)+')'
          ctx.fill()
          ctx.strokeStyle='rgba('+Math.round(76+shade*99)+','+Math.round(149+shade*96)+','+Math.round(127+shade*47)+','+(.31+.62*shade)+')'
          ctx.lineWidth=.68; ctx.stroke()
        }
      }
    }
    const observer = new ResizeObserver(draw)
    observer.observe(canvas); draw()
    return () => observer.disconnect()
  },[])
  return <canvas ref={ref} aria-hidden="true"/>
}

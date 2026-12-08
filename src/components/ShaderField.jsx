import { useEffect, useRef } from 'react'

// A full-bleed WebGL fragment shader: domain-warped noise in the site's cyan, violet and red, with a soft glow
// that follows the pointer. Rendered below device resolution, paused off screen and in background tabs, and drawn
// once (still) for visitors who prefer reduced motion. Falls back to the CSS gradient on the canvas if WebGL fails.
const vertexSource = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const fragmentSource = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerOn;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 m = (uPointer * uRes - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.035;

  // the pointer bends the field around it
  float md = length(p - m);
  p += (p - m) * 0.12 * exp(-md * 4.0) * uPointerOn;

  vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t)), fbm(p * 1.6 + vec2(5.2, -t)));
  vec2 r = vec2(fbm(p * 1.6 + 3.0 * q + vec2(1.7, 9.2) + t * 0.6), fbm(p * 1.6 + 3.0 * q + vec2(8.3, 2.8) - t * 0.4));
  float f = fbm(p * 1.6 + 3.2 * r);

  vec3 base = vec3(0.027, 0.035, 0.055);
  vec3 cyan = vec3(0.12, 0.45, 0.55);
  vec3 violet = vec3(0.30, 0.22, 0.55);
  vec3 ember = vec3(0.62, 0.20, 0.13);

  vec3 col = base;
  col = mix(col, cyan, smoothstep(0.35, 0.95, f) * 0.55);
  col = mix(col, violet, smoothstep(0.2, 0.9, length(q)) * 0.32);
  col = mix(col, ember, smoothstep(0.62, 1.0, r.x) * 0.22);

  // fine contour lines through the field
  float lines = abs(fract(f * 9.0) - 0.5);
  col += vec3(0.25, 0.55, 0.62) * smoothstep(0.035, 0.0, lines) * 0.05;

  // the pointer's light
  col += vec3(0.20, 0.55, 0.65) * exp(-md * 5.5) * 0.22 * uPointerOn;

  // keep the left side and the foot dark, where the words sit
  float shade = smoothstep(0.0, 0.62, uv.x) * smoothstep(0.0, 0.35, uv.y);
  col = mix(base * 0.9, col, 0.35 + 0.65 * shade);
  col *= 1.0 - 0.35 * length(uv - vec2(0.68, 0.55));

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
  return shader
}

function ShaderField({ pointer }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return undefined

    let program
    try {
      program = gl.createProgram()
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource))
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource))
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
    } catch {
      return undefined
    }

    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(program, 'uRes')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uPointer = gl.getUniformLocation(program, 'uPointer')
    const uPointerOn = gl.getUniformLocation(program, 'uPointerOn')

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = true
    let pointerOn = 0
    const smooth = { x: 0.7, y: 0.55 }
    const start = performance.now()

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2) * (canvas.clientWidth < 760 ? 0.5 : 0.6)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const draw = (now) => {
      const target = pointer.current
      smooth.x += (target.x - smooth.x) * 0.06
      smooth.y += (target.y - smooth.y) * 0.06
      pointerOn += ((target.active ? 1 : 0) - pointerOn) * 0.05
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, motion.matches ? 12.0 : (now - start) / 1000)
      gl.uniform2f(uPointer, smooth.x, 1 - smooth.y)
      gl.uniform1f(uPointerOn, pointerOn)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    const sizeObserver = new ResizeObserver(() => { resize(); restart() })
    const viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart() })
    sizeObserver.observe(canvas)
    viewObserver.observe(canvas)
    document.addEventListener('visibilitychange', restart)
    motion.addEventListener('change', restart)
    resize()
    restart()

    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      document.removeEventListener('visibilitychange', restart)
      motion.removeEventListener('change', restart)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [pointer])

  return <canvas ref={canvasRef} className="hero-shader" aria-hidden="true" />
}

export default ShaderField

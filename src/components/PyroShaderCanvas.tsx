import React, { useEffect, useRef } from 'react';

export const PyroShaderCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function syncSize() {
      if (!canvas) return;
      // Render atmospheric noise at 0.55x resolution for 70% lighter mobile/desktop GPU load
      const scale = 0.55;
      const w = Math.max(320, Math.floor((canvas.clientWidth || 1280) * scale));
      const h = Math.max(240, Math.floor((canvas.clientHeight || 720) * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncSize);
      ro.observe(canvas);
    }
    syncSize();

    const gl =
      (canvas.getContext('webgl', { powerPreference: 'low-power', antialias: false }) as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return () => ro?.disconnect();
    }

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    float t = u_time * 0.45;
    vec2 mouseNorm = (u_mouse.xy / u_resolution.xy) * 0.4;

    float n1 = snoise(p * 1.8 + vec2(0.0, -t * 0.8) + mouseNorm);
    float n2 = snoise(p * 3.5 + vec2(n1 * 0.5, -t * 1.2));
    float n3 = snoise(p * 7.0 + vec2(-t * 0.4, n2 * 0.3));

    float flameIntensity = smoothstep(-0.6, 1.2, n1 * 0.5 + n2 * 0.35 + n3 * 0.2 - (p.y * 0.5));

    vec3 darkVoid = vec3(0.04, 0.045, 0.07);
    vec3 deepRed = vec3(0.85, 0.04, 0.08);
    vec3 hotAmber = vec3(1.0, 0.42, 0.08);
    vec3 sparkGold = vec3(1.0, 0.88, 0.45);

    vec3 color = darkVoid;
    color = mix(color, deepRed * 0.65, smoothstep(0.15, 0.7, flameIntensity));
    color = mix(color, hotAmber * 0.85, smoothstep(0.45, 0.95, flameIntensity));
    color = mix(color, sparkGold, smoothstep(0.85, 1.15, flameIntensity));

    float vignette = 1.0 - length(uv - 0.5) * 0.85;
    vignette = clamp(vignette, 0.0, 1.0);

    gl_FragColor = vec4(color * vignette, 0.9);
}`;

    function compileShader(type: number, src: string) {
      const s = gl!.createShader(type);
      if (!s) return null;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }

    const prog = gl.createProgram();
    if (!prog) return () => ro?.disconnect();
    const vertShader = compileShader(gl.VERTEX_SHADER, vs);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!vertShader || !fragShader) return () => ro?.disconnect();

    gl.attachShader(prog, vertShader);
    gl.attachShader(prog, fragShader);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameId = 0;
    let isVisible = true;
    let isTabActive = typeof document !== 'undefined' ? !document.hidden : true;

    const drawFrame = (t: number) => {
      if (typeof ResizeObserver === 'undefined') syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const render = (t: number) => {
      drawFrame(t);
      if (!prefersReducedMotion && isVisible && isTabActive) {
        frameId = requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const startLoop = () => {
      if (!frameId && !prefersReducedMotion && isVisible && isTabActive) {
        frameId = requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.01 }
      );
      io.observe(canvas);
    }

    const handleVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    if (prefersReducedMotion) {
      drawFrame(1000);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      io?.disconnect();
      ro?.disconnect();
    };
  }, []);

  return (
    <div
      className="absolute inset-0 w-full h-full opacity-80 pointer-events-none"
      style={{ display: 'block' }}
    >
      <canvas
        ref={canvasRef}
        id="shader-canvas-ANIMATION_11"
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  );
};

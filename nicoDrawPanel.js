var nicoModuleApi = (function(){
'use strict';
try{ if(window.__nicoPanelHost && typeof window.__nicoPanelHost.destroy === 'function'){ window.__nicoPanelHost.destroy(); } }catch(e){}
try{console.log('%c[Nico-Draw-Panel] v1.49.0 已加载：搜索结果并行补原唱源（周杰倫等网易云无版权的歌能搜到原唱并出 320k 整首直链）+ 相关度重排 + 分页去重 + 本地解灰 + 静音保活 + 弹幕逐帧同步','color:#818cf8;font-weight:bold');}catch(e){}

var CSS_ID='Nico-Draw-Style', PANEL_ID='Nico-Draw-Panel';

var CSS = `
/* ===== v1.51.0  mono UI v2 : 自算黑白 / banner 160 / 一体化控制台 / 封面舞台 / 组件面板风 ===== */
#Nico-Draw-Panel{--m-fg:#0b0b0c;--m-bg:#fff;--m-sub:#71717a;--m-line:#ececef;--m-fill:#f4f4f5;--m-panel:#fafafa;--m-ink:#0a0a0a;--m-on-ink:#fff;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","Helvetica Neue","PingFang SC",sans-serif!important;-webkit-font-smoothing:antialiased;}
#Nico-Draw-Panel *,#Nico-Draw-Panel *::before,#Nico-Draw-Panel *::after{box-sizing:border-box;}
#Nico-Draw-Panel .nico-p-in{padding:0!important;background:var(--m-bg,#fff)!important;}
#Nico-Draw-Panel .nico-mono-app{background:var(--m-bg,#fff);}
#Nico-Draw-Panel{--nico-ig-h:48px;}
#Nico-Draw-Panel .nico-ig-bar{position:relative;z-index:2;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;height:var(--nico-ig-h);padding:0 14px 0 16px!important;box-sizing:border-box!important;background:linear-gradient(180deg,#0f0f11 0%,#131316 100%);}
#Nico-Draw-Panel .nico-ig-l{display:flex!important;align-items:center!important;gap:5px!important;min-width:0!important;flex:1 1 auto!important;}
#Nico-Draw-Panel .nico-ig-bar .nico-ig-id:empty::before{color:#fff!important;content:"@"!important;font-weight:700!important;}
#Nico-Draw-Panel .nico-ig-bar .nico-ig-id{font-size:17px!important;font-weight:700!important;letter-spacing:-.4px!important;line-height:1.1!important;max-width:60%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;cursor:pointer!important;color:#fff!important;text-shadow:0 1px 4px rgba(0,0,0,.5)!important;}
#Nico-Draw-Panel .nico-ig-cv{width:14px!important;height:14px!important;flex:0 0 auto!important;color:#fff;opacity:.94;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45));}
#Nico-Draw-Panel .nico-ig-dot{width:7px!important;height:7px!important;border-radius:50%!important;background:#ff3040!important;flex:0 0 auto!important;margin-left:2px!important;transition:opacity .2s ease;}
#Nico-Draw-Panel .nico-ig-dot.off{opacity:0!important;}
#Nico-Draw-Panel .nico-ig-r{display:flex!important;align-items:center!important;gap:13px!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-ig-btn{width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;border:0!important;background:transparent!important;color:#fff!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45));display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;-webkit-tap-highlight-color:transparent!important;touch-action:manipulation!important;transition:transform .12s ease,opacity .12s ease;}
#Nico-Draw-Panel .nico-ig-btn svg{width:22px!important;height:22px!important;display:block!important;}
#Nico-Draw-Panel .nico-ig-btn:active{transform:scale(.88)!important;opacity:.55!important;}
#Nico-Draw-Panel.nico-has-cover .nico-ig-bar{background:linear-gradient(to bottom,rgba(0,0,0,.38) 0%,rgba(0,0,0,.14) 62%,rgba(0,0,0,0) 100%)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-ig-bar .nico-ig-id{color:#fff!important;text-shadow:0 1px 4px rgba(0,0,0,.5)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-ig-bar .nico-ig-id:empty::before{color:rgba(255,255,255,.88)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-ig-cv{color:#fff;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5));}
#Nico-Draw-Panel.nico-has-cover .nico-ig-btn{color:#fff!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5));}
#Nico-Draw-Panel .nico-mono-banner{position:relative;height:66px!important;background:radial-gradient(circle at 18% 22%,rgba(255,255,255,.16),transparent 52%),radial-gradient(circle at 84% 16%,rgba(255,255,255,.08),transparent 46%),linear-gradient(155deg,#101012 0%,#26262a 58%,#09090b 100%)!important;background-size:cover!important;background-position:center!important;cursor:pointer;overflow:visible!important;}
#Nico-Draw-Panel .nico-cover-in{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover!important;opacity:0;transition:opacity .25s;}
#Nico-Draw-Panel .nico-mono-banner.has-cover .nico-cover-in{opacity:1;}
#Nico-Draw-Panel .nico-mono-banner::after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(255,255,255,0) 56%,var(--m-bg,#fff) 100%);pointer-events:none;}
#Nico-Draw-Panel .nico-theme-btn{position:absolute!important;right:12px!important;top:12px!important;transform:none!important;width:30px!important;height:30px!important;border-radius:50%!important;border:0!important;background:rgba(0,0,0,.34)!important;backdrop-filter:blur(12px)!important;-webkit-backdrop-filter:blur(12px)!important;display:flex!important;align-items:center!important;justify-content:center!important;opacity:.95!important;padding:0!important;z-index:6!important;cursor:pointer;transition:background .2s,transform .15s;}
#Nico-Draw-Panel .nico-theme-btn:hover{background:rgba(0,0,0,.5)!important;}
#Nico-Draw-Panel .nico-theme-btn:active{transform:scale(.9)!important;}
#Nico-Draw-Panel .nico-theme-btn svg{width:16px!important;height:16px!important;fill:rgba(255,255,255,.95)!important;color:rgba(255,255,255,.95)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-theme-btn{background:rgba(255,255,255,.18)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-theme-btn:hover{background:rgba(255,255,255,.28)!important;}
#Nico-Draw-Panel .nico-mono-profile{position:relative;z-index:2;margin-top:-38px;padding:0 20px 16px;}
#Nico-Draw-Panel .nico-hdr{display:flex!important;align-items:flex-end!important;gap:16px!important;padding:0!important;margin:0!important;border:0!important;flex-shrink:0;}
#Nico-Draw-Panel .nico-av-bx{width:76px!important;height:76px!important;min-width:76px!important;flex:0 0 76px!important;border-radius:50%!important;padding:2.5px!important;box-sizing:border-box!important;border:0!important;outline:0!important;background:rgba(255,255,255,.14)!important;backdrop-filter:blur(16px) saturate(160%)!important;-webkit-backdrop-filter:blur(16px) saturate(160%)!important;box-shadow:0 6px 18px -8px rgba(0,0,0,.24)!important;cursor:pointer;}
#Nico-Draw-Panel .nico-av-in{width:100%!important;height:100%!important;border-radius:50%!important;border:0!important;outline:0!important;object-fit:cover!important;background:transparent!important;display:block;}
#Nico-Draw-Panel .nico-stats{display:flex!important;flex:1!important;justify-content:space-around!important;gap:6px!important;padding:0 2px 6px!important;text-align:center!important;}
#Nico-Draw-Panel .nico-st-it{display:flex!important;flex-direction:column!important;align-items:center!important;gap:1px!important;flex:1!important;min-width:0;}
#Nico-Draw-Panel .nico-st-v{font-size:16px!important;font-weight:600!important;line-height:1.2!important;letter-spacing:-.3px!important;color:var(--m-fg,#0b0b0c)!important;font-variant-numeric:tabular-nums!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}
#Nico-Draw-Panel .nico-st-l{font-size:11px!important;font-weight:400!important;letter-spacing:0!important;color:var(--m-sub,#71717a)!important;opacity:1!important;margin-top:2px!important;}
#Nico-Draw-Panel .nico-bio{padding:0!important;font-size:13px!important;line-height:1.4!important;margin-top:12px!important;}
#Nico-Draw-Panel .nico-idrow{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin:0 0 12px!important;}
#Nico-Draw-Panel .nico-ident{min-width:0!important;flex:1!important;display:flex!important;flex-direction:column!important;gap:1px!important;}
#Nico-Draw-Panel .nico-name-row{display:flex!important;align-items:center!important;gap:5px!important;min-width:0!important;}
#Nico-Draw-Panel .nico-nav-txt{font-size:16px!important;font-weight:600!important;letter-spacing:-.25px!important;color:var(--m-fg,#0b0b0c)!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-verified{width:15px!important;height:15px!important;flex:0 0 15px!important;color:var(--m-fg,#0b0b0c)!important;opacity:.9!important;}
#Nico-Draw-Panel .nico-handle-row{display:flex!important;align-items:center!important;gap:4px!important;min-width:0!important;font-size:12px!important;line-height:1.35!important;color:var(--m-sub,#71717a)!important;margin-top:2px!important;}
#Nico-Draw-Panel .nico-b-id{background:transparent!important;border:0!important;padding:0!important;border-radius:0!important;font-size:12px!important;font-weight:400!important;color:var(--m-sub,#71717a)!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-ed{outline:none!important;transition:box-shadow .15s,color .15s!important;}
#Nico-Draw-Panel .nico-ed:hover{box-shadow:0 0 0 1px var(--m-line,#ececef)!important;border-radius:4px!important;}
#Nico-Draw-Panel .nico-ed[contenteditable="true"]{box-shadow:0 0 0 1.5px var(--m-fg,#0b0b0c)!important;border-radius:4px!important;caret-color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-sign{font-size:12px!important;color:var(--m-sub,#71717a)!important;max-width:62%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-sep{color:var(--m-sub,#71717a)!important;opacity:.6!important;font-size:12px!important;}
#Nico-Draw-Panel .nico-follow-btn{flex:0 0 auto!important;height:32px!important;min-width:56px!important;padding:0 16px!important;border-radius:999px!important;border:1px solid var(--m-ink,#0a0a0a)!important;background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;font-size:12px!important;font-weight:500!important;letter-spacing:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;cursor:pointer!important;opacity:1!important;box-shadow:none!important;transition:opacity .18s,transform .18s;}
#Nico-Draw-Panel .nico-follow-btn:hover{opacity:.88!important;}
#Nico-Draw-Panel .nico-follow-btn:active{transform:scale(.95)!important;}
#Nico-Draw-Panel .nico-follow-btn svg{width:13px!important;height:13px!important;fill:currentColor!important;color:currentColor!important;flex:0 0 13px;}
#Nico-Draw-Panel .nico-mono-console{border:1px solid var(--m-line,#ececef)!important;background:var(--m-fill,#f4f4f5)!important;border-radius:14px!important;overflow:hidden!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-src{display:block!important;padding:0!important;margin:0!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar{flex:1!important;width:100%!important;min-width:0!important;display:flex!important;align-items:center!important;gap:8px!important;height:42px!important;padding:0 8px 0 13px!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;border-bottom:1px solid var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar:focus-within{box-shadow:none!important;}
#Nico-Draw-Panel .nico-ne-bar-ico{width:14px!important;height:14px!important;flex:0 0 14px!important;color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-m-src .nico-ne-bar input,#Nico-Draw-Panel #nico-mu-search-in{flex:1!important;min-width:0!important;height:100%!important;background:transparent!important;border:0!important;border-radius:0!important;padding:0!important;font-size:12px!important;color:var(--m-fg,#0b0b0c)!important;outline:none!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-ne-bar input::placeholder{color:#a1a1aa!important;opacity:1!important;}
#Nico-Draw-Panel .nico-m-src .nico-ne-go{flex:0 0 auto!important;height:26px!important;min-width:auto!important;padding:0 12px!important;border:0!important;border-radius:7px!important;background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;font-size:11px!important;font-weight:600!important;letter-spacing:0!important;line-height:1!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;overflow:visible!important;}
#Nico-Draw-Panel .nico-m-src .nico-ne-go:active{transform:scale(.94)!important;}
#Nico-Draw-Panel .nico-m-src .nico-m-artist{display:none!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id{display:flex!important;flex-wrap:wrap!important;gap:6px!important;padding:6px!important;margin:0!important;border:0!important;align-items:center!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button{flex:1 1 0!important;height:32px!important;min-width:0!important;padding:0 8px!important;border:1px solid transparent!important;border-radius:9px!important;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;font-size:12px!important;font-weight:500!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;cursor:pointer!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;box-shadow:0 1px 2px rgba(0,0,0,.05)!important;transition:transform .16s,opacity .16s;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button:active{transform:scale(.97)!important;opacity:.85!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button svg{width:14px!important;height:14px!important;fill:currentColor!important;flex:0 0 14px;}
#Nico-Draw-Panel .nico-m-id-status{flex:1 1 100%;display:block;font-size:10px!important;line-height:1.35!important;color:var(--m-sub,#71717a)!important;opacity:1!important;text-align:center!important;margin:1px 0 0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-m-id button{background:rgba(255,255,255,.06)!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-m-tabs{display:flex!important;align-items:center!important;gap:6px!important;margin:10px 0 0!important;padding:0!important;border:0!important;}
#Nico-Draw-Panel .nico-m-tab{height:28px!important;padding:0 14px!important;border:1px solid transparent!important;border-radius:999px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-sub,#71717a)!important;font-size:12px!important;font-weight:500!important;letter-spacing:0!important;opacity:1!important;cursor:pointer!important;transition:background .2s,color .2s,transform .16s;}
#Nico-Draw-Panel .nico-m-tab.on{background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;border-color:var(--m-ink,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-m-tab:active{transform:scale(.95)!important;}
#Nico-Draw-Panel .nico-m-tabs .nico-m-id-status{flex:0 1 auto!important;margin-left:auto!important;text-align:right!important;font-size:10px!important;color:var(--m-sub,#71717a)!important;opacity:.9!important;white-space:nowrap!important;}
#Nico-Draw-Panel .nico-hlt{display:none!important;}
#Nico-Draw-Panel .nico-m-box{border:0!important;border-top:1px solid var(--m-line,#ececef)!important;border-radius:0!important;background:var(--m-bg,#fff)!important;padding:12px 20px 14px!important;margin:14px 0 0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-mono-post-top{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;margin:0 0 10px!important;}
#Nico-Draw-Panel .nico-mono-live{display:flex!important;align-items:center!important;gap:7px!important;font-size:12px!important;font-weight:500!important;letter-spacing:0!important;text-transform:none!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-mono-dot{width:6px!important;height:6px!important;border-radius:50%!important;background:var(--m-line,#d4d4d8)!important;transition:background .2s!important;}
#Nico-Draw-Panel .nico-mono-dot.on{background:var(--m-fg,#0a0a0a)!important;animation:nicoMonoPulse 1.5s ease-in-out infinite!important;}
@keyframes nicoMonoPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.85);}}
#Nico-Draw-Panel .nico-m-tmr{display:flex!important;align-items:center!important;gap:4px!important;font-size:11px!important;font-weight:400!important;color:var(--m-sub,#71717a)!important;margin:0!important;letter-spacing:.2px!important;}
#Nico-Draw-Panel .nico-m-tmr input{width:34px!important;height:24px!important;padding:0!important;border:1px solid var(--m-line,#ececef)!important;border-radius:7px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11px!important;font-weight:500!important;text-align:center!important;outline:none!important;}
#Nico-Draw-Panel .nico-m-tmr input:focus{border-color:var(--m-fg,#0b0b0c)!important;background:var(--m-bg,#fff)!important;}
#Nico-Draw-Panel .nico-m-tmr button{height:24px!important;padding:0 9px!important;border:1px solid var(--m-line,#ececef)!important;border-radius:7px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:9.5px!important;font-weight:600!important;letter-spacing:.4px!important;cursor:pointer!important;transition:opacity .18s;}
#Nico-Draw-Panel .nico-m-tmr button.on{background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;border-color:var(--m-ink,#0a0a0a)!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-mono-stage{position:relative!important;width:100%!important;aspect-ratio:16/11!important;min-height:196px!important;border-radius:16px!important;overflow:hidden!important;background:linear-gradient(155deg,#1c1c1e 0%,#09090b 100%)!important;border:1px solid var(--m-line,rgba(0,0,0,.08))!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;padding:14px 16px!important;margin:0 0 14px!important;}
#Nico-Draw-Panel .nico-stage-cover{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;opacity:0;transition:opacity .32s ease;z-index:0;}
#Nico-Draw-Panel .nico-mono-stage.has-cover .nico-stage-cover{opacity:1;}
#Nico-Draw-Panel .nico-mono-stage::before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.06) 0%,rgba(0,0,0,.22) 48%,rgba(0,0,0,.84) 100%);pointer-events:none;z-index:1;}
#Nico-Draw-Panel .nico-mono-disc{position:absolute!important;top:12px!important;right:12px!important;width:30px!important;height:30px!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.32)!important;background:rgba(10,10,10,.32)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;display:flex!important;align-items:center!important;justify-content:center!important;color:#fff!important;z-index:3!important;transition:opacity .2s;}
#Nico-Draw-Panel .nico-mono-stage.has-cover .nico-mono-disc{opacity:0!important;}
#Nico-Draw-Panel .nico-mono-disc svg{width:16px!important;height:16px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.5!important;}
#Nico-Draw-Panel .nico-mono-meta{position:relative!important;z-index:3!important;padding:0!important;background:none!important;}
#Nico-Draw-Panel .nico-m-inf{padding:0!important;margin:0!important;border:0!important;display:block!important;}
#Nico-Draw-Panel .nico-m-tit{font-size:18px!important;font-weight:600!important;letter-spacing:-.3px!important;line-height:1.22!important;color:#fff!important;max-width:100%!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block!important;text-shadow:0 1px 10px rgba(0,0,0,.32);}
#Nico-Draw-Panel .nico-mono-artist{font-size:12px!important;color:rgba(255,255,255,.72)!important;margin-top:2px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;line-height:1.3!important;min-height:0;}
#Nico-Draw-Panel .nico-mono-artist:empty{display:none!important;}
#Nico-Draw-Panel .nico-m-prog{display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 2px!important;padding:0!important;border:0!important;flex-shrink:0;}
#Nico-Draw-Panel .nico-m-pt{font-size:11px!important;font-variant-numeric:tabular-nums!important;color:var(--m-sub,#8e8e93)!important;opacity:1!important;min-width:30px!important;text-align:center!important;padding:0!important;border:0!important;background:transparent!important;}
#Nico-Draw-Panel .nico-m-bar{flex:1!important;height:16px!important;display:flex!important;align-items:center!important;position:relative!important;cursor:pointer!important;touch-action:none;user-select:none;}
#Nico-Draw-Panel .nico-m-bar::before{content:"";position:absolute;left:0;right:0;top:50%;height:3px;transform:translateY(-50%);border-radius:999px!important;background:var(--m-line,#e4e4e7);}
#Nico-Draw-Panel .nico-m-fill{position:absolute!important;left:0!important;top:50%!important;transform:translateY(-50%)!important;height:3px!important;border-radius:999px!important;background:var(--m-fg,#0a0a0a)!important;width:0%;pointer-events:none!important;}
#Nico-Draw-Panel .nico-m-knob{position:absolute!important;top:50%!important;left:0%!important;width:0!important;height:0!important;background:transparent!important;transform:translate(-50%,-50%)!important;box-shadow:none!important;pointer-events:none!important;}
#Nico-Draw-Panel .nico-m-vol{display:flex!important;align-items:center!important;gap:9px!important;margin:6px 0 10px!important;padding:0!important;}
#Nico-Draw-Panel .nico-m-vol svg{width:16px!important;height:16px!important;flex:0 0 16px!important;color:var(--m-fg,#0b0b0c)!important;opacity:.62!important;stroke:currentColor!important;fill:none!important;stroke-width:1.6!important;}
#Nico-Draw-Panel #nico-mu-vol{-webkit-appearance:none!important;appearance:none!important;flex:1!important;height:3px!important;border-radius:999px!important;background:var(--m-line,#e4e4e7)!important;outline:none!important;padding:0!important;margin:0!important;cursor:pointer!important;}
#Nico-Draw-Panel #nico-mu-vol::-webkit-slider-runnable-track{height:3px;border-radius:999px;background:var(--m-line,#e4e4e7);}
#Nico-Draw-Panel #nico-mu-vol::-webkit-slider-thumb{-webkit-appearance:none!important;appearance:none!important;width:15px!important;height:15px!important;margin-top:-6px!important;border-radius:0!important;background:var(--m-fg,#0a0a0a)!important;border:0!important;box-shadow:none!important;cursor:pointer!important;box-sizing:border-box!important;-webkit-mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;-webkit-mask-size:100% 100%!important;-webkit-mask-repeat:no-repeat!important;-webkit-mask-position:center!important;mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;mask-size:100% 100%!important;mask-repeat:no-repeat!important;mask-position:center!important;}
#Nico-Draw-Panel #nico-mu-vol::-moz-range-track{height:3px;border-radius:999px;background:var(--m-line,#e4e4e7);}
#Nico-Draw-Panel #nico-mu-vol::-moz-range-thumb{width:15px;height:15px;border-radius:0;background:var(--m-fg,#0a0a0a);border:0;-webkit-mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;-webkit-mask-size:100% 100%!important;-webkit-mask-repeat:no-repeat!important;-webkit-mask-position:center!important;mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;mask-size:100% 100%!important;mask-repeat:no-repeat!important;mask-position:center!important;}
#Nico-Draw-Panel .nico-m-vol-v{font-size:11px!important;font-variant-numeric:tabular-nums!important;color:var(--m-sub,#8e8e93)!important;min-width:34px!important;text-align:right!important;}
#Nico-Draw-Panel .nico-m-vol.mute .nico-m-vol-v{opacity:.55!important;}
#Nico-Draw-Panel .nico-m-ctr{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:2px!important;padding:0!important;margin:8px 0 0!important;border:0!important;}
#Nico-Draw-Panel .nico-m-ctr svg{width:22px!important;height:22px!important;flex:0 0 22px!important;fill:var(--m-fg,#18181b)!important;color:var(--m-fg,#18181b)!important;cursor:pointer!important;opacity:1!important;transition:opacity .16s,transform .12s;}
#Nico-Draw-Panel .nico-m-ctr svg:hover{opacity:.7!important;}
#Nico-Draw-Panel .nico-m-ctr svg:active{transform:scale(.92)!important;opacity:.5!important;}
#Nico-Draw-Panel .nico-m-ctr #nico-mu-play{width:46px!important;height:46px!important;min-width:46px!important;flex:0 0 46px!important;border-radius:50%!important;background:var(--m-ink,#0a0a0a)!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;box-shadow:0 6px 16px rgba(0,0,0,.18)!important;transition:transform .14s,opacity .16s;}
#Nico-Draw-Panel .nico-m-ctr #nico-mu-play:active{transform:scale(.93)!important;}
#Nico-Draw-Panel .nico-m-ctr #nico-mu-play svg{width:19px!important;height:19px!important;flex:0 0 19px!important;fill:var(--m-on-ink,#fff)!important;color:var(--m-on-ink,#fff)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-m-res{margin:10px 0 0!important;padding:0!important;}
#Nico-Draw-Panel .nico-m-res.show{display:block;}
#Nico-Draw-Panel .nico-ne-row{display:flex!important;align-items:center!important;gap:10px!important;padding:9px 10px!important;border:1px solid var(--m-line,#ececef)!important;border-radius:14px!important;background:var(--m-bg,#fff)!important;margin:0 0 6px!important;cursor:pointer;transition:border-color .18s,background .18s;}
#Nico-Draw-Panel .nico-ne-row:last-child{margin-bottom:0!important;}
#Nico-Draw-Panel .nico-ne-row:hover{border-color:var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-row:active{background:var(--m-fill,#f4f4f5)!important;}
#Nico-Draw-Panel .nico-ne-cv{width:36px!important;height:36px!important;border-radius:50%!important;object-fit:cover!important;flex-shrink:0!important;background:var(--m-fill,#f4f4f5)!important;border:1px solid var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-t1{font-size:12.5px!important;font-weight:500!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-t2{font-size:11px!important;color:var(--m-sub,#71717a)!important;opacity:1!important;margin-top:2px!important;}
#Nico-Draw-Panel .nico-ne-alt{border:0!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-sub,#71717a)!important;opacity:1!important;font-size:9px!important;padding:0 5px!important;border-radius:4px!important;}
#Nico-Draw-Panel .nico-ne-add{border:1px solid var(--m-line,#d4d4d8)!important;background:transparent!important;color:var(--m-fg,#0b0b0c)!important;border-radius:999px!important;font-size:10px!important;font-weight:500!important;padding:3px 11px!important;}
#Nico-Draw-Panel .nico-ne-add.added{background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;border-color:var(--m-ink,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-ne-rl{color:var(--m-sub,#71717a)!important;opacity:.75!important;background:none!important;border:0!important;}
#Nico-Draw-Panel .nico-ne-top{position:sticky!important;top:0!important;z-index:3!important;display:flex!important;align-items:center!important;gap:8px!important;padding:2px 2px 9px!important;margin:0 0 9px!important;background:var(--m-panel,#fafafa)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:0!important;}
#Nico-Draw-Panel .nico-ne-top-kw{font-size:12px!important;font-weight:600!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-top-cnt{font-size:11px!important;color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-ne-top-x{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;border:1px solid transparent!important;border-radius:999px!important;font-size:11px!important;font-weight:500!important;padding:5px 12px!important;opacity:1!important;}
#Nico-Draw-Panel .nico-ne-skel{color:var(--m-sub,#71717a)!important;opacity:1!important;font-size:11px!important;}
#Nico-Draw-Panel .nico-ne-more-btn{color:var(--m-fg,#0b0b0c)!important;border-bottom:0!important;font-size:11.5px!important;opacity:.85!important;padding:9px 2px!important;}
#Nico-Draw-Panel .nico-ne-pl-act button{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;border:1px solid transparent!important;border-radius:9px!important;font-weight:500!important;}
#Nico-Draw-Panel .nico-ne-pl-body{border-left-color:var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-tr .nm{color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-tr .ar{color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-m-lst{margin-top:10px!important;border-top:1px solid var(--m-line,#ececef)!important;padding-top:8px!important;max-height:124px!important;}
#Nico-Draw-Panel .nico-s-it{font-size:12px!important;color:var(--m-sub,#71717a)!important;border-radius:10px!important;padding:6px!important;}
#Nico-Draw-Panel .nico-s-it:hover{background:var(--m-fill,#f4f4f5)!important;}
#Nico-Draw-Panel .nico-s-it.on{color:var(--m-fg,#0b0b0c)!important;font-weight:600!important;background:var(--m-fill,#f4f4f5)!important;}
#Nico-Draw-Panel .nico-s-cv{border-radius:50%!important;background:var(--m-fill,#f4f4f5)!important;}
#Nico-Draw-Panel .nico-s-t1{color:var(--m-fg,#0b0b0c)!important;font-size:12px!important;}
#Nico-Draw-Panel .nico-s-del{color:var(--m-sub,#71737a)!important;}
#Nico-Draw-Panel .nico-danmu-set{border:0!important;border-top:1px solid var(--m-line,#ececef)!important;border-radius:0!important;background:var(--m-panel,#fafafa)!important;margin:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-danmu-hd{height:42px!important;padding:0 20px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;font-size:12px!important;font-weight:500!important;letter-spacing:0!important;color:var(--m-fg,#18181b)!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-danmu-ind{font-size:11px!important;font-weight:400!important;color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-danmu-ind.off{opacity:.5!important;}
#Nico-Draw-Panel .nico-danmu-body{border:0!important;border-top:0!important;padding:0 20px!important;background:transparent!important;}
#Nico-Draw-Panel .nico-danmu-body.open{display:flex!important;flex-direction:column!important;gap:10px!important;padding:0 20px 14px!important;}
#Nico-Draw-Panel .nico-danmu-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;min-height:0!important;font-size:12px!important;color:var(--m-fg,#18181b)!important;border:0!important;}
#Nico-Draw-Panel .nico-danmu-row>span:first-child{flex:0 0 auto!important;font-weight:500!important;color:var(--m-fg,#18181b)!important;opacity:1!important;white-space:nowrap!important;}
#Nico-Draw-Panel .nico-danmu-tip{font-size:11px!important;line-height:1.55!important;color:var(--m-sub,#71717a)!important;opacity:1!important;padding:0!important;}
#Nico-Draw-Panel .nico-danmu-sw{width:38px!important;height:22px!important;min-width:38px!important;border-radius:999px!important;background:#d4d4d8!important;position:relative!important;cursor:pointer!important;flex:0 0 38px!important;padding:2px!important;margin-left:auto!important;transition:background .2s!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-danmu-sw{background:rgba(242,242,244,.22)!important;}
#Nico-Draw-Panel .nico-danmu-sw::after{content:""!important;position:absolute!important;top:2px!important;left:2px!important;width:18px!important;height:18px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 1px 3px rgba(0,0,0,.2)!important;transition:left .2s cubic-bezier(.32,.72,0,1)!important;}
#Nico-Draw-Panel .nico-danmu-sw.on{background:var(--m-ink,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-danmu-sw.on::after{left:18px!important;background:var(--m-on-ink,#fff)!important;}
#Nico-Draw-Panel .nico-danmu-color{flex:1!important;min-width:0!important;height:30px!important;padding:0 10px!important;border:1px solid var(--m-line,#d4d4d8)!important;border-radius:10px!important;background:var(--m-bg,#fff)!important;font-size:11px!important;font-family:"SF Mono",ui-monospace,Menlo,monospace!important;letter-spacing:.4px!important;text-transform:uppercase!important;color:var(--m-fg,#0b0b0c)!important;outline:none!important;transition:border-color .16s,box-shadow .16s!important;}
#Nico-Draw-Panel .nico-danmu-color:focus{border-color:var(--m-fg,#0a0a0a)!important;box-shadow:0 0 0 3px rgba(127,127,127,.14)!important;}
#Nico-Draw-Panel .nico-danmu-color::placeholder{color:#a1a1aa!important;opacity:1!important;text-transform:none!important;letter-spacing:0!important;}
#Nico-Draw-Panel .nico-danmu-range{flex:1!important;-webkit-appearance:none!important;appearance:none!important;height:3px!important;border-radius:999px!important;background:#d4d4d8!important;accent-color:var(--m-ink,#0a0a0a)!important;outline:none!important;min-width:0!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-danmu-range{background:rgba(242,242,244,.22)!important;}
#Nico-Draw-Panel .nico-danmu-range::-webkit-slider-thumb{-webkit-appearance:none!important;appearance:none!important;width:13px!important;height:13px!important;margin-top:-5px!important;border-radius:0!important;background:var(--m-ink,#0a0a0a)!important;border:0!important;box-shadow:none!important;box-sizing:border-box!important;cursor:pointer!important;-webkit-mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;-webkit-mask-size:100% 100%!important;-webkit-mask-repeat:no-repeat!important;-webkit-mask-position:center!important;mask-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.4l2.94 6.02 6.62.94-4.79 4.68 1.13 6.6L12 17.53 6.1 20.64l1.13-6.6L2.44 9.36l6.62-.94z'/%3E%3C/svg%3E")!important;mask-size:100% 100%!important;mask-repeat:no-repeat!important;mask-position:center!important;}
#Nico-Draw-Panel .nico-danmu-v{font-size:11px!important;font-weight:500!important;color:var(--m-fg,#0a0a0a)!important;opacity:1!important;min-width:34px!important;text-align:right!important;font-variant-numeric:tabular-nums!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-danmu-test{height:28px!important;padding:0 13px!important;border:1px solid var(--m-line,#d4d4d8)!important;border-radius:999px!important;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11px!important;font-weight:500!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-danmu-reset{width:100%!important;margin:2px 0 0!important;padding:9px!important;border:1px solid var(--m-line,#d4d4d8)!important;border-radius:10px!important;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11.5px!important;font-weight:500!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-gallery{border-top:1px solid var(--m-line,#ececef)!important;padding:0 20px 16px!important;background:var(--m-panel,#fafafa)!important;}
#Nico-Draw-Panel .nico-gallery-hdr{display:flex!important;align-items:center!important;justify-content:space-between!important;height:42px!important;}
#Nico-Draw-Panel .nico-gallery-tit{font-size:11px!important;font-weight:500!important;letter-spacing:.4px!important;color:var(--m-sub,#71717a)!important;text-transform:uppercase!important;}
#Nico-Draw-Panel .nico-gallery-add{height:26px!important;padding:0 12px!important;border:1px solid var(--m-line,#d4d4d8)!important;border-radius:999px!important;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11px!important;font-weight:500!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-gallery-roll{display:flex!important;gap:8px!important;overflow-x:auto!important;padding-bottom:2px!important;background:transparent!important;}
#Nico-Draw-Panel .nico-gr-item{border-radius:12px!important;background:var(--m-bg,#fff)!important;border:1px solid var(--m-line,#ececef)!important;overflow:hidden!important;}
#Nico-Draw-Panel .nico-gallery-empty{color:var(--m-sub,#71717a)!important;border:1px dashed var(--m-line,#d4d4d8)!important;border-radius:12px!important;opacity:1!important;}
#Nico-Draw-Panel .nico-drg{height:30px!important;background:var(--m-bg,#fff)!important;border-top:1px solid var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-d-br{width:34px!important;height:4px!important;border-radius:999px!important;background:var(--m-line,#d4d4d8)!important;}
#Nico-Draw-Panel .nico-toast{background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;border-radius:999px!important;font-size:11.5px!important;padding:9px 16px!important;}
#Nico-Draw-Panel.nico-theme-reset{background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-banner{background:radial-gradient(circle at 18% 22%,rgba(255,255,255,.10),transparent 52%),radial-gradient(circle at 84% 16%,rgba(255,255,255,.06),transparent 46%),linear-gradient(155deg,#26282d 0%,#3c4048 55%,#141518 100%)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-banner::after{background:linear-gradient(to bottom,rgba(0,0,0,0) 56%,var(--m-bg,#101012) 100%);}
#Nico-Draw-Panel .nico-handle-row{display:none!important;}
#Nico-Draw-Panel .nico-idrow{margin:0 0 12px!important;}
#Nico-Draw-Panel .nico-danmu-prow{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;border:0!important;min-height:0!important;padding:0!important;}
#Nico-Draw-Panel .nico-danmu-tgl{display:flex!important;align-items:center!important;gap:8px!important;font-size:12px!important;color:var(--m-fg,#18181b)!important;min-width:0!important;}
#Nico-Draw-Panel .nico-danmu-lbl{display:inline-flex!important;align-items:center!important;gap:5px!important;font-size:12px!important;font-weight:500!important;letter-spacing:0!important;color:var(--m-fg,#18181b)!important;white-space:nowrap!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-danmu-lbl svg{width:15px!important;height:15px!important;flex:0 0 15px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.6!important;}
#Nico-Draw-Panel .nico-danmu-size{flex:1!important;display:flex!important;align-items:center!important;gap:8px!important;min-width:0!important;margin:0!important;}
#Nico-Draw-Panel .nico-danmu-slbl{font-size:11px!important;font-weight:400!important;letter-spacing:0!important;color:var(--m-sub,#71717a)!important;white-space:nowrap!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-danmu-hex{display:flex!important;align-items:center!important;gap:6px!important;width:108px!important;flex:0 0 108px!important;border:1px solid var(--m-line,#d4d4d8)!important;background:var(--m-bg,#fff)!important;border-radius:10px!important;padding:4px 8px!important;margin:0!important;transition:border-color .16s,box-shadow .16s!important;}
#Nico-Draw-Panel .nico-danmu-hex:focus-within{border-color:var(--m-fg,#0a0a0a)!important;box-shadow:0 0 0 3px rgba(127,127,127,.14)!important;}
#Nico-Draw-Panel .nico-danmu-swatch{width:13px!important;height:13px!important;flex:0 0 13px!important;border-radius:50%!important;border:1px solid rgba(127,127,127,.4)!important;background:#fff;display:block!important;}
#Nico-Draw-Panel .nico-danmu-hex .nico-danmu-color{flex:1!important;width:100%!important;min-width:0!important;height:auto!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;font-size:11px!important;line-height:1.4!important;letter-spacing:.4px!important;}
#Nico-Draw-Panel .nico-danmu-hex .nico-danmu-color:focus{box-shadow:none!important;border:0!important;}
#Nico-Draw-Panel .nico-danmu-more{display:flex!important;flex-direction:column!important;gap:9px!important;margin-top:0!important;padding-top:10px!important;border-top:1px dashed var(--m-line,#e4e4e7)!important;}
#Nico-Draw-Panel #nico-danmu-size-v::after{content:"px"!important;}
#Nico-Draw-Panel .nico-danmu-body.open>.nico-danmu-more>.nico-danmu-prow .nico-danmu-sw{margin-left:0!important;}
#Nico-Draw-Panel .nico-danmu-more .nico-danmu-prow>.nico-danmu-sw{margin-left:auto!important;}
#Nico-Draw-Panel .nico-ne-row{display:flex!important;align-items:center!important;gap:10px!important;padding:9px 10px!important;border:1px solid var(--m-line,#ececef)!important;border-radius:14px!important;background:var(--m-bg,#fff)!important;margin:0 0 6px!important;cursor:pointer!important;transition:border-color .18s,background .18s,box-shadow .18s!important;}
#Nico-Draw-Panel .nico-ne-row:hover{border-color:var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-row .nico-ne-cv{width:36px!important;height:36px!important;min-width:36px!important;border-radius:50%!important;object-fit:cover!important;border:1px solid rgba(127,127,127,.24)!important;background:var(--m-fill,#f4f4f5)!important;display:flex!important;align-items:center!important;justify-content:center!important;color:var(--m-fg,#0b0b0c)!important;font-size:13px!important;flex:0 0 36px!important;}
#Nico-Draw-Panel .nico-ne-main{flex:1!important;min-width:0!important;display:block!important;}
#Nico-Draw-Panel .nico-ne-t1{display:flex!important;align-items:center!important;gap:4px!important;font-size:13px!important;font-weight:500!important;letter-spacing:-.1px!important;line-height:1.3!important;color:var(--m-fg,#0b0b0c)!important;min-width:0!important;}
#Nico-Draw-Panel .nico-ne-nm{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}
#Nico-Draw-Panel .nico-ne-t2{display:flex!important;align-items:center!important;gap:4px!important;font-size:11px!important;line-height:1.3!important;color:var(--m-sub,#71717a)!important;opacity:1!important;margin-top:2px!important;min-width:0!important;overflow:hidden!important;white-space:nowrap!important;text-overflow:ellipsis!important;}
#Nico-Draw-Panel .nico-ne-mi{width:11px!important;height:11px!important;flex:0 0 11px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.8!important;opacity:.75!important;}
#Nico-Draw-Panel .nico-ne-act{display:inline-flex!important;align-items:center!important;gap:2px!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-ne-rl{width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--m-sub,#8e8e93)!important;font-size:13px!important;line-height:1!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;transition:background .14s,color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-ne-rl:hover{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-add{width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--m-sub,#8e8e93)!important;font-size:15px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;transition:background .14s,color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-ne-add:hover{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-add:active{transform:scale(.9)!important;}
#Nico-Draw-Panel .nico-ne-add.added{background:transparent!important;border-color:transparent!important;color:var(--m-fg,#0a0a0a)!important;pointer-events:none!important;}
#Nico-Draw-Panel .nico-ne-dur{display:inline-flex!important;align-items:center!important;gap:3px!important;flex:0 0 auto!important;font-size:10px!important;color:var(--m-sub,#8e8e93)!important;opacity:1!important;font-variant-numeric:tabular-nums!important;letter-spacing:0!important;}
#Nico-Draw-Panel .nico-ne-dur svg{width:11px!important;height:11px!important;flex:0 0 11px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.8!important;opacity:.8!important;}
#Nico-Draw-Panel .nico-ne-vip{margin-left:1px!important;}
#Nico-Draw-Panel .nico-ne-alt{margin-left:1px!important;font-size:9px!important;}
#Nico-Draw-Panel .nico-ne-top{display:flex!important;align-items:center!important;gap:8px!important;padding:2px 2px 9px!important;margin:0 0 9px!important;border:0!important;border-bottom:1px solid var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-top-pill{display:inline-flex!important;align-items:center!important;gap:5px!important;height:28px!important;padding:0 11px!important;border-radius:999px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;flex:1 1 auto!important;min-width:0!important;max-width:100%!important;}
#Nico-Draw-Panel .nico-ne-top-pill>svg{width:13px!important;height:13px!important;flex:0 0 13px!important;stroke:var(--m-sub,#71717a)!important;fill:none!important;stroke-width:1.8!important;}
#Nico-Draw-Panel .nico-ne-top .nico-ne-top-kw{flex:1 1 auto!important;min-width:0!important;font-size:11.5px!important;font-weight:500!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-top .nico-ne-top-cnt{flex:0 0 auto!important;font-size:10.5px!important;color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-ne-top .nico-ne-top-x{flex:0 0 auto!important;width:auto!important;height:28px!important;padding:0 13px!important;border-radius:999px!important;border:0!important;background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;font-size:11px!important;font-weight:500!important;font-variant-numeric:normal!important;}
#Nico-Draw-Panel .nico-ne-top .nico-ne-top-x:active{opacity:.7!important;transform:scale(.95)!important;}
#Nico-Draw-Panel .nico-mono-app{border-radius:14px!important;}
#Nico-Draw-Panel .nico-mono-console{border-radius:10px!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button{border-radius:8px!important;}
#Nico-Draw-Panel .nico-m-tab{border-radius:8px!important;}
#Nico-Draw-Panel .nico-follow-btn{border-radius:8px!important;}
#Nico-Draw-Panel .nico-mono-stage{border-radius:12px!important;}
#Nico-Draw-Panel .nico-ne-row{border-radius:10px!important;}
#Nico-Draw-Panel .nico-ne-top-pill{border-radius:8px!important;}
#Nico-Draw-Panel .nico-ne-top .nico-ne-top-x{border-radius:8px!important;}
#Nico-Draw-Panel .nico-ne-add{border-radius:8px!important;}
#Nico-Draw-Panel .nico-ne-rl{border-radius:8px!important;}
#Nico-Draw-Panel .nico-danmu-hex{border-radius:8px!important;}
#Nico-Draw-Panel .nico-danmu-test{border-radius:8px!important;}
#Nico-Draw-Panel .nico-danmu-reset{border-radius:8px!important;}
#Nico-Draw-Panel .nico-danmu-color{border-radius:8px!important;}
#Nico-Draw-Panel .nico-gallery-add{border-radius:8px!important;}
#Nico-Draw-Panel .nico-gr-item{border-radius:10px!important;}
#Nico-Draw-Panel .nico-s-it{border-radius:8px!important;}
#Nico-Draw-Panel .nico-m-tmr input,#Nico-Draw-Panel .nico-m-tmr button{border-radius:7px!important;}
#Nico-Draw-Panel .nico-theme-btn{border-radius:10px!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-go{border-radius:8px!important;}
#Nico-Draw-Panel .nico-toast{border-radius:10px!important;}
#Nico-Draw-Panel .nico-ne-top{gap:6px!important;}
#Nico-Draw-Panel .nico-ne-top-pill{height:28px!important;padding:0 10px!important;gap:6px!important;border-radius:8px!important;}
#Nico-Draw-Panel .nico-ne-top-pill>svg{width:14px!important;height:14px!important;flex:0 0 14px!important;stroke:var(--m-fg,#0b0b0c)!important;fill:none!important;stroke-width:1.8!important;}
#Nico-Draw-Panel .nico-ne-top-num{display:inline-flex!important;align-items:center!important;gap:4px!important;height:28px!important;padding:0 10px!important;border-radius:8px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11px!important;font-weight:600!important;font-variant-numeric:tabular-nums!important;flex:0 0 auto!important;letter-spacing:0!important;}
#Nico-Draw-Panel .nico-ne-top-num svg{width:12px!important;height:12px!important;flex:0 0 12px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.8!important;opacity:.82!important;}
#Nico-Draw-Panel .nico-ne-top-ico{width:28px!important;height:28px!important;min-width:28px!important;padding:0!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--m-sub,#71717a)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;flex:0 0 28px!important;transition:background .16s,color .16s,transform .12s!important;}
#Nico-Draw-Panel .nico-ne-top-ico svg{width:17px!important;height:17px!important;flex:0 0 17px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.6!important;}
#Nico-Draw-Panel .nico-ne-top-ico:hover{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-top-ico:active{transform:scale(.9)!important;}
#Nico-Draw-Panel .nico-ne-top-ico.on{background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;}
#Nico-Draw-Panel .nico-ne-top-ico.on svg{fill:currentColor!important;stroke:currentColor!important;}
#Nico-Draw-Panel .nico-ne-fav{width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--m-sub,#8e8e93)!important;font-size:15px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;transition:background .14s,color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-ne-fav:hover{background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-ne-fav:active{transform:scale(.88)!important;}
#Nico-Draw-Panel .nico-ne-fav.on{color:var(--m-fg,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-ne-empty{padding:26px 10px!important;text-align:center!important;font-size:11.5px!important;line-height:1.6!important;color:var(--m-sub,#71717a)!important;border:1px dashed var(--m-line,#e4e4e7)!important;border-radius:10px!important;}
#Nico-Draw-Panel .nico-ne-act{gap:1px!important;}
#Nico-Draw-Panel .nico-ne-add{font-size:14px!important;}
#Nico-Draw-Panel .nico-m-lst{max-height:156px!important;margin-top:4px!important;}
#Nico-Draw-Panel .nico-m-lst-hd{display:none!important;position:static!important;align-items:center!important;gap:7px!important;padding:0 2px!important;margin:0 0 2px!important;background:none!important;z-index:auto!important;overflow:visible!important;}
#Nico-Draw-Panel .nico-m-lst-hd.show{display:flex!important;}
#Nico-Draw-Panel .nico-m-lst-num{display:inline-flex!important;align-items:center!important;gap:4px!important;height:24px!important;padding:0 9px!important;border-radius:8px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:11px!important;font-weight:600!important;font-variant-numeric:tabular-nums!important;letter-spacing:0!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-m-lst-num svg{width:12px!important;height:12px!important;flex:0 0 12px!important;stroke:currentColor!important;fill:none!important;stroke-width:1.8!important;opacity:.82!important;}
#Nico-Draw-Panel .nico-m-lst-ttl{font-size:10.5px!important;color:var(--m-sub,#71717a)!important;opacity:.9!important;}
#Nico-Draw-Panel .nico-s-fav{flex-shrink:0!important;width:24px!important;height:24px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;color:var(--m-sub,#8e8e93)!important;background:none!important;border:0!important;border-radius:7px!important;cursor:pointer!important;padding:0!important;transition:color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-s-fav.on{color:var(--m-fg,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-s-rf{flex-shrink:0!important;width:24px!important;height:24px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;color:var(--m-fg,#0b0b0c)!important;opacity:.66!important;background:none!important;border:0!important;border-radius:7px!important;cursor:pointer!important;padding:0!important;touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important;transition:color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-s-rf:hover{opacity:.95!important;}
#Nico-Draw-Panel .nico-s-rf:active{transform:scale(.88)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-s-fav:active{transform:scale(.88)!important;}
#Nico-Draw-Panel .nico-s-add{flex-shrink:0!important;width:24px!important;height:24px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;color:var(--m-fg,#0b0b0c)!important;opacity:.66!important;background:none!important;border:0!important;border-radius:7px!important;cursor:pointer!important;padding:0!important;touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important;transition:color .14s,transform .12s,opacity .14s!important;}
#Nico-Draw-Panel .nico-s-add:hover{opacity:.95!important;}
#Nico-Draw-Panel .nico-s-add:active{transform:scale(.88)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-s-add.done{opacity:1!important;color:var(--m-sub,#8e8e93)!important;cursor:default!important;}
#Nico-Draw-Panel .nico-ne-top-pill{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;height:auto!important;border-radius:0!important;gap:6px!important;max-width:100%!important;}
#Nico-Draw-Panel:has(#nico-mu-lst.show) .nico-m-lst-hd{display:flex!important;}
#Nico-Draw-Panel .nico-m-lst-hd{width:100%!important;box-sizing:border-box!important;}
#Nico-Draw-Panel .nico-m-lst-fav{margin-left:auto!important;width:26px!important;height:26px!important;min-width:26px!important;padding:0!important;border:0!important;border-radius:7px!important;background:none!important;color:var(--m-sub,#8e8e93)!important;font-size:15px!important;line-height:1!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI Symbol","Apple Symbols",sans-serif!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;transition:color .14s,transform .12s!important;}
#Nico-Draw-Panel .nico-m-lst-fav.on{color:var(--m-fg,#0a0a0a)!important;}
#Nico-Draw-Panel .nico-m-lst-fav:active{transform:scale(.88)!important;}
#Nico-Draw-Panel .nico-m-lst-heart{display:inline-flex!important;align-items:center!important;gap:4px!important;height:24px!important;padding:0 9px 0 7px!important;margin-left:6px!important;border:0!important;border-radius:8px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-sub,#71717a)!important;font:600 11px/1 -apple-system,sans-serif!important;cursor:pointer!important;flex:0 0 auto!important;white-space:nowrap!important;transition:background .16s,color .16s,transform .12s!important;}
#Nico-Draw-Panel .nico-m-lst-hd .nico-m-lst-ttl{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}
#Nico-Draw-Panel .nico-m-lst-heart svg{width:12px!important;height:12px!important;flex:0 0 12px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.9!important;stroke-linecap:round!important;stroke-linejoin:round!important;}
#Nico-Draw-Panel .nico-m-lst-heart.on{background:var(--m-ink,#111)!important;color:var(--m-on-ink,#fff)!important;}
#Nico-Draw-Panel .nico-m-lst-heart.on svg{fill:currentColor!important;}
#Nico-Draw-Panel .nico-m-lst-heart:active{transform:scale(.94)!important;}
#Nico-Draw-Panel .nico-m-lst-heart.busy{opacity:.62!important;}
#Nico-Draw-Panel .nico-m-lst-heart.busy svg{animation:nicoHeartBeat .9s ease-in-out infinite!important;}
@keyframes nicoHeartBeat{0%,100%{transform:scale(1);}50%{transform:scale(1.18);}}
@keyframes nicoPgInL{from{opacity:.35;transform:translateX(28px);}to{opacity:1;transform:none;}}
@keyframes nicoPgInR{from{opacity:.35;transform:translateX(-28px);}to{opacity:1;transform:none;}}
#Nico-Draw-Panel .nico-m-res.nico-pg-l{animation:nicoPgInL .22s ease!important;}
#Nico-Draw-Panel .nico-m-res.nico-pg-r{animation:nicoPgInR .22s ease!important;}
#Nico-Draw-Panel .nico-ne-top-pill>svg{stroke:var(--m-sub,#71717a)!important;}
#Nico-Draw-Panel .nico-ne-top-ico{margin-left:0!important;}
#Nico-Draw-Panel .nico-ne-top>.nico-ne-top-ico:nth-of-type(1){margin-left:auto!important;}
#Nico-Draw-Panel{position:fixed;top:0;bottom:0;left:50%;transform:translate3d(-50%,-100%,0);z-index:9999!important;background:var(--SmartThemeBlurTintColor,#FFF)!important;color:var(--SmartThemeBodyColor,#000);width:100%;max-width:450px;height:100vh;height:100dvh;display:flex;flex-direction:column;font-family:-apple-system,sans-serif;box-shadow:0 2px 14px rgba(0,0,0,0.16);transition:transform .3s cubic-bezier(.25,.8,.25,1);will-change:transform;-webkit-backface-visibility:hidden;backface-visibility:hidden;overflow:hidden;contain:content;box-sizing:border-box;max-width:min(var(--sheldWidth, 50vw), 100vw);}
#Nico-Draw-Panel.is-open{transform:translate3d(-50%,0,0);}
@media(max-width:768px){#Nico-Draw-Panel{max-width:100%;left:0;box-shadow:none;transform:translate3d(0,-100%,0);}#Nico-Draw-Panel.is-open{transform:translate3d(0,0,0);}}
.nico-p-in{flex:1 1 0;min-height:0;overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}
.nico-p-in::-webkit-scrollbar{display:none;}
#Nico-Draw-Panel, #Nico-Draw-Panel *{scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;}
#Nico-Draw-Panel::-webkit-scrollbar, #Nico-Draw-Panel ::-webkit-scrollbar{display:none;width:0;height:0;background:transparent;}
.nico-nav{position:relative;display:flex;align-items:center;justify-content:center;height:50px;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.12));font-weight:700;font-size:16px;margin-top:10px;flex-shrink:0;padding-top:env(safe-area-inset-top,0px);box-sizing:content-box;}
.nico-nav-txt{cursor:pointer;outline:none;max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-hdr{display:flex;align-items:center;padding:16px;gap:24px;flex-shrink:0;}
.nico-av-bx{position:relative;width:80px;height:80px;border-radius:50%;background:linear-gradient(45deg,#c0c0c0,#a0a0a0,#808080);padding:3px;flex-shrink:0;}
.nico-av-in{width:100%;height:100%;border-radius:50%;background:var(--SmartThemeChatTintColor,#fafafa);border:2px solid var(--SmartThemeBlurTintColor,#FFF);object-fit:cover;}
.nico-stats{display:flex;flex:1;justify-content:space-around;}
.nico-st-it{display:flex;flex-direction:column;align-items:center;}
.nico-st-v{font-size:16px;font-weight:700;}
.nico-st-l{font-size:13px;color:var(--SmartThemeBodyColor,#000);opacity:.62;}
.nico-bio{padding:0 16px 12px;font-size:14px;line-height:1.5;flex-shrink:0;}
.nico-b-id{font-weight:600;}
.nico-hlt{display:flex;gap:14px;padding:8px 16px 16px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;-webkit-overflow-scrolling:touch;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.12));margin-bottom:12px;flex-shrink:0;transform:translateZ(0);}
.nico-hlt::-webkit-scrollbar{display:none;}
.nico-sty{display:flex;flex-direction:column;align-items:center;gap:4px;}
.nico-s-rng{width:60px;height:60px;border-radius:50%;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.12));background:var(--SmartThemeChatTintColor,#f5f5f7);padding:2px;cursor:pointer;}
.nico-s-in{width:100%;height:100%;border-radius:50%;background:var(--SmartThemeChatTintColor,#fafafa);object-fit:cover;}
.nico-s-nm{font-size:12px;color:var(--SmartThemeBodyColor,#000);}
.nico-s-rl{font-size:10px;color:var(--SmartThemeBodyColor,#000);opacity:.55;margin-top:-3px;}
.nico-m-box{margin:0 16px 16px;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.08));border-radius:12px;padding:12px;background:var(--SmartThemeChatTintColor,#fefefe);flex-shrink:0;}
.nico-m-inf{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}
.nico-m-prog{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-shrink:0;}
.nico-m-pt{font-size:10px;color:var(--SmartThemeBodyColor,#000);opacity:.55;min-width:32px;text-align:center;font-variant-numeric:tabular-nums;}
.nico-m-bar{flex:1;height:18px;display:flex;align-items:center;cursor:pointer;position:relative;touch-action:none;}
.nico-m-fill{position:absolute;left:0;top:50%;transform:translateY(-50%);height:4px;border-radius:2px;background:var(--SmartThemeBodyColor,#111);width:0%;pointer-events:none;}
.nico-m-knob{position:absolute;top:50%;left:0%;width:12px;height:12px;border-radius:50%;background:var(--SmartThemeBodyColor,#111);transform:translate(-50%,-50%);box-shadow:0 1px 3px rgba(0,0,0,0.2);pointer-events:none;transition:transform .15s;}
.nico-m-bar:active .nico-m-knob{transform:translate(-50%,-50%) scale(1.25);}
.nico-m-src{display:flex;gap:6px;margin-bottom:10px;align-items:center;}
.nico-m-src input{flex:1;min-width:0;background:var(--SmartThemeChatTintColor,#f0f0f2);border:none;border-radius:8px;padding:7px 10px;font-size:12px;color:var(--SmartThemeBodyColor,#222);outline:none;transition:all .2s;}
.nico-m-src input:focus{background:var(--SmartThemeChatTintColor,#e8e8eb);box-shadow:inset 0 0 0 1px var(--SmartThemeBorderColor,rgba(0,0,0,0.1));}
.nico-m-src input::placeholder{color:var(--SmartThemeBodyColor,#000);opacity:.42;}
.nico-m-src button{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border:none;border-radius:12px;padding:5px 14px;font-size:11px;font-weight:700;letter-spacing:0.5px;cursor:pointer;transition:all .2s cubic-bezier(0.25,0.8,0.25,1);flex-shrink:0;min-width:40px;}
.nico-m-src button:active{transform:scale(0.92);}
.nico-m-src button:disabled{opacity:.6;cursor:default;}
.nico-m-src .nico-m-artist{flex:0 0 92px;min-width:0;}
.nico-ne-bar{flex:1;min-width:0;display:flex;align-items:center;gap:7px;height:34px;padding:0 6px 0 11px;border-radius:17px;background:var(--SmartThemeChatTintColor,#f0f0f2);transition:background .2s,box-shadow .2s;}
.nico-ne-bar:focus-within{background:var(--SmartThemeChatTintColor,#e8e8eb);box-shadow:inset 0 0 0 1px var(--SmartThemeBorderColor,rgba(0,0,0,0.1));}
.nico-ne-bar-ico{width:14px;height:14px;flex-shrink:0;color:var(--SmartThemeBodyColor,#111);opacity:.4;}
.nico-m-src .nico-ne-bar input{flex:1;min-width:0;height:100%;background:transparent;border:none;border-radius:0;padding:0;font-size:12px;color:var(--SmartThemeBodyColor,#222);outline:none;box-shadow:none;}
.nico-m-src .nico-ne-bar input:focus{background:transparent;box-shadow:none;}
.nico-m-src .nico-ne-go,.nico-m-src .nico-ne-bar .nico-ne-go{height:26px;border-radius:999px!important;padding:0 13px;min-width:auto;font-size:11px;font-weight:700;letter-spacing:.2px;flex-shrink:0;border:none;line-height:1;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;}
.nico-m-src .nico-ne-pl-btn{height:34px;background:transparent;border:none;color:var(--SmartThemeBodyColor,#111);opacity:.62;padding:0 2px;min-width:auto;font-size:11px;font-weight:600;letter-spacing:.4px;flex-shrink:0;}
.nico-m-src .nico-ne-pl-btn:active{transform:scale(.94);opacity:.9;}
.nico-m-id{display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;}
.nico-m-id button{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border:none;border-radius:12px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:0.5px;cursor:pointer;transition:all .2s cubic-bezier(0.25,0.8,0.25,1);flex-shrink:0;}
.nico-m-id button:active{transform:scale(0.92);}
.nico-m-id button:disabled{opacity:.6;cursor:default;}
.nico-m-id .nico-m-id-src{opacity:.75;min-width:52px;}
.nico-m-id-status{flex:1;min-width:0;font-size:11px;color:var(--SmartThemeBodyColor,#222);opacity:.55;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-m-res{display:none;margin-bottom:10px;}
.nico-m-res.show{display:block;}
.nico-m-res-it{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 2px;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.05));}
.nico-m-res-name{font-size:12px;color:var(--SmartThemeBodyColor,#333);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;}
.nico-m-res-add{background:none;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.18));border-radius:10px;padding:3px 12px;font-size:11px;color:var(--SmartThemeBodyColor,#111);cursor:pointer;flex-shrink:0;transition:all .2s;}
.nico-m-res-add:active{transform:scale(0.92);background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);}
.nico-m-res-add.added{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border-color:var(--SmartThemeBodyColor,#111);pointer-events:none;}
.nico-m-res-badge{display:inline-block;margin-left:6px;font-size:9px;line-height:1.4;color:#fff;background:var(--nico-ink);border-radius:4px;padding:1px 5px;vertical-align:middle;flex-shrink:0;}
.nico-m-tabs{display:flex;gap:6px;margin-bottom:8px;align-items:center;}
.nico-m-tab{background:transparent;border:none;border-radius:9px;padding:4px 11px;font-size:10px;font-weight:700;letter-spacing:.4px;color:var(--SmartThemeBodyColor,#111);opacity:.42;cursor:pointer;transition:background .2s,opacity .2s;}
.nico-m-tab.on{opacity:1;background:var(--SmartThemeChatTintColor,#f0f0f2);}
.nico-m-tab:active{transform:scale(.94);}
.nico-m-res{max-height:min(46vh,340px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}
.nico-m-res::-webkit-scrollbar{width:0;height:0;}
.nico-ne-row{display:flex;align-items:center;gap:8px;padding:6px 2px;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.05));cursor:pointer;transition:opacity .2s;}
.nico-ne-row:active{background:var(--SmartThemeChatTintColor,#f0f0f2);}
.nico-ne-row.done{opacity:.45;}
.nico-ne-cv{width:36px;height:36px;border-radius:6px;object-fit:cover;flex-shrink:0;background:var(--SmartThemeChatTintColor,#eee);}
.nico-ne-cv.ph{display:flex;align-items:center;justify-content:center;font-size:11px;opacity:.5;}
.nico-ne-main{flex:1;min-width:0;}
.nico-ne-t1{font-size:12px;color:var(--SmartThemeBodyColor,#222);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.nico-ne-t2{font-size:10px;color:var(--SmartThemeBodyColor,#222);opacity:.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px;}
.nico-ne-alt{display:inline-block;margin-left:5px;padding:0 4px;border-radius:4px;font-size:9px;line-height:1.4;vertical-align:middle;opacity:.5;border:1px solid currentColor;font-weight:400;flex-shrink:0}
.nico-ne-vip{display:inline-block;font-size:9px;line-height:1.4;color:#fff;background:#c62f2f;border-radius:3px;padding:0 4px;margin-left:5px;vertical-align:middle;flex-shrink:0;}
.nico-ne-add{background:none;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.16));border-radius:9px;padding:2px 9px;font-size:10px;color:var(--SmartThemeBodyColor,#111);cursor:pointer;flex-shrink:0;transition:background .2s,color .2s;}
.nico-ne-add:active{transform:scale(.92);}
.nico-ne-add.added{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border-color:var(--SmartThemeBodyColor,#111);pointer-events:none;}
.nico-ne-rl{background:none;border:none;padding:0 4px;font-size:13px;line-height:1;color:var(--SmartThemeBodyColor,#111);opacity:.42;cursor:pointer;flex-shrink:0;transition:opacity .2s,transform .2s;}
.nico-ne-rl:active{transform:scale(.86);opacity:.9;}
.nico-ne-pl-body{margin:2px 0 6px 0;padding-left:6px;border-left:2px solid var(--SmartThemeBorderColor,rgba(0,0,0,.1));}
.nico-ne-tr{display:flex;align-items:center;gap:7px;padding:4px 2px;font-size:11px;cursor:pointer;}
.nico-ne-tr:active{background:var(--SmartThemeChatTintColor,#f0f0f2);}
.nico-ne-tr.done{opacity:.45;}
.nico-ne-tr .idx{font-size:10px;opacity:.4;width:16px;flex-shrink:0;text-align:right;}
.nico-ne-tr .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--SmartThemeBodyColor,#222);}
.nico-ne-tr .ar{font-size:10px;opacity:.45;max-width:38%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;}
.nico-ne-pl-act{display:flex;gap:6px;margin:6px 0 4px;}
.nico-ne-pl-act button{flex:1;background:var(--SmartThemeChatTintColor,#f0f0f2);border:none;border-radius:8px;padding:5px 0;font-size:10px;font-weight:700;color:var(--SmartThemeBodyColor,#111);cursor:pointer;transition:transform .18s;}
.nico-ne-pl-act button:active{transform:scale(.96);}
.nico-ne-more{font-size:10px;opacity:.45;padding:5px 2px;text-align:center;}
.nico-ne-more-btn{opacity:.9;font-size:11px;font-weight:600;padding:9px 2px;cursor:pointer;color:var(--SmartThemeBodyColor,#111);border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.05));transition:opacity .15s;}
.nico-ne-more-btn:active{opacity:.5;}
.nico-ne-more-btn.on{opacity:.4;}
.nico-ne-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;padding:2px 2px 8px;margin-bottom:4px;background:var(--SmartThemeBlurTintColor,#fff);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.06));}
.nico-ne-top-kw{flex:1;min-width:0;font-size:12px;font-weight:700;color:var(--SmartThemeBodyColor,#111);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-ne-top-cnt{flex-shrink:0;font-size:10px;opacity:.55;color:var(--SmartThemeBodyColor,#111);font-variant-numeric:tabular-nums;}
.nico-ne-top-x{flex-shrink:0;font-size:11px;font-weight:600;color:var(--SmartThemeBodyColor,#111);opacity:.9;background:rgba(127,127,127,.13);border:none;padding:5px 10px;border-radius:9px;cursor:pointer;line-height:1;transition:opacity .15s,transform .15s;}
.nico-ne-top-x:active{opacity:.45;transform:scale(.94);}
.nico-ne-skel{padding:14px 2px;font-size:11px;opacity:.42;text-align:center;}
.nico-m-tit{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%;color:var(--SmartThemeBodyColor,#111);}
.nico-m-tmr{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--SmartThemeBodyColor,#000);font-weight:500;}
.nico-m-tmr input[type="number"]::-webkit-inner-spin-button,
.nico-m-tmr input[type="number"]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0;}
.nico-m-tmr input[type="number"]{-moz-appearance:textfield;}
.nico-m-tmr input{width:36px;background:var(--SmartThemeChatTintColor,#f0f0f2);border:none;border-radius:6px;text-align:center;font-size:12px;font-weight:600;color:var(--SmartThemeBodyColor,#222);padding:4px 0;outline:none;transition:all .2s;}
.nico-m-tmr input:focus{background:var(--SmartThemeChatTintColor,#e8e8eb);box-shadow:inset 0 0 0 1px var(--SmartThemeBorderColor,rgba(0,0,0,0.1));}
.nico-m-tmr button{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border:none;border-radius:12px;padding:4px 12px;font-size:10px;font-weight:700;letter-spacing:0.5px;cursor:pointer;transition:all .2s cubic-bezier(0.25,0.8,0.25,1);}
.nico-m-tmr button:active{transform:scale(0.92);}
.nico-m-tmr button.on{background:var(--nico-ink);box-shadow:0 2px 8px rgba(239,68,68,0.3);}
.nico-m-ctr{display:flex;justify-content:space-around;align-items:center;}
.nico-m-ctr svg{width:20px;height:20px;fill:var(--SmartThemeBodyColor,#222);cursor:pointer;transition:opacity .2s;}
.nico-m-ctr svg:active{opacity:0.5;}
.nico-m-lst{display:none;max-height:110px;overflow-y:auto;margin-top:10px;border-top:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.06));padding-top:6px;scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;}
.nico-m-lst::-webkit-scrollbar{display:none;}
.nico-m-lst.show{display:block;}
.nico-s-it{font-size:12px;padding:6px;cursor:pointer;border-radius:4px;color:var(--SmartThemeBodyColor,#444);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:8px;}
.nico-s-it:hover{background:var(--SmartThemeChatTintColor,rgba(0,0,0,0.03));}
.nico-s-it.on{color:var(--SmartThemeBodyColor,#000);font-weight:700;background:var(--SmartThemeChatTintColor,rgba(0,0,0,0.04));}
.nico-s-it .nico-s-nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-s-cv{width:38px;height:38px;border-radius:8px;object-fit:cover;flex-shrink:0;background:var(--SmartThemeChatTintColor,rgba(0,0,0,0.05));display:block;}
.nico-s-cv.ph{display:flex;align-items:center;justify-content:center;font-size:15px;opacity:.35;}
.nico-s-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;}
.nico-s-t1{font-size:12px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-s-t2{font-size:10px;line-height:1.3;opacity:.5;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-s-it.on .nico-s-t2{opacity:.62;}
.nico-s-del{flex-shrink:0;font-size:13px;line-height:1;color:var(--SmartThemeBodyColor,#000);cursor:pointer;padding:2px 5px;border-radius:4px;opacity:0;transition:opacity .2s,color .2s;background:none;border:none;}
.nico-s-it:hover .nico-s-del{opacity:1;}
.nico-s-del:active{color:var(--nico-ink);opacity:1;}
@media(hover:none){.nico-s-del{opacity:.4;}}
.nico-s-rf{flex-shrink:0;font-size:14px;line-height:1;color:var(--SmartThemeBodyColor,#000);cursor:pointer;padding:4px 7px;min-width:24px;min-height:24px;box-sizing:border-box;border-radius:4px;opacity:.5;transition:opacity .2s,color .2s;background:none;border:none;position:relative;z-index:1;touch-action:manipulation;}
.nico-s-it:hover .nico-s-rf{opacity:.9;}
.nico-s-rf:active{color:var(--nico-ink);opacity:1;}
.nico-s-rf.on{opacity:1;color:var(--nico-ink);animation:nico-srf-spin .9s linear infinite;}
@keyframes nico-srf-spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
@media(hover:none){.nico-s-rf{opacity:.8;}}
.nico-grd{display:flex;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;-webkit-overflow-scrolling:touch;transform:translateZ(0);background:var(--SmartThemeChatTintColor,#fafafa);}
.nico-grd::-webkit-scrollbar{display:none;}
.nico-g-rt{flex:0 0 100%;width:100%;position:relative;scroll-snap-align:center;background:var(--SmartThemeChatTintColor,#fafafa);overflow:hidden;}
.nico-gallery{margin:0 0 16px;flex-shrink:0;}
.nico-gallery-hdr{display:flex;align-items:center;justify-content:space-between;padding:0 16px;margin-bottom:10px;}
.nico-gallery-tit{font-size:13px;font-weight:700;color:var(--SmartThemeBodyColor,#111);letter-spacing:0.5px;}
.nico-gallery-add{background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);border:none;border-radius:12px;padding:5px 14px;font-size:11px;font-weight:700;letter-spacing:0.5px;cursor:pointer;transition:all .2s cubic-bezier(0.25,0.8,0.25,1);}
.nico-gallery-add:active{transform:scale(0.92);}
.nico-gallery-roll{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-ms-overflow-style:none;scrollbar-color:transparent transparent;-webkit-overflow-scrolling:touch;transform:translateZ(0);}
.nico-gallery-roll::-webkit-scrollbar{display:none;}
.nico-gr-item{flex:0 0 100%;width:100%;scroll-snap-align:center;background:var(--SmartThemeChatTintColor,#fafafa);display:flex;flex-direction:column;align-items:center;}
.nico-gr-item img{width:100%;height:auto;display:block;margin:0 auto;}
.nico-gr-del{background:none;border:none;color:var(--SmartThemeBodyColor,#000);opacity:.5;font-size:11px;letter-spacing:3px;cursor:pointer;padding:10px 16px 14px;display:flex;align-items:center;gap:5px;transition:color .2s,transform .2s,opacity .2s;}
.nico-gr-del:hover{color:var(--nico-ink);opacity:1;}
.nico-gr-del:active{transform:scale(0.94);}
.nico-gallery-empty{width:100%;font-size:12px;color:var(--SmartThemeBodyColor,#000);opacity:.55;text-align:center;padding:16px 0;border:1px dashed var(--SmartThemeBorderColor,rgba(0,0,0,0.14));border-radius:10px;scroll-snap-align:center;}
.nico-ed{cursor:pointer;border-bottom:1px dashed transparent;transition:border-color .2s;}
.nico-ed:hover{border-color:var(--SmartThemeBorderColor,rgba(0,0,0,0.25));}
.nico-ed[contenteditable="true"]{outline:none;caret-color:var(--SmartThemeBodyColor,#111);border-color:transparent;white-space:nowrap;max-width:96%;}
.nico-av-bx[data-edit]{cursor:pointer;}
.nico-toast{position:fixed;left:50%;bottom:80px;max-width:calc(100vw - 28px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;transform:translateX(-50%) translateY(8px);background:var(--SmartThemeBlurTintColor,rgba(0,0,0,0.78));color:var(--SmartThemeBodyColor,#fff);font-size:12px;padding:7px 16px;border-radius:18px;z-index:100000;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap;}
.nico-toast.show{opacity:1;transform:translateX(-50%) translateY(0);}
.nico-toast-act{margin-left:10px;font-weight:700;text-decoration:underline;white-space:nowrap;}
.nico-lyr-tb{position:absolute;left:0;top:0;width:100%;max-width:100%;height:100%;max-height:100%;z-index:0;pointer-events:none;overflow:hidden;contain:layout paint;box-sizing:border-box;display:flex;align-items:center;box-sizing:border-box;background:transparent;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;transition:opacity .22s ease;}
.nico-lyr-tb.suspend{opacity:0!important;}
.nico-lyr-tb.quiet .nico-lyr-tb-list,
.nico-lyr-tb.quiet .nico-lyr-tb-line{transition:none!important;}
.nico-lyr-tb.is-float{position:fixed;top:0;left:0;width:100%;height:auto;min-height:44px;background:var(--SmartThemeBlurTintColor,#fff);border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.08));box-shadow:0 2px 14px rgba(0,0,0,.06);}
.nico-lyr-tb-vp{position:relative;width:100%;height:100%;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0%,#000 5%,#000 95%,rgba(0,0,0,0) 100%);mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0%,#000 5%,#000 95%,rgba(0,0,0,0) 100%);}
.nico-lyr-tb-list{position:absolute;left:0;top:0;height:100%;display:flex;align-items:center;white-space:nowrap;will-change:transform;transform:translate3d(0,0,0);transition:transform .5s cubic-bezier(.22,.61,.36,1);}
.nico-lyr-tb-line{display:flex;align-items:center;height:100%;margin:0 13px;white-space:nowrap;color:var(--SmartThemeBodyColor,#111);font-size:calc(var(--nico-lyr-size,20px) * .62);opacity:.26;letter-spacing:.4px;transition:opacity .3s cubic-bezier(.22,.61,.36,1);}
.nico-lyr-tb-line.on{font-size:var(--nico-lyr-size,20px);font-weight:600;opacity:var(--nico-lyr-op,1);color:var(--nico-lyr-color,#fff);text-shadow:var(--nico-lyr-shadow,0 1px 2px rgba(0,0,0,.15));}
.nico-lyr-tb-line.on.gradient{background:linear-gradient(90deg,#ff6b6b,#feca57,#48dbfb,#ff9ff3);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-shadow:none;}
.nico-lyr-tb-tx{display:block;white-space:nowrap;}
.nico-lyr-tb-tr{display:none;white-space:nowrap;}
.nico-lyr-tb-line.on.two{height:auto;flex-direction:column;justify-content:center;align-items:center;line-height:1.1;gap:1px;}
.nico-lyr-tb-line.on.two .nico-lyr-tb-tr{display:block;font-size:calc(var(--nico-lyr-size,20px) * .58);font-weight:400;letter-spacing:.2px;opacity:.82;line-height:1.2;color:var(--nico-lyr-color,#fff);-webkit-text-fill-color:var(--nico-lyr-color,#fff);text-shadow:var(--nico-lyr-shadow,0 1px 2px rgba(0,0,0,.15));}
.nico-lyr-tb-line.on.two.gradient .nico-lyr-tb-tr{-webkit-text-fill-color:transparent;background:linear-gradient(90deg,#ff6b6b,#feca57,#48dbfb,#ff9ff3);-webkit-background-clip:text;background-clip:text;background-clip:text;}
#top-settings-holder.nico-lyr-tb-on > .drawer > .drawer-toggle,
#top-settings-holder.nico-lyr-tb-on > .drawer > .drawer-toggle > .drawer-icon,
#top-settings-holder.nico-lyr-tb-on > :not(.drawer):not(.nico-lyr-tb){position:relative;z-index:2;}
#top-settings-holder.nico-lyr-tb-on > .drawer > .drawer-toggle > .drawer-icon{transition:opacity .22s ease;}
#top-settings-holder.nico-lyr-tb-on.nico-lyr-tb-icons-off > .drawer > .drawer-toggle > .drawer-icon{opacity:0!important;}
.nico-danmu-set{margin:0 16px 16px;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.08));border-radius:12px;background:var(--SmartThemeChatTintColor,#fefefe);flex-shrink:0;overflow:hidden;}
.nico-danmu-hd{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;cursor:pointer;font-size:13px;font-weight:600;color:var(--SmartThemeBodyColor,#111);}
.nico-danmu-ind{font-size:11px;color:var(--nico-ink);font-weight:700;letter-spacing:1px;}
.nico-danmu-ind.off{color:var(--SmartThemeBodyColor,#000);opacity:.5;}
.nico-danmu-body{display:none;padding:12px 14px;border-top:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.06));}
.nico-danmu-body.open{display:block;}
.nico-danmu-row{display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:12px;color:var(--SmartThemeBodyColor,#333);}
.nico-danmu-row>span:first-child{min-width:56px;}
.nico-danmu-sw{width:36px;height:20px;border-radius:10px;background:var(--SmartThemeBorderColor,#ccc);cursor:pointer;position:relative;flex-shrink:0;transition:background .2s;}
.nico-danmu-sw.on{background:var(--nico-ink);}
.nico-danmu-sw::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--SmartThemeBlurTintColor,#fff);transition:left .15s;}
.nico-danmu-sw.on::after{left:18px;}
.nico-danmu-color{flex:1;padding:5px 8px;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.15));border-radius:6px;font-size:12px;outline:none;min-width:0;background:var(--SmartThemeChatTintColor,transparent);color:var(--SmartThemeBodyColor,#333);}
.nico-danmu-range{flex:1;accent-color:var(--SmartThemeBodyColor,#111);}
.nico-danmu-v{font-size:11px;color:var(--SmartThemeBodyColor,#000);opacity:.55;min-width:34px;text-align:right;}
.nico-danmu-reset{width:100%;margin-top:4px;padding:8px;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.12));border-radius:8px;background:var(--SmartThemeChatTintColor,#f5f5f7);cursor:pointer;font-size:12px;color:var(--SmartThemeBodyColor,#333);}
.nico-drg{height:36px;width:100%;display:flex;justify-content:center;align-items:center;cursor:pointer;background:var(--SmartThemeBlurTintColor,#FFF);border-top:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,0.04));flex-shrink:0;padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:content-box;position:relative;z-index:5;}
.nico-d-br{width:36px;height:4px;border-radius:4px;background:var(--SmartThemeBorderColor,rgba(0,0,0,0.12));}
#Nico-Draw-Panel.nico-theme-reset{background:#ffffff!important;color:#111111!important;}
#Nico-Draw-Panel.nico-theme-reset .nico-nav{border-bottom-color:#e5e5e5;}
#Nico-Draw-Panel.nico-theme-reset .nico-av-in{background:transparent!important;border:0!important;}
#Nico-Draw-Panel.nico-theme-reset .nico-st-l{color:#111111;opacity:.62;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-rng{border-color:#e5e5e5;background:#f5f5f7;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-in{background:#fafafa;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-nm{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-rl{color:#111111;opacity:.55;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-box{border-color:#eaeaea;background:#fefefe;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-fill{background:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-knob{background:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-pt{color:#111111;opacity:.55;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-src input{background:#f0f0f2;color:#222222;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-src input:focus{background:#e8e8eb;box-shadow:inset 0 0 0 1px #d8d8d8;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-src input::placeholder{color:#111111;opacity:.42;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-src button{background:#111111;color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-id button{background:#111111;color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-id-status{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-tit{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-tmr{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-tmr input{background:#f0f0f2;color:#222222;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-tmr input:focus{background:#e8e8eb;box-shadow:inset 0 0 0 1px #d8d8d8;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-tmr button{background:#111111;color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-res-it{border-bottom-color:#f0f0f0;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-res-name{color:#333333;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-res-add{border-color:#d8d8d8;color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-res-add:active{background:#111111;color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-res-add.added{background:#111111;color:#ffffff;border-color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-ctr svg{fill:#222222;}
#Nico-Draw-Panel.nico-theme-reset .nico-m-lst{border-top-color:#f0f0f0;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-it{color:#444444;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-it:hover{background:rgba(0,0,0,0.03);}
#Nico-Draw-Panel.nico-theme-reset .nico-s-it.on{color:#000000;background:rgba(0,0,0,0.04);}
#Nico-Draw-Panel.nico-theme-reset .nico-s-del{color:#000000;}
#Nico-Draw-Panel.nico-theme-reset .nico-s-del:active{color:var(--nico-ink);}
#Nico-Draw-Panel.nico-theme-reset .nico-s-rf{color:#000000;}
#Nico-Draw-Panel.nico-theme-reset .nico-grd{background:#fafafa;}
#Nico-Draw-Panel.nico-theme-reset .nico-g-rt{background:#fafafa;}
#Nico-Draw-Panel.nico-theme-reset .nico-gallery-tit{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-gallery-add{background:#111111;color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-gallery-roll{background:transparent;}
#Nico-Draw-Panel.nico-theme-reset .nico-gr-item{background:#fafafa;}
#Nico-Draw-Panel.nico-theme-reset .nico-gr-del{color:#000000;opacity:.5;}
#Nico-Draw-Panel.nico-theme-reset .nico-gr-del:hover{color:var(--nico-ink);opacity:1;}
#Nico-Draw-Panel.nico-theme-reset .nico-gallery-empty{color:#000000;opacity:.55;border-color:#d8d8d8;}
#Nico-Draw-Panel.nico-theme-reset .nico-ed:hover{border-color:rgba(0,0,0,0.25);}
#Nico-Draw-Panel.nico-theme-reset .nico-ed[contenteditable="true"]{caret-color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-toast{background:rgba(0,0,0,0.78);color:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-set{border-color:#eaeaea;background:#fefefe;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-hd{color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-ind.off{color:#000000;opacity:.5;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-body{border-top-color:#f0f0f0;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-row{color:#333333;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-sw{background:#cccccc;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-color{border-color:#d8d8d8;background:transparent;color:#333333;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-range{accent-color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-v{color:#000000;opacity:.55;}
#Nico-Draw-Panel.nico-theme-reset .nico-danmu-reset{border-color:#d8d8d8;background:#f5f5f7;color:#333333;}
#Nico-Draw-Panel.nico-theme-reset .nico-drg{background:#ffffff;border-top-color:#f0f0f0;}
#Nico-Draw-Panel.nico-theme-reset .nico-d-br{background:#d8d8d8;}
.nico-theme-btn{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:none;border-radius:8px;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:.45;transition:opacity .2s,background .2s,transform .15s;padding:0;flex-shrink:0;}
.nico-theme-btn:hover{opacity:.85;background:rgba(0,0,0,0.05);}
.nico-theme-btn:active{transform:translateY(-50%) scale(0.9);}
.nico-theme-btn svg{width:16px;height:16px;fill:currentColor;}
#Nico-Draw-Panel.nico-theme-reset .nico-theme-btn{opacity:.7;}
#Nico-Draw-Panel.nico-theme-reset .nico-theme-btn:hover{background:rgba(0,0,0,0.06);opacity:1;}
#Nico-Draw-Panel .nico-pl button,#Nico-Draw-Panel .nico-pl input{font-family:inherit;}
#Nico-Draw-Panel .nico-pl{position:absolute;inset:0;z-index:50;background:var(--SmartThemeBlurTintColor,#fff);color:var(--SmartThemeBodyColor,#111);display:none;flex-direction:column;contain:content;}
#Nico-Draw-Panel .nico-pl.show{display:flex;}
.nico-pl-view{flex:1 1 0;min-height:0;display:none;flex-direction:column;}
.nico-pl.show[data-view="detail"] .nico-pl-view-detail{display:flex;}
.nico-pl.show:not([data-view="detail"]) .nico-pl-view-center{display:flex;}
.nico-pl-hd{height:52px;flex-shrink:0;display:flex;align-items:center;gap:6px;padding:0 10px;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.1));}
.nico-pl-hd-t{flex:1;min-width:0;text-align:center;font-size:14px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 4px;}
.nico-pl-x,.nico-pl-back{width:32px;height:32px;border:none;background:transparent;font-size:22px;line-height:1;color:var(--SmartThemeBodyColor,#111);opacity:.6;cursor:pointer;border-radius:8px;flex-shrink:0;padding:0;}
.nico-pl-back{font-size:28px;}
.nico-pl-x:hover,.nico-pl-back:hover{opacity:1;}
.nico-pl-hd-btn{border:none;background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);font-size:11px;font-weight:700;border-radius:12px;padding:6px 12px;cursor:pointer;flex-shrink:0;letter-spacing:.5px;}
.nico-pl-hd-btn:active{transform:scale(.93);}
.nico-pl-body{flex:1;min-height:0;overflow-y:auto;padding:14px 16px 26px;}
.nico-pl-sec{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:1px;opacity:.5;margin:2px 2px 10px;}
.nico-pl-add{border:none;background:transparent;color:var(--SmartThemeBodyColor,#111);font-size:11px;font-weight:700;letter-spacing:.5px;cursor:pointer;opacity:.7;padding:3px 8px;border-radius:10px;}
.nico-pl-add:hover{opacity:1;background:rgba(0,0,0,.05);}
.nico-pl-rows{display:flex;flex-direction:column;gap:8px;margin-bottom:18px;}
.nico-pl-row{display:flex;align-items:center;gap:12px;width:100%;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.08));background:var(--SmartThemeChatTintColor,rgba(255,255,255,.6));border-radius:14px;padding:10px 12px;cursor:pointer;text-align:left;transition:transform .15s,border-color .2s;}
.nico-pl-row:active{transform:scale(.98);border-color:rgba(0,0,0,.22);}
.nico-pl-ico{width:42px;height:42px;border-radius:50%;overflow:hidden;flex-shrink:0;background:rgba(0,0,0,.06);display:flex;align-items:center;justify-content:center;}
.nico-pl-ico img{width:100%;height:100%;object-fit:cover;}
.nico-pl-ico svg{width:20px;height:20px;fill:var(--SmartThemeBodyColor,#111);opacity:.7;}
.nico-pl-meta{flex:1;min-width:0;}
.nico-pl-nm{display:block;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.nico-pl-sub{display:block;font-size:11px;opacity:.5;margin-top:2px;}
.nico-pl-cur{font-style:normal;font-size:9px;background:var(--nico-ink);color:var(--nico-soft);border-radius:4px;padding:1px 5px;margin-left:6px;vertical-align:middle;font-weight:700;}
.nico-pl-menu{flex-shrink:0;width:28px;height:28px;border:none;background:transparent;font-size:17px;line-height:1;opacity:.45;cursor:pointer;border-radius:8px;color:var(--SmartThemeBodyColor,#111);padding:0;}
.nico-pl-menu:hover{opacity:1;background:rgba(0,0,0,.06);}
.nico-pl-empty{font-size:12px;opacity:.5;padding:14px 8px;border:1px dashed var(--SmartThemeBorderColor,rgba(0,0,0,.15));border-radius:12px;text-align:center;margin-bottom:8px;}
.nico-pl-d-meta{font-size:11px;opacity:.5;margin:0 2px 10px;}
.nico-pl-songs{display:flex;flex-direction:column;}
.nico-pl-song{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.06));cursor:pointer;border-radius:6px;}
.nico-pl-song:active{background:rgba(0,0,0,.03);}
.nico-pl-song-i{width:22px;font-size:11px;opacity:.45;text-align:center;flex-shrink:0;font-variant-numeric:tabular-nums;}
.nico-pl-song-m{flex:1;min-width:0;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.nico-pl-song-x{flex-shrink:0;border:none;background:transparent;color:var(--SmartThemeBodyColor,#111);font-size:15px;line-height:1;opacity:.4;cursor:pointer;padding:2px 8px;border-radius:8px;}
.nico-pl-song-r{flex-shrink:0;border:none;background:transparent;color:var(--SmartThemeBodyColor,#111);font-size:14px;line-height:1;opacity:.42;cursor:pointer;padding:2px 6px;border-radius:8px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}
.nico-pl-song-r:active{opacity:.85;}
.nico-pl-song-x:hover{color:var(--nico-ink);opacity:1;}
.nico-pl-pick{position:absolute;inset:0;z-index:60;background:rgba(0,0,0,.32);display:none;align-items:flex-end;justify-content:center;}
.nico-pl-pick.show{display:flex;animation:nicoPlFade .2s ease;}
@keyframes nicoPlFade{from{opacity:0;}to{opacity:1;}}
.nico-pl-pick-card{width:100%;max-height:72%;display:flex;flex-direction:column;background:var(--SmartThemeBlurTintColor,#fff);border-radius:20px 20px 0 0;padding:10px 14px 14px;animation:nicoPlUp .28s cubic-bezier(.25,.8,.25,1);}
@keyframes nicoPlUp{from{transform:translateY(100%);}to{transform:translateY(0);}}
.nico-pl-pick-hd{display:flex;align-items:center;justify-content:space-between;padding:6px 4px 10px;font-size:14px;font-weight:700;}
.nico-pl-pick-hd button{border:none;background:transparent;font-size:20px;line-height:1;opacity:.55;cursor:pointer;color:var(--SmartThemeBodyColor,#111);width:30px;height:30px;padding:0;}
.nico-pl-pick-in{border:none;background:var(--SmartThemeChatTintColor,rgba(0,0,0,.04));border-radius:10px;padding:9px 12px;font-size:12px;outline:none;color:var(--SmartThemeBodyColor,#111);margin-bottom:8px;}
.nico-pl-pick-rows{overflow-y:auto;min-height:0;display:flex;flex-direction:column;gap:6px;padding-bottom:4px;}
.nico-pl-pick-rows .nico-pl-row{padding:8px 10px;border-radius:12px;}
.nico-pl-pick-rows .nico-pl-ico{width:34px;height:34px;}
.nico-pl-pick-new{display:flex;align-items:center;justify-content:center;gap:8px;padding:11px;border:1px dashed var(--SmartThemeBorderColor,rgba(0,0,0,.18));border-radius:12px;font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:var(--SmartThemeBodyColor,#111);width:100%;margin-top:2px;}
.nico-pl-pick-new:hover{background:rgba(0,0,0,.04);}
.nico-pl-modal{position:absolute;inset:0;z-index:70;background:rgba(0,0,0,.32);display:none;align-items:center;justify-content:center;padding:28px;}
.nico-pl-modal.show{display:flex;animation:nicoPlFade .18s ease;}
.nico-pl-modal-card{width:100%;background:var(--SmartThemeBlurTintColor,#fff);border-radius:18px;overflow:hidden;animation:nicoPlPop .22s cubic-bezier(.25,.8,.25,1);}
@keyframes nicoPlPop{from{transform:scale(.94);opacity:0;}to{transform:scale(1);opacity:1;}}
.nico-pl-modal-t{padding:16px 16px 6px;font-size:14px;font-weight:700;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-pl-modal-in{margin:10px 16px 14px;width:calc(100% - 32px);box-sizing:border-box;border:none;background:var(--SmartThemeChatTintColor,rgba(0,0,0,.04));border-radius:10px;padding:10px 12px;font-size:13px;outline:none;color:var(--SmartThemeBodyColor,#111);}
.nico-pl-modal-acts{display:flex;border-top:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.08));}
.nico-pl-modal-acts button{flex:1;border:none;background:transparent;padding:12px 0;font-size:13px;cursor:pointer;color:var(--SmartThemeBodyColor,#111);}
.nico-pl-modal-acts button.primary{font-weight:700;color:var(--nico-ink);}
.nico-pl-modal-sep{width:1px;background:var(--SmartThemeBorderColor,rgba(0,0,0,.08));}
.nico-pl-modal-list button{display:block;width:100%;text-align:left;border:none;background:transparent;padding:13px 18px;font-size:13px;cursor:pointer;color:var(--SmartThemeBodyColor,#111);border-bottom:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.06));}
.nico-pl-modal-list button.danger{color:var(--nico-ink);}
.nico-pl-modal-list button:active{background:rgba(0,0,0,.04);}
.nico-s-pl{flex-shrink:0;font-size:15px;line-height:1;color:var(--SmartThemeBodyColor,#000);cursor:pointer;padding:2px 6px;border-radius:4px;opacity:.35;transition:opacity .2s,color .15s;background:none;border:none;}
.nico-s-it:hover .nico-s-pl{opacity:1;}
.nico-s-pl:active{color:var(--nico-ink);}
@media(hover:none){.nico-s-pl,.nico-s-del{opacity:.5;}}
.nico-m-res-pick{background:none;border:1px solid var(--SmartThemeBorderColor,rgba(0,0,0,.18));border-radius:50%;width:25px;height:25px;font-size:15px;line-height:1;color:var(--SmartThemeBodyColor,#111);cursor:pointer;flex-shrink:0;padding:0;transition:transform .15s,background .15s,color .15s;}
.nico-m-res-pick:active{transform:scale(.9);background:var(--SmartThemeBodyColor,#111);color:var(--SmartThemeBlurTintColor,#fff);}
#Nico-Draw-Panel.nico-theme-reset .nico-pl{background:#ffffff;color:#111111;}
#Nico-Draw-Panel.nico-theme-reset .nico-pl-row{background:#fefefe;}
#Nico-Draw-Panel.nico-theme-reset .nico-pl-pick-card,#Nico-Draw-Panel.nico-theme-reset .nico-pl-modal-card{background:#ffffff;}
#Nico-Draw-Panel.nico-theme-reset .nico-pl-pick-in,#Nico-Draw-Panel.nico-theme-reset .nico-pl-modal-in{background:#f0f0f2;color:#222222;}
#Nico-Draw-Panel{--nico-ink:#0f1419;--nico-ink2:#536471;--nico-line:#eff3f4;--nico-hair:#cfd9de;--nico-soft:#f7f9f9;}
#Nico-Draw-Panel.nico-mono-dark{--nico-ink:#e7e9ea;--nico-ink2:#8b98a5;--nico-line:#2f3b47;--nico-hair:#3a4652;--nico-soft:#1e2a35;}
#Nico-Draw-Panel .nico-danmu-sw{width:38px;height:20px;border-radius:999px;background:var(--nico-hair);}
#Nico-Draw-Panel .nico-danmu-sw.on{background:var(--nico-ink);}
#Nico-Draw-Panel .nico-danmu-sw::after{background:#ffffff;}
#Nico-Draw-Panel .nico-danmu-sw.on::after{background:var(--nico-soft);}
#Nico-Draw-Panel .nico-danmu-ind{color:var(--nico-ink2);font-weight:700;letter-spacing:.5px;}
.nico-danmu-ind.off{color:var(--nico-ink2);opacity:.55;}
.nico-m-tmr button.on{background:var(--nico-ink);color:var(--nico-soft);box-shadow:none;}
.nico-m-res-badge{background:var(--nico-soft);color:var(--nico-ink);border:1px solid var(--nico-hair);}
.nico-s-rf:active,.nico-s-pl:active{color:var(--nico-ink);}
.nico-s-del:active,.nico-gr-del:hover{color:var(--nico-ink);}
.nico-m-src button,.nico-m-id button,.nico-gallery-add,.nico-pl-add,.nico-pl-hd-btn{background:var(--nico-ink);color:var(--nico-soft);border-radius:999px;}
.nico-m-src button:active,.nico-m-id button:active,.nico-gallery-add:active{transform:scale(.96);opacity:.85;}
.nico-m-res-add{border-radius:999px;border-color:var(--nico-hair);}
.nico-danmu-reset{border-radius:999px;border-color:var(--nico-hair);background:transparent;}
.nico-nav{border-bottom-color:var(--nico-line);font-weight:800;letter-spacing:-.2px;}
.nico-hlt{border-bottom-color:var(--nico-line);}
.nico-st-l,.nico-s-rl,.nico-m-pt,.nico-m-id-status,.nico-m-res-name,.nico-danmu-v{color:var(--nico-ink2);opacity:1;}
.nico-m-box,.nico-danmu-set{border-color:var(--nico-line);border-radius:16px;background:transparent;}
.nico-danmu-body,.nico-m-lst{border-top-color:var(--nico-line);}
.nico-m-src input,.nico-m-tmr input{border-radius:999px;background:var(--nico-soft);}
.nico-m-fill,.nico-m-knob{background:var(--nico-ink);box-shadow:none;}
.nico-danmu-color{border-radius:999px;border-color:var(--nico-hair);}
.nico-drg{border-top-color:var(--nico-line);background:transparent;}
.nico-d-br{background:var(--nico-hair);}
.nico-s-it.on{background:var(--nico-soft);}
#Nico-Draw-Panel .nico-st-l,#Nico-Draw-Panel .nico-s-rl{text-transform:uppercase;letter-spacing:.7px;font-size:10px;}
#Nico-Draw-Panel .nico-danmu-row>span:first-child{color:var(--nico-ink2);font-weight:600;letter-spacing:.2px;}
#Nico-Draw-Panel .nico-danmu-hd{font-weight:700;letter-spacing:-.1px;}
#Nico-Draw-Panel .nico-nav-txt{font-weight:800;letter-spacing:-.3px;}
#Nico-Draw-Panel .nico-s-rng{border-color:var(--nico-line);}
#Nico-Draw-Panel .nico-av-bx{background:var(--nico-line);}
#Nico-Draw-Panel .nico-m-vol svg{fill:none;stroke:var(--nico-ink);}
#Nico-Draw-Panel .nico-danmu-tip{font-size:11px;line-height:1.55;color:var(--nico-ink2);margin-top:2px;}
#Nico-Draw-Panel .nico-danmu-test{border:1px solid var(--nico-hair);border-radius:999px;background:transparent;color:var(--nico-ink);font-size:11px;font-weight:700;padding:5px 14px;cursor:pointer;flex-shrink:0;}
#Nico-Draw-Panel .nico-danmu-test:active{background:var(--nico-ink);color:var(--nico-soft);}
#Nico-Draw-Panel #nico-ncm-st{min-width:auto;max-width:52%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.nico-m-vol{display:flex;align-items:center;gap:8px;margin:0 0 10px;flex-shrink:0;}
.nico-m-vol svg{width:15px;height:15px;fill:var(--nico-ink);opacity:.5;flex-shrink:0;}
.nico-m-vol input[type="range"]{flex:1;min-width:0;height:16px;margin:0;padding:0;background:transparent;border:0;outline:none;box-shadow:none;-webkit-appearance:none;appearance:none;accent-color:var(--nico-ink);cursor:pointer;}
.nico-m-vol input[type="range"]:focus,.nico-m-vol input[type="range"]:focus-visible{outline:none;border:0;box-shadow:none;}
.nico-m-vol input[type="range"]::-webkit-slider-runnable-track{height:3px;border:0;border-radius:3px;background:var(--SmartThemeBorderColor,rgba(0,0,0,.14));}
.nico-m-vol input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:11px;height:11px;margin-top:-4px;border:0;border-radius:50%;background:var(--nico-ink,#111);box-shadow:none;}
.nico-m-vol input[type="range"]::-moz-range-track{height:3px;border:0;border-radius:3px;background:var(--SmartThemeBorderColor,rgba(0,0,0,.14));}
.nico-m-vol input[type="range"]::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:var(--nico-ink,#111);}
.nico-m-vol-v{font-size:10px;color:var(--nico-ink2);min-width:32px;text-align:right;font-variant-numeric:tabular-nums;}
.nico-m-vol.mute svg{opacity:.22;}
/* ===== v1.74.0 收紧识别按钮行与「正在播放」之间的留白 ===== */
#Nico-Draw-Panel .nico-m-box{margin:6px 0 0!important;padding:8px 20px 14px!important;}
/* ===== v1.73.0 三个按钮对齐 IG 关注/私信/加好友；ID 下加蓝色链接 ===== */
#Nico-Draw-Panel .nico-bio-link{display:inline-flex!important;align-items:center!important;gap:5px!important;max-width:100%!important;margin:3px 0 0!important;font-size:12px!important;font-weight:500!important;line-height:1.45!important;color:#0095f6!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important;overflow:hidden!important;}
#Nico-Draw-Panel .nico-bio-link>span{overflow:hidden!important;text-overflow:ellipsis!important;}
#Nico-Draw-Panel .nico-bio-link-t{outline:none!important;cursor:pointer!important;min-width:12px!important;}
#Nico-Draw-Panel .nico-bio-link-t[contenteditable="true"]{cursor:text!important;text-overflow:clip!important;box-shadow:inset 0 -1px 0 rgba(0,149,246,.55)!important;}
#Nico-Draw-Panel .nico-bio-link svg{width:13px!important;height:13px!important;flex:0 0 13px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.9!important;stroke-linecap:round!important;stroke-linejoin:round!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-bio-link{color:#4aa0ff!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id #nico-mu-pl-btn{flex:0 0 40px!important;width:40px!important;min-width:40px!important;max-width:40px!important;padding:0!important;border:0!important;border-radius:10px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-shadow:none!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-m-id #nico-mu-pl-btn{background:rgba(255,255,255,.07)!important;color:#f2f2f4!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id #nico-mu-pl-btn:active{transform:scale(.95)!important;opacity:.75!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id #nico-mu-pl-btn svg{width:19px!important;height:19px!important;flex:0 0 19px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.7!important;stroke-linecap:round!important;stroke-linejoin:round!important;}
/* ===== 播放进度条只保留内侧轨道条与已播亮条，不画圆点/星星手柄 ===== */
#Nico-Draw-Panel .nico-m-knob,
#Nico-Draw-Panel .nico-m-bar:active .nico-m-knob{display:none!important;width:0!important;height:0!important;opacity:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-st-v:empty::before{content:"—";color:var(--m-sub,#8a8a8e);font-weight:400;}
#Nico-Draw-Panel .nico-nav-txt:empty::before{content:"@";color:var(--m-sub,#8a8a8e);font-weight:400;}
/* ===== v1.62.0 搜索条与识别按钮对齐组件视觉 / 去掉页签按钮 ===== */
#Nico-Draw-Panel .nico-mono-console{border:0!important;background:transparent!important;border-radius:0!important;overflow:visible!important;padding:0!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-src{margin:0 0 8px!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar{height:42px!important;padding:0 14px!important;border:0!important;border-bottom:0!important;border-radius:10px!important;background:var(--m-fill,#f4f4f5)!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar .nico-ne-bar-ico{width:15px!important;height:15px!important;flex:0 0 15px!important;color:var(--m-sub,#71717a)!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar #nico-mu-search-in{flex:1 1 auto!important;min-width:0!important;height:100%!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;font-size:13px!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar #nico-mu-search-in::placeholder{color:var(--m-sub,#71717a)!important;opacity:1!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar .nico-ne-go{display:none!important;width:0!important;min-width:0!important;padding:0!important;margin:0!important;border:0!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id{flex-wrap:wrap!important;gap:8px!important;padding:0!important;margin:0!important;align-items:stretch!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button{flex:1 1 0!important;height:40px!important;border:0!important;border-radius:10px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:13px!important;font-weight:500!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id button:active{opacity:.72!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id-status{display:none!important;flex:1 1 100%!important;width:100%!important;text-align:center!important;font-size:11px!important;line-height:1.5!important;color:var(--m-sub,#71717a)!important;margin:6px 0 0!important;}
#Nico-Draw-Panel .nico-mono-console .nico-m-id-status:not(:empty){display:block!important;}
#Nico-Draw-Panel .nico-m-tabs{display:none!important;}
/* ===== v1.63.0 恢复三页滑动 + iOS 分页指示 ===== */
#Nico-Draw-Panel .nico-pg-dots{display:none!important;align-items:center!important;justify-content:center!important;gap:5px!important;height:13px!important;padding:0!important;margin:2px 0 -2px!important;}
#Nico-Draw-Panel:has(#nico-mu-res.show) .nico-pg-dots{display:flex!important;}
#Nico-Draw-Panel .nico-pg-dots i{width:5px!important;height:5px!important;border-radius:50%!important;background:var(--m-sub,#71717a)!important;opacity:.26!important;transition:background .18s ease,opacity .18s ease,transform .18s ease!important;}
#Nico-Draw-Panel .nico-pg-dots i.on{background:var(--m-sub,#71717a)!important;opacity:1!important;transform:scale(1.2)!important;}
/* ===== v1.64.0 收藏并入我的歌单第二页 + 结果区/歌单区分隔 ===== */
#Nico-Draw-Panel #nico-mu-lsthd{margin-top:16px!important;padding-top:2px!important;border-top:1px solid var(--m-line,#ececef)!important;}
#Nico-Draw-Panel.nico-mono-dark #nico-mu-lsthd{border-top-color:rgba(242,242,244,.14)!important;}
#Nico-Draw-Panel .nico-m-lst-dots{display:inline-flex!important;align-items:center!important;gap:4px!important;margin-left:auto!important;padding-left:8px!important;}
#Nico-Draw-Panel .nico-m-lst-dots i{width:4px!important;height:4px!important;border-radius:50%!important;background:var(--m-sub,#71717a)!important;opacity:.26!important;transition:opacity .18s ease!important;}
#Nico-Draw-Panel .nico-m-lst-dots i.on{opacity:1!important;}
#Nico-Draw-Panel #nico-mu-lst.nico-pg-l,#Nico-Draw-Panel #nico-mu-lst.nico-pg-r{animation:nicoPgInR .22s ease both!important;}
#Nico-Draw-Panel #nico-mu-lst.nico-pg-r{animation-name:nicoPgInL!important;}
/* ===== v1.65.0 去多余竖条 / 分割线改内凹淡线 ===== */
#Nico-Draw-Panel .nico-ne-pl-body{border-left:0!important;padding-left:0!important;}
#Nico-Draw-Panel .nico-ne-row{border-bottom:0!important;box-shadow:inset 0 -1px 0 var(--m-line,#ececef),inset 0 -3px 4px -3px rgba(0,0,0,.05)!important;}
#Nico-Draw-Panel .nico-ne-more-btn{border-bottom:0!important;box-shadow:inset 0 1px 0 var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-m-box{border-top:0!important;box-shadow:inset 0 1px 0 var(--m-line,#ececef),inset 0 3px 4px -3px rgba(0,0,0,.05)!important;}
#Nico-Draw-Panel #nico-mu-lsthd{border-top:0!important;box-shadow:inset 0 1px 0 var(--m-line,#ececef),inset 0 3px 4px -3px rgba(0,0,0,.05)!important;}
#Nico-Draw-Panel .nico-m-lst{border-top:0!important;}
#Nico-Draw-Panel .nico-danmu-set,#Nico-Draw-Panel .nico-gallery,#Nico-Draw-Panel .nico-drg,#Nico-Draw-Panel .nico-danmu-body{border-top:0!important;box-shadow:inset 0 1px 0 var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-nav{border-bottom:0!important;box-shadow:inset 0 -1px 0 var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-pl-hd,#Nico-Draw-Panel .nico-pl-song{border-bottom:0!important;box-shadow:inset 0 -1px 0 var(--m-line,#ececef)!important;}
/* ===== v1.66.0 设置区去线留白 / 隐藏弹幕标题行 ===== */
#Nico-Draw-Panel .nico-danmu-hd#nico-danmu-toggle{display:none!important;}
#Nico-Draw-Panel .nico-danmu-set{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;margin:0!important;padding:0!important;overflow:visible!important;}
#Nico-Draw-Panel #nico-danmu-body{display:flex!important;flex-direction:column!important;gap:15px!important;padding:16px 20px 6px!important;border:0!important;background:transparent!important;}
#Nico-Draw-Panel .nico-danmu-hd{height:auto!important;padding:20px 20px 4px!important;font-size:11px!important;font-weight:600!important;letter-spacing:.06em!important;color:var(--m-sub,#71717a)!important;background:transparent!important;}
#Nico-Draw-Panel #nico-audio-set .nico-danmu-hd,#Nico-Draw-Panel #nico-ncm-set .nico-danmu-hd,#Nico-Draw-Panel #nico-api-set .nico-danmu-hd{padding:20px 20px 2px!important;}
#Nico-Draw-Panel .nico-danmu-ind{font-size:11px!important;font-weight:500!important;color:var(--m-sub,#71717a)!important;opacity:.75!important;}
#Nico-Draw-Panel #nico-audio-ind{display:none!important;}
#Nico-Draw-Panel .nico-danmu-body.open{gap:15px!important;padding:6px 20px 12px!important;border:0!important;}
#Nico-Draw-Panel #nico-audio-body,#Nico-Draw-Panel #nico-ncm-body,#Nico-Draw-Panel #nico-api-body{padding:6px 20px 12px!important;gap:15px!important;}
#Nico-Draw-Panel .nico-danmu-more{border-top:0!important;padding-top:0!important;margin-top:0!important;gap:15px!important;}
#Nico-Draw-Panel .nico-danmu-range{height:2px!important;background:var(--m-line,#e4e4e7)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-danmu-range{background:rgba(242,242,244,.18)!important;}
#Nico-Draw-Panel .nico-danmu-range::-webkit-slider-thumb{width:13px!important;height:13px!important;margin-top:-5px!important;}
#Nico-Draw-Panel .nico-danmu-reset{border:0!important;background:var(--m-fill,#f4f4f5)!important;height:34px!important;padding:0!important;border-radius:10px!important;font-size:12px!important;font-weight:500!important;color:var(--m-fg,#0b0b0c)!important;margin:4px 0 6px!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-danmu-reset:active{opacity:.7!important;}
#Nico-Draw-Panel .nico-danmu-hex{border:0!important;background:var(--m-fill,#f4f4f5)!important;border-radius:9px!important;height:30px!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-danmu-hex:focus-within{box-shadow:0 0 0 2px rgba(127,127,127,.22)!important;}
#Nico-Draw-Panel .nico-danmu-color{border:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-danmu-slbl{font-size:11.5px!important;font-weight:500!important;color:var(--m-sub,#71717a)!important;}
#Nico-Draw-Panel .nico-danmu-v{font-size:11.5px!important;font-weight:500!important;opacity:.9!important;}
/* ===== v1.67.0 设置区合并 ===== */
#Nico-Draw-Panel #nico-audio-set,#Nico-Draw-Panel #nico-ncm-set,#Nico-Draw-Panel #nico-api-set{display:none!important;}
#Nico-Draw-Panel #nico-danmu-body .nico-danmu-row{min-height:22px!important;font-size:12.5px!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel #nico-danmu-body .nico-danmu-row>span:first-child{font-size:12.5px!important;font-weight:500!important;color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-gallery{padding-bottom:20px!important;}
/* ===== v1.68.0 结果区分页行加收起箭头 / 我的歌单与下方留距 ===== */
#Nico-Draw-Panel .nico-pg-dots{position:relative!important;height:20px!important;margin:0 0 2px!important;}
#Nico-Draw-Panel .nico-pg-dw{display:inline-flex!important;align-items:center!important;gap:5px!important;}
#Nico-Draw-Panel .nico-pg-close{position:absolute!important;right:0!important;top:50%!important;transform:translateY(-50%)!important;width:22px!important;height:22px!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;color:var(--m-sub,#71717a)!important;opacity:.62!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-pg-close svg{width:15px!important;height:15px!important;}
#Nico-Draw-Panel .nico-pg-close:active{opacity:1!important;transform:translateY(-50%) scale(.9)!important;}
#Nico-Draw-Panel #nico-mu-lst{max-height:150px!important;padding:2px 0 4px!important;margin:8px 0 14px!important;}
#Nico-Draw-Panel #nico-mu-lst .nico-s-it:last-child{margin-bottom:2px!important;}
/* ===== v1.69.0 去线改标题分隔 / 搜索按钮回归 ===== */
#Nico-Draw-Panel .nico-ne-row{border-bottom:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-m-box{border-top:0!important;box-shadow:none!important;}
#Nico-Draw-Panel #nico-mu-lsthd{border-top:0!important;box-shadow:none!important;margin-top:18px!important;}
#Nico-Draw-Panel .nico-ne-more-btn{border-bottom:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-nav{border-bottom:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-pl-hd,#Nico-Draw-Panel .nico-pl-song{border-bottom:0!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-pg-dots{height:26px!important;margin:2px 0 0!important;padding:0 2px!important;align-items:center!important;justify-content:space-between!important;position:relative!important;}
#Nico-Draw-Panel .nico-pg-ttl{font-size:11px!important;font-weight:600!important;letter-spacing:.05em!important;color:var(--m-sub,#71717a)!important;opacity:.9!important;}
#Nico-Draw-Panel .nico-pg-dw{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;display:inline-flex!important;align-items:center!important;gap:5px!important;}
#Nico-Draw-Panel .nico-pg-close{top:50%!important;right:2px!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar .nico-ne-go{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;width:auto!important;min-width:0!important;height:30px!important;padding:0 14px!important;margin:0 0 0 4px!important;border:0!important;border-radius:9px!important;background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#ffffff)!important;font-size:12px!important;font-weight:600!important;letter-spacing:0!important;line-height:1!important;box-shadow:none!important;cursor:pointer!important;opacity:1!important;}
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar .nico-ne-go:active{opacity:.7!important;}

/* ===== v1.76.0 底部上滑键上方不再有线 ===== */
#Nico-Draw-Panel .nico-drg{border-top:0!important;box-shadow:none!important;background:transparent!important;}


/* ===== v1.78.0 星星拉长并从深到浅渐变 ===== */
#Nico-Draw-Panel .nico-gallery{border-top:0!important;box-shadow:none!important;padding-top:19px!important;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='14' viewBox='0 0 230 14'%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23888894' transform='translate(11,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%2391919c' transform='translate(34,7) scale(0.56)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%239999a5' transform='translate(52,7) scale(0.3)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23a2a2ad' transform='translate(74,7) scale(0.66)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23ababb5' transform='translate(96,7) scale(0.32)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23b3b3be' transform='translate(118,7) scale(0.54)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23bcbcc6' transform='translate(138,7) scale(0.28)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23c5c5ce' transform='translate(158,7) scale(0.6)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23cdcdd7' transform='translate(180,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23d6d6df' transform='translate(200,7) scale(0.46)'/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:center 4px!important;background-size:230px 14px!important;}
#Nico-Draw-Panel #nico-danmu-body{border-top:0!important;box-shadow:none!important;padding-top:23px!important;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='14' viewBox='0 0 230 14'%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23888894' transform='translate(11,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%2391919c' transform='translate(34,7) scale(0.56)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%239999a5' transform='translate(52,7) scale(0.3)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23a2a2ad' transform='translate(74,7) scale(0.66)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23ababb5' transform='translate(96,7) scale(0.32)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23b3b3be' transform='translate(118,7) scale(0.54)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23bcbcc6' transform='translate(138,7) scale(0.28)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23c5c5ce' transform='translate(158,7) scale(0.6)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23cdcdd7' transform='translate(180,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='%23d6d6df' transform='translate(200,7) scale(0.46)'/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:center 5px!important;background-size:230px 14px!important;background-color:transparent!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-gallery{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='14' viewBox='0 0 230 14'%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.66)' transform='translate(11,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.60)' transform='translate(34,7) scale(0.56)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.54)' transform='translate(52,7) scale(0.3)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.48)' transform='translate(74,7) scale(0.66)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.42)' transform='translate(96,7) scale(0.32)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.37)' transform='translate(118,7) scale(0.54)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.31)' transform='translate(138,7) scale(0.28)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.25)' transform='translate(158,7) scale(0.6)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.19)' transform='translate(180,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.13)' transform='translate(200,7) scale(0.46)'/%3E%3C/svg%3E")!important;}
#Nico-Draw-Panel.nico-mono-dark #nico-danmu-body{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='230' height='14' viewBox='0 0 230 14'%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.66)' transform='translate(11,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.60)' transform='translate(34,7) scale(0.56)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.54)' transform='translate(52,7) scale(0.3)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.48)' transform='translate(74,7) scale(0.66)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.42)' transform='translate(96,7) scale(0.32)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.37)' transform='translate(118,7) scale(0.54)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.31)' transform='translate(138,7) scale(0.28)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.25)' transform='translate(158,7) scale(0.6)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.19)' transform='translate(180,7) scale(0.34)'/%3E%3Cpath d='M0-10L2.94-3.09L10-3.09L4.05 1.18L6.18 8.09L0 3.82L-6.18 8.09L-4.05 1.18L-10-3.09L-2.94-3.09Z' fill='rgba(242,242,244,0.13)' transform='translate(200,7) scale(0.46)'/%3E%3C/svg%3E")!important;}


/* ===== v1.80.0 帖子图等比例完整显示 + 黑白图标 + 头像名称可改 ===== */
#Nico-Draw-Panel .nico-gallery{padding:19px 16px 18px!important;}
#Nico-Draw-Panel .nico-gal-post{background:var(--m-bg,#fff)!important;border-radius:16px!important;overflow:hidden!important;box-shadow:0 1px 2px rgba(0,0,0,.05),0 8px 22px -14px rgba(0,0,0,.18)!important;}
#Nico-Draw-Panel .nico-gal-head{display:flex!important;align-items:center!important;gap:10px!important;padding:11px 14px!important;}
#Nico-Draw-Panel .nico-gal-ava{width:34px!important;height:34px!important;flex:0 0 34px!important;border-radius:50%!important;background-color:var(--m-fill,#f4f4f5)!important;background-position:center!important;background-size:cover!important;background-repeat:no-repeat!important;box-shadow:inset 0 0 0 1px var(--m-line,#ececef)!important;position:relative!important;cursor:pointer!important;transition:transform .15s!important;overflow:hidden!important;}
#Nico-Draw-Panel .nico-gal-ava:active{transform:scale(.93)!important;}
#Nico-Draw-Panel .nico-gal-ava::after{content:''!important;position:absolute!important;inset:0!important;border-radius:50%!important;background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23b9b9c2'%3E%3Ccircle cx='12' cy='8.2' r='3.8'/%3E%3Cpath d='M4.4 20.2c0-3.9 3.4-6.3 7.6-6.3s7.6 2.4 7.6 6.3z'/%3E%3C/svg%3E") center/19px 19px no-repeat!important;}
#Nico-Draw-Panel .nico-gal-ava.has-pic::after{display:none!important;}
#Nico-Draw-Panel .nico-gal-who{flex:1!important;min-width:0!important;}
#Nico-Draw-Panel .nico-gal-name{font-size:13px!important;font-weight:700!important;line-height:1.4!important;color:var(--m-fg,#0b0b0c)!important;cursor:text!important;outline:none!important;border-radius:5px!important;padding:0 3px!important;margin:0 -3px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;display:block!important;}
#Nico-Draw-Panel .nico-gal-name:focus{background:var(--m-fill,#f4f4f5)!important;white-space:normal!important;word-break:break-all!important;text-overflow:clip!important;}
#Nico-Draw-Panel .nico-gal-sub{font-size:11px!important;line-height:1.3!important;color:var(--m-sub,#71717a)!important;margin-top:1px!important;}
#Nico-Draw-Panel .nico-gallery-add{height:31px!important;padding:0 15px!important;border:0!important;border-radius:999px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:12px!important;font-weight:600!important;letter-spacing:0!important;cursor:pointer!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-gal-more{width:auto!important;min-width:30px!important;height:31px!important;padding:0 4px!important;border:0!important;background:transparent!important;color:var(--m-fg,#0b0b0c)!important;font-size:13px!important;font-weight:600!important;line-height:1!important;letter-spacing:.5px!important;cursor:pointer!important;flex:0 0 auto!important;}
#Nico-Draw-Panel .nico-gal-more.on{color:var(--m-sub,#71717a)!important;font-size:12px!important;letter-spacing:0!important;}
#Nico-Draw-Panel .nico-gallery-roll{display:flex!important;align-items:flex-start!important;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory!important;scrollbar-width:none!important;-ms-overflow-style:none!important;-webkit-overflow-scrolling:touch!important;background:transparent!important;gap:0!important;padding:0!important;transition:height .2s ease!important;}
#Nico-Draw-Panel .nico-gallery-roll::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;}
#Nico-Draw-Panel .nico-gal-slide{flex:0 0 100%!important;width:100%!important;scroll-snap-align:center!important;scroll-snap-stop:always!important;position:relative!important;background:transparent!important;overflow:hidden!important;}
#Nico-Draw-Panel .nico-gal-slide img{width:100%!important;height:auto!important;display:block!important;object-fit:contain!important;background:transparent!important;user-select:none!important;}
#Nico-Draw-Panel .nico-gal-del{position:absolute!important;top:10px!important;right:10px!important;width:27px!important;height:27px!important;border-radius:50%!important;border:0!important;background:rgba(0,0,0,.58)!important;color:#fff!important;font-size:16px!important;line-height:1!important;padding:0!important;opacity:0!important;pointer-events:none!important;transform:scale(.86)!important;transition:opacity .18s,transform .18s!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-gal-manage .nico-gal-del{opacity:1!important;pointer-events:auto!important;transform:scale(1)!important;}
#Nico-Draw-Panel .nico-gal-empty{width:100%!important;min-height:132px!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:12px!important;color:var(--m-sub,#71717a)!important;background:var(--m-fill,#f4f4f5)!important;border:0!important;opacity:1!important;border-radius:0!important;padding:0 20px!important;text-align:center!important;}
#Nico-Draw-Panel .nico-gal-dots{display:flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;height:17px!important;}
#Nico-Draw-Panel .nico-gal-dots:empty{height:4px!important;}
#Nico-Draw-Panel .nico-gal-dot{width:4px!important;height:4px!important;border-radius:50%!important;background:var(--m-line,#dcdce1)!important;transition:background .2s,width .2s!important;}
#Nico-Draw-Panel .nico-gal-dot.on{background:var(--m-sub,#71717a)!important;width:12px!important;border-radius:2px!important;}
#Nico-Draw-Panel .nico-gal-bar{display:flex!important;align-items:center!important;gap:4px!important;padding:6px 12px 12px!important;background:var(--m-bg,#fff)!important;}
#Nico-Draw-Panel .nico-gal-ico{width:27px!important;height:27px!important;display:flex!important;align-items:center!important;justify-content:center!important;border:0!important;background:transparent!important;color:var(--m-fg,#0b0b0c)!important;padding:0!important;cursor:pointer!important;border-radius:50%!important;transition:transform .15s!important;}
#Nico-Draw-Panel .nico-gal-ico:active{transform:scale(.9)!important;}
#Nico-Draw-Panel .nico-gal-ico svg{width:19px!important;height:19px!important;display:block!important;}
#Nico-Draw-Panel .nico-gal-ico.on{color:var(--m-fg,#0b0b0c)!important;}
#Nico-Draw-Panel .nico-gal-ico.on svg{fill:currentColor!important;stroke:currentColor!important;}
#Nico-Draw-Panel .nico-gal-num{font-size:11px!important;font-weight:600!important;color:var(--m-fg,#0b0b0c)!important;margin:0 7px 0 1px!important;letter-spacing:-.1px!important;}
#Nico-Draw-Panel .nico-gal-gap{flex:1!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-gal-post{background:var(--m-bg,#0b0b0c)!important;box-shadow:0 1px 2px rgba(0,0,0,.55),0 8px 22px -14px rgba(0,0,0,.9)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-gal-bar{background:transparent!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-gallery{background:var(--m-bg,#0b0b0c)!important;}

/* ===== v1.83.0 主题按钮缩成毛玻璃信息点 / v1.84.0 资料栏英文版 / v1.85.0 切歌跟随当前界面 ===== */
#Nico-Draw-Panel .nico-st-l{font-size:12px!important;letter-spacing:0!important;font-weight:400!important;text-transform:none!important;color:var(--m-sub,#8a8a8e)!important;}
#Nico-Draw-Panel .nico-av-bx{position:relative!important;}
#Nico-Draw-Panel .nico-av-bx .nico-theme-btn{position:absolute!important;left:auto!important;top:auto!important;right:-2px!important;bottom:-2px!important;transform:none!important;width:24px!important;height:24px!important;min-width:24px!important;border-radius:50%!important;clip-path:circle(50%)!important;overflow:hidden!important;border:0!important;background:rgba(14,14,16,.52)!important;backdrop-filter:blur(14px) saturate(170%)!important;-webkit-backdrop-filter:blur(14px) saturate(170%)!important;box-shadow:0 2px 7px rgba(0,0,0,.32)!important;opacity:1!important;z-index:7!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;cursor:pointer!important;}
#Nico-Draw-Panel .nico-av-bx .nico-theme-btn:hover{background:rgba(14,14,16,.68)!important;}
#Nico-Draw-Panel .nico-av-bx .nico-theme-btn:active{transform:scale(.88)!important;}
#Nico-Draw-Panel .nico-av-bx .nico-theme-btn svg{width:15px!important;height:15px!important;display:block!important;fill:#ffffff!important;stroke:none!important;color:#ffffff!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-av-bx .nico-theme-btn{background:rgba(14,14,16,.52)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-av-bx .nico-theme-btn:hover{background:rgba(14,14,16,.68)!important;}

/* v1.86.0 管理态长按拖动排序 */
#Nico-Draw-Panel .nico-gallery.nico-gal-manage .nico-gallery-roll{scroll-snap-type:none!important;}
#Nico-Draw-Panel .nico-gallery.nico-gal-manage .nico-gal-slide{touch-action:auto!important;cursor:grab!important;}
#Nico-Draw-Panel .nico-gal-slide.nico-gal-dragging{transition:none!important;z-index:6!important;cursor:grabbing!important;will-change:transform!important;}
#Nico-Draw-Panel .nico-gal-slide.nico-gal-dragging img{opacity:.96!important;border-radius:14px!important;box-shadow:none!important;}
#Nico-Draw-Panel .nico-gallery.nico-gal-manage{-webkit-user-select:none!important;user-select:none!important;-webkit-tap-highlight-color:transparent!important;}
#Nico-Draw-Panel .nico-gallery.nico-gal-manage .nico-gal-slide img{pointer-events:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none!important;user-drag:none!important;}
#Nico-Draw-Panel .nico-gal-slide.nico-gal-dragging .nico-gal-del{opacity:0!important;pointer-events:none!important;}


/* ===== v1.87.0 封面全屏铺满（作为 UI 底层背景，不遮挡任何按钮） ===== */
#Nico-Draw-Panel.nico-has-cover{background-image:var(--nico-cover,none)!important;background-size:cover!important;background-position:center center!important;background-repeat:no-repeat!important;background-origin:border-box!important;background-clip:border-box!important;}
#Nico-Draw-Panel.nico-has-cover:not(.nico-mono-dark)::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.10) 0%,rgba(0,0,0,0) 16%,rgba(0,0,0,0) 84%,rgba(255,255,255,.10) 100%);}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,.46) 42%,rgba(0,0,0,.8) 100%);}
#Nico-Draw-Panel.nico-has-cover .nico-p-in{background:transparent!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-app{background:transparent!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-banner{background:transparent!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-banner .nico-cover-in{display:none!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-banner::after{background:none!important;}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-mono-banner::after{background:none!important;}
/* ===== v1.88.7 daylight polish: edges / depth / contrast (dark untouched) ===== */
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-av-bx{background:rgba(255,255,255,.09)!important;backdrop-filter:blur(8px) saturate(150%)!important;-webkit-backdrop-filter:blur(16px) saturate(160%)!important;box-shadow:0 6px 18px -10px rgba(0,0,0,.26)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mono-console .nico-ne-bar{background:#eeeef1!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.055)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mono-console .nico-m-id button{background:#f7f7f9!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.07),0 1px 2px rgba(0,0,0,.05)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc{box-shadow:0 1px 3px rgba(0,0,0,.10)!important;background:rgba(127,127,127,.1)!important;}
/* 五张音乐卡片的文字框：日间走「白玻璃 + 深字」，夜间保持原位不动 */
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc-frost{background-color:rgba(214,214,222,.34)!important;filter:blur(9px) saturate(155%)!important;-webkit-filter:blur(9px) saturate(155%)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc-tint{background:rgba(58,58,64,.12)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc-cap{background:rgba(255,255,255,.3)!important;border-top:0!important;color:#141416!important;text-shadow:0 1px 0 rgba(255,255,255,.5)!important;box-shadow:none!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc-cap::after{opacity:.05!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mc-ph{color:rgba(58,58,64,.55)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-m-box{border-top:0!important;box-shadow:none!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-m-bar::before{background:#dedee4!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-ig-bar{background:#fff!important;border-bottom:1px solid rgba(0,0,0,.07)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-ig-bar .nico-ig-id{color:#0b0b0c!important;text-shadow:none!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-ig-bar .nico-ig-id:empty::before{color:#0b0b0c!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-ig-cv{color:#0b0b0c!important;filter:none!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-ig-btn{color:#0b0b0c!important;filter:none!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-mono-banner{background:linear-gradient(160deg,#f6f6f8 0%,#e8e8ec 58%,#fafafb 100%)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark):not(.nico-has-cover) .nico-mono-banner::after{background:linear-gradient(to bottom,rgba(255,255,255,0) 44%,#fff 100%)!important;}

/* ===== v1.87.1 让背景图透到每一块大区域（容器去底色，内容卡仍可读） ===== */
#Nico-Draw-Panel.nico-has-cover .nico-m-box,
#Nico-Draw-Panel.nico-has-cover .nico-danmu-set,
#Nico-Draw-Panel.nico-has-cover .nico-m-lst{background:transparent!important;}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-m-box,
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-danmu-set,
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-m-lst{background:transparent!important;}
#Nico-Draw-Panel.nico-has-cover .nico-gallery{background-color:transparent!important;border-top:1px solid rgba(0,0,0,.07)!important;}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-gallery{background-color:transparent!important;border-top:1px solid rgba(255,255,255,.09)!important;}
#Nico-Draw-Panel:not(.is-open).nico-has-cover{background-image:none!important;}
#Nico-Draw-Panel:not(.is-open) *, #Nico-Draw-Panel:not(.is-open) *::before, #Nico-Draw-Panel:not(.is-open) *::after{animation-play-state:paused!important;}
#Nico-Draw-Panel.nico-has-cover .nico-theme-btn,
#Nico-Draw-Panel.nico-has-cover .nico-mono-disc{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(0,0,0,.44)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-av-bx .nico-theme-btn{background:rgba(14,14,16,.68)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-disc{background:rgba(10,10,10,.46)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-pl{background:rgba(255,255,255,.78)!important;}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-pl{background:rgba(9,9,11,.8)!important;}
#Nico-Draw-Panel.nico-has-cover .nico-mono-stage{background:transparent!important;border:0!important;}#Nico-Draw-Panel.nico-mono-stage.has-cover{background:transparent!important;border:0!important;}#Nico-Draw-Panel .nico-mono-stage.has-cover .nico-stage-cover{top:-1px!important;left:-1px!important;right:-1px!important;bottom:-1px!important;width:calc(100% + 2px)!important;height:calc(100% + 2px)!important;}#Nico-Draw-Panel .nico-mono-stage.has-cover{border:0!important;}
#Nico-Draw-Panel.nico-mono-dark.nico-has-cover .nico-mono-stage{background:linear-gradient(155deg,rgba(24,24,27,.56) 0%,rgba(6,6,8,.66) 100%)!important;}

/* ===== v1.88.0 网易云风格音乐卡片（5 张，图片与底部文字均可改） ===== */
#Nico-Draw-Panel .nico-mcards{display:flex!important;gap:9px!important;padding:16px 20px 6px!important;background:transparent!important;}
#Nico-Draw-Panel .nico-mc{position:relative!important;flex:1 1 0!important;min-width:0!important;aspect-ratio:3/4!important;border-radius:7px!important;overflow:hidden!important;background:rgba(127,127,127,.16)!important;cursor:pointer!important;transition:transform .16s ease!important;}
#Nico-Draw-Panel .nico-mc:active{transform:scale(.97)!important;}
#Nico-Draw-Panel .nico-mc-img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;pointer-events:none!important;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;}
#Nico-Draw-Panel .nico-mc-ph{position:absolute!important;left:0!important;right:0!important;top:0!important;bottom:30%!important;display:flex!important;align-items:center!important;justify-content:center!important;color:rgba(127,127,127,.8)!important;font-size:18px!important;font-weight:300!important;line-height:1!important;}
#Nico-Draw-Panel .nico-mc-cap{position:absolute!important;left:0!important;right:0!important;bottom:0!important;height:30%!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0 5px!important;background:rgba(52,52,56,.5)!important;color:#fff!important;font-size:9px!important;line-height:1.12!important;letter-spacing:.12em!important;font-weight:600!important;text-align:center!important;text-transform:uppercase!important;text-shadow:0 1px 2px rgba(0,0,0,.45)!important;overflow:hidden!important;border-top:1px solid rgba(255,255,255,.16)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.13),inset 0 -6px 10px -8px rgba(0,0,0,.5)!important;}
#Nico-Draw-Panel .nico-mc-frost{position:absolute!important;left:-12%!important;right:-12%!important;bottom:-12%!important;height:352%!important;background-size:cover!important;background-position:center!important;background-color:rgba(120,120,126,.5)!important;filter:blur(7px) saturate(125%)!important;-webkit-filter:blur(7px) saturate(125%)!important;transform:translateZ(0)!important;pointer-events:none!important;z-index:0!important;}
#Nico-Draw-Panel .nico-mc-tint{position:absolute!important;left:0!important;right:0!important;bottom:0!important;top:0!important;background:rgba(46,46,50,.44)!important;pointer-events:none!important;z-index:1!important;}
#Nico-Draw-Panel .nico-mc-cap::after{content:"";position:absolute;left:0;right:0;top:0;bottom:0;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")!important;background-size:120px 120px!important;opacity:.16!important;pointer-events:none!important;z-index:2!important;}
#Nico-Draw-Panel .nico-mc-txt{position:relative!important;z-index:3!important;display:block!important;width:100%!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc{background:rgba(255,255,255,.1)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc-cap{background:rgba(20,20,23,.26)!important;border-top:0!important;box-shadow:none!important;text-shadow:0 1px 3px rgba(0,0,0,.6)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc-tint{background:rgba(16,16,18,.16)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc-frost{background-color:rgba(70,70,76,.3)!important;filter:blur(9px) saturate(135%)!important;-webkit-filter:blur(9px) saturate(135%)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc-cap::after{opacity:.08!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-mc-ph{color:rgba(255,255,255,.48)!important;}

/* ===== v1.88.3 点击与滚动优化 ===== */
#Nico-Draw-Panel, #Nico-Draw-Panel *{-webkit-tap-highlight-color:transparent;}
#Nico-Draw-Panel button, #Nico-Draw-Panel .nico-mc, #Nico-Draw-Panel .nico-ne-row,
#Nico-Draw-Panel .nico-ne-tr, #Nico-Draw-Panel .nico-gal-slide, #Nico-Draw-Panel .nico-gal-ico,
#Nico-Draw-Panel .nico-pl-rows > *, #Nico-Draw-Panel .nico-m-id button{touch-action:manipulation;}
#Nico-Draw-Panel .nico-gal-post{contain:layout style;}
#Nico-Draw-Panel .nico-gal-slide{contain:layout style;}
#Nico-Draw-Panel .nico-m-box{contain:layout style;}
#Nico-Draw-Panel .nico-mcards{contain:layout style;}

/* ===== v1.88.17 美化方案：点 IG 顶栏那个下拉箭头弹出，居中，跟随深浅主题 ===== */
#Nico-Draw-Panel .nico-ig-cv{cursor:pointer!important;touch-action:manipulation!important;padding:9px!important;margin:-9px!important;box-sizing:content-box!important;pointer-events:auto!important;}
#Nico-Draw-Panel .nico-ig-bar .nico-ig-id:empty{display:inline-block!important;min-width:46px!important;min-height:22px!important;cursor:text!important;}
#Nico-Draw-Panel .nico-ig-bar .nico-ig-id[contenteditable="true"]{cursor:text!important;}
#nico-pst-mask{position:fixed!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;padding:22px!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;background:transparent!important;color:inherit!important;box-shadow:none!important;inset:0!important;overflow:visible!important;z-index:2147483000!important;display:flex!important;align-items:center!important;justify-content:center!important;font-family:-apple-system,"SF Pro Text","Helvetica Neue",Arial,"PingFang SC",sans-serif!important;-webkit-tap-highlight-color:transparent!important;}
#nico-pst-mask:not([open]){display:none!important;}
#nico-pst-mask[hidden]{display:none!important;}
#nico-pst-mask::backdrop{background:rgba(0,0,0,.54)!important;}
@keyframes nico-pst-fade{from{opacity:0;}to{opacity:1;}}
@keyframes nico-pst-in{from{opacity:0;transform:scale(.955) translateY(8px);}to{opacity:1;transform:none;}}
#nico-pst-mask .nico-pst-box{width:min(88vw,352px)!important;max-height:min(74vh,540px)!important;display:flex!important;flex-direction:column!important;border-radius:20px!important;background:var(--m-bg,#fff)!important;color:var(--m-fg,#0b0b0c)!important;box-shadow:0 24px 64px rgba(0,0,0,.46)!important;overflow:hidden!important;animation:nico-pst-in .18s cubic-bezier(.2,.8,.2,1)!important;}
#nico-pst-mask .nico-pst-hd{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:10px!important;padding:17px 16px 9px!important;}
#nico-pst-mask .nico-pst-tt{font-size:15.5px!important;font-weight:700!important;letter-spacing:-.25px!important;line-height:1.25!important;}
#nico-pst-mask .nico-pst-sub{font-size:11px!important;line-height:1.4!important;color:var(--m-sub,#71717a)!important;margin-top:3px!important;max-width:220px!important;}
#nico-pst-mask .nico-pst-x{width:27px!important;height:27px!important;flex:0 0 27px!important;padding:0!important;border:0!important;border-radius:50%!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-sub,#71717a)!important;font-size:13px!important;line-height:1!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;touch-action:manipulation!important;}
#nico-pst-mask .nico-pst-x:active{opacity:.6!important;}
#nico-pst-mask .nico-pst-top{padding:0 14px 10px!important;flex:0 0 auto!important;}
#nico-pst-mask .nico-pst-add{width:100%!important;height:40px!important;padding:0 12px!important;border:0!important;border-radius:12px!important;background:var(--m-ink,#0a0a0a)!important;color:var(--m-on-ink,#fff)!important;font-size:13.5px!important;font-weight:600!important;font-family:inherit!important;letter-spacing:-.1px!important;cursor:pointer!important;touch-action:manipulation!important;}
#nico-pst-mask .nico-pst-add:active{opacity:.72!important;}
#nico-pst-mask .nico-pst-ls{flex:1 1 auto!important;min-height:64px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;overscroll-behavior:contain!important;padding:2px 8px 6px!important;}
#nico-pst-mask .nico-pst-empty{padding:26px 16px!important;text-align:center!important;font-size:12px!important;line-height:1.7!important;color:var(--m-sub,#71717a)!important;}
#nico-pst-mask .nico-pst-it{display:flex!important;align-items:center!important;gap:9px!important;padding:10px 10px!important;border-radius:13px!important;cursor:pointer!important;touch-action:manipulation!important;}
#nico-pst-mask .nico-pst-it.on{background:var(--m-fill,#f4f4f5)!important;}
#nico-pst-mask .nico-pst-it:active{background:var(--m-fill,#f4f4f5)!important;}
#nico-pst-mask .nico-pst-tx{flex:1 1 auto!important;min-width:0!important;}
#nico-pst-mask .nico-pst-nm{font-size:13.5px!important;font-weight:600!important;letter-spacing:-.15px!important;line-height:1.3!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}
#nico-pst-mask .nico-pst-tm{font-size:10.5px!important;line-height:1.4!important;color:var(--m-sub,#71717a)!important;margin-top:3px!important;font-variant-numeric:tabular-nums!important;}
#nico-pst-mask .nico-pst-ck{font-size:10.5px!important;color:var(--m-sub,#71717a)!important;flex:0 0 auto!important;letter-spacing:.02em!important;}
#nico-pst-mask .nico-pst-it.on .nico-pst-ck{color:var(--m-fg,#0b0b0c)!important;font-weight:600!important;opacity:.72!important;}
#nico-pst-mask .nico-pst-del{width:26px!important;height:26px!important;flex:0 0 26px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;color:var(--m-sub,#71717a)!important;font-size:14px!important;line-height:1!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;opacity:.6!important;}
#nico-pst-mask .nico-pst-del:active{opacity:1!important;color:#ff3b30!important;}
#nico-pst-mask .nico-pst-ft{display:flex!important;align-items:center!important;gap:8px!important;padding:11px 14px 14px!important;border-top:1px solid var(--m-line,#ececef)!important;}
#nico-pst-mask .nico-pst-in{flex:1 1 auto!important;min-width:0!important;height:38px!important;padding:0 12px!important;box-sizing:border-box!important;border-radius:11px!important;border:1px solid var(--m-line,#ececef)!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;font-size:13px!important;font-family:inherit!important;outline:none!important;-webkit-appearance:none!important;appearance:none!important;}
#nico-pst-mask .nico-pst-in::placeholder{color:var(--m-sub,#71717a)!important;opacity:.85!important;}
#nico-pst-mask .nico-pst-in:focus{border-color:var(--m-fg,#0b0b0c)!important;}
#nico-pst-mask .nico-pst-save{flex:0 0 auto!important;height:38px!important;padding:0 15px!important;border:0!important;border-radius:11px!important;background:var(--m-fill,#f4f4f5)!important;color:var(--m-fg,#0b0b0c)!important;box-shadow:inset 0 0 0 1px var(--m-line,#dedee4)!important;font-size:13px!important;font-weight:600!important;font-family:inherit!important;cursor:pointer!important;touch-action:manipulation!important;}
#nico-pst-mask .nico-pst-save:active{opacity:.72!important;}

/* ===== v1.88.28 搜索条与操作排：日夜真·毛玻璃（要压过日间那几条实色底规则，选择器带 :not 才同级） ===== */
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mono-console .nico-ne-bar,
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-ne-bar{
  background:rgba(255,255,255,.07)!important;
  -webkit-backdrop-filter:blur(10px) saturate(170%)!important;
  backdrop-filter:blur(10px) saturate(170%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.26),0 8px 22px -16px rgba(0,0,0,.32)!important;
}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-ne-bar{
  background:rgba(255,255,255,.08)!important;
  -webkit-backdrop-filter:blur(20px) saturate(190%)!important;
  backdrop-filter:blur(20px) saturate(190%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 8px 22px -16px rgba(0,0,0,.55)!important;
}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-mono-console .nico-m-id button,
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-m-id button{
  background:rgba(255,255,255,.10)!important;
  -webkit-backdrop-filter:blur(9px) saturate(160%)!important;
  backdrop-filter:blur(9px) saturate(160%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.24)!important;
}
#Nico-Draw-Panel.nico-mono-dark .nico-mono-console .nico-m-id button{
  background:rgba(255,255,255,.07)!important;
  -webkit-backdrop-filter:blur(18px) saturate(180%)!important;
  backdrop-filter:blur(18px) saturate(180%)!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.11)!important;
}
/* 输入框本体全透明，玻璃只做在容器那一层，避免双层叠色发白 */
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar input,
#Nico-Draw-Panel .nico-mono-console .nico-ne-bar #nico-mu-search-in{background:transparent!important;}
/* 没有背景图时把玻璃调浓，纯白底上也要有层次、字也压得住 */
#Nico-Draw-Panel:not(.nico-has-cover):not(.nico-mono-dark) .nico-mono-console .nico-ne-bar{background:rgba(255,255,255,.58)!important;}
#Nico-Draw-Panel:not(.nico-has-cover):not(.nico-mono-dark) .nico-mono-console .nico-m-id button{background:rgba(255,255,255,.66)!important;}
/* ===== v1.88.33 歌曲列表：深色描边一律不出现，选中只做轻微放大 ===== */
#Nico-Draw-Panel .nico-ne-row{border-color:var(--m-line,#ececef)!important;outline:0!important;}
#Nico-Draw-Panel .nico-ne-row:hover{border-color:var(--m-line,#ececef)!important;}
#Nico-Draw-Panel .nico-ne-row.nico-ne-cur{border-color:transparent!important;transform:scale(1.025)!important;z-index:2!important;position:relative!important;box-shadow:0 3px 12px -6px rgba(0,0,0,.22)!important;}
#Nico-Draw-Panel:not(.nico-mono-dark) .nico-ne-row.nico-ne-cur{box-shadow:0 3px 12px -6px rgba(0,0,0,.14)!important;}
#Nico-Draw-Panel.nico-mono-dark .nico-ne-row.nico-ne-cur{box-shadow:0 3px 12px -6px rgba(0,0,0,.5)!important;}

`;


if (document._nicoDrawPanelHandlers) {
    document.removeEventListener('touchstart', document._nicoDrawPanelHandlers.ts);
    document.removeEventListener('touchmove', document._nicoDrawPanelHandlers.tm);
    document.removeEventListener('mousedown', document._nicoDrawPanelHandlers.md);
    document.removeEventListener('mousemove', document._nicoDrawPanelHandlers.mm);
    document.removeEventListener('mouseup', document._nicoDrawPanelHandlers.mu);
}
var oP=document.getElementById(PANEL_ID), oS=document.getElementById(CSS_ID);
if(oP)oP.remove(); if(oS)oS.remove();

try{
    var oLyrTB=document.getElementById('nico-lyr-tb');
    if(oLyrTB) oLyrTB.remove();
    var oTB=document.getElementById('top-settings-holder');
    if(oTB) oTB.classList.remove('nico-lyr-tb-on');
    if(window.__nicoTbVarSet){ document.body.style.removeProperty('--topBarBlockSize'); window.__nicoTbVarSet=false; }
}catch(e){}

var style=document.createElement('style');
style.id=CSS_ID;
style.textContent=CSS;
document.head.appendChild(style);

var panel=document.createElement('div');
panel.id=PANEL_ID;
panel.innerHTML=`
<div class="nico-p-in">
  <div class="nico-mono-app">
    <div class="nico-ig-bar" id="nico-ig-bar">
      <div class="nico-ig-l">
        <span class="nico-nav-txt nico-ig-id" data-edit="navid" data-fs="17" title="点击编辑用户名"></span>
        <svg class="nico-ig-cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9.4 6 6 6-6"></path></svg>
        <i class="nico-ig-dot" id="nico-ig-dot"></i>
      </div>
      <div class="nico-ig-r">
        <button class="nico-ig-btn" type="button" data-ig="noti" aria-label="通知"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"></circle><circle cx="12" cy="12" r="3.4"></circle><path d="M15.4 12v2.1a2.6 2.6 0 0 0 5.2 0V12"></path></svg></button>
        <button class="nico-ig-btn" type="button" data-ig="new" aria-label="新建"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.6"></rect><path d="M12 8.5v7M8.5 12h7"></path></svg></button>
        <button class="nico-ig-btn" type="button" data-ig="menu" aria-label="菜单"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round"><path d="M4 7.1h16M4 12h16M4 16.9h16"></path></svg></button>
      </div>
    </div>
    <div class="nico-mono-banner" data-edit="cover" title="点击更换背景">
      <img class="nico-cover-in" alt="">
      <button class="nico-theme-btn" id="nico-theme-btn" type="button" title="切换深色/浅色" aria-label="切换主题"><svg viewBox="0 0 24 24" fill="none"><defs><mask id="nicoTbMk"><rect x="0" y="0" width="24" height="24" fill="#fff"></rect><circle cx="8" cy="10.7" r="1.35" fill="#000"></circle><circle cx="12" cy="10.7" r="1.35" fill="#000"></circle><circle cx="16" cy="10.7" r="1.35" fill="#000"></circle></mask></defs><path d="M5.4 3.2h13.2c2.1 0 3.8 1.7 3.8 3.8v7.4c0 2.1-1.7 3.8-3.8 3.8h-6.3l-3.4 3c-.55.48-1.42.09-1.42-.63v-2.37H5.4c-2.1 0-3.8-1.7-3.8-3.8V7c0-2.1 1.7-3.8 3.8-3.8z" fill="currentColor" mask="url(#nicoTbMk)"></path></svg></button>
    </div>
    <div class="nico-mono-profile">
      <div class="nico-hdr">
        <div class="nico-av-bx" data-edit="avatar" title="点击更换头像"><img class="nico-av-in" src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%23d9d9de'/%3E%3Ccircle cx='48' cy='36' r='15' fill='%23fbfbfd'/%3E%3Cellipse cx='48' cy='83' rx='27' ry='22' fill='%23fbfbfd'/%3E%3C/svg%3E"></div>
        <div class="nico-stats">
          <div class="nico-st-it"><span class="nico-st-v nico-ed" data-edit="posts" title="Edit posts">0</span><span class="nico-st-l">posts</span></div>
          <div class="nico-st-it"><span class="nico-st-v nico-ed" data-edit="followers" title="Edit followers">0</span><span class="nico-st-l">followers</span></div>
          <div class="nico-st-it"><span class="nico-st-v nico-ed" data-edit="following" title="Edit following">0</span><span class="nico-st-l">following</span></div>
        </div>
      </div>
      <div class="nico-bio">
        <div class="nico-idrow">
          <div class="nico-ident">
            <div class="nico-name-row"><span class="nico-nav-txt" data-edit="navid" data-fs="16" title="点击编辑"></span><svg class="nico-verified" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="m8.8 12.2 2.2 2.2 4.3-4.6"></path></svg></div>
            <span class="nico-bio-link" title="点击编辑链接"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span class="nico-bio-link-t" data-edit="link" title="点击编辑链接">sillytavern.com</span></span>
          </div>
        </div>
        <div class="nico-mono-console">
          <div class="nico-m-src">
            <div class="nico-ne-bar">
              <svg class="nico-ne-bar-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
              <input type="text" id="nico-mu-search-in" placeholder="我们的故事开始" autocomplete="off" />
              <button id="nico-mu-search-btn" type="button" class="nico-ne-go">搜索</button>
            </div>
            <input type="text" id="nico-mu-artist-in" class="nico-m-artist" style="display:none;" autocomplete="off" />
          </div>
          <div class="nico-m-id">
            <button id="nico-mu-id-src" type="button" class="nico-m-id-src" title="切换识别音源">播放器</button>
            <button id="nico-mu-id-btn" type="button" title="识别当前正在播放的歌曲，识别后自动搜索并播放原唱">听歌识曲</button>
            <button id="nico-mu-pl-btn" type="button" class="nico-pl-ico" title="打开歌单中心（角色歌单 / 我的歌单）"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M4 12h9M4 17h6"/><circle cx="17.4" cy="16.4" r="2.4"/><path d="M19.8 16.4V8.2l-3.6.9"/></svg></button>
            <span class="nico-m-id-status" id="nico-mu-id-status"></span>
          </div>
        </div>
      </div>
      <div class="nico-hlt" style="display:none!important">
        <div class="nico-sty"><div class="nico-s-rng" title="点击替换"><img class="nico-s-in" src="https://tuchuang.org.cn/imgs/2026/06/23/a6566c1fe2a88fb5.png"></div><span class="nico-s-nm"></span><span class="nico-s-rl"></span></div>
        <div class="nico-sty"><div class="nico-s-rng" title="点击替换"><img class="nico-s-in" src="https://tuchuang.org.cn/imgs/2026/06/23/823b5c1f4486b6d0.png"></div><span class="nico-s-nm"></span><span class="nico-s-rl"></span></div>
        <div class="nico-sty"><div class="nico-s-rng" title="点击替换"><img class="nico-s-in" src="https://tuchuang.org.cn/imgs/2026/06/23/488b94a965adce33.png"></div><span class="nico-s-nm"></span><span class="nico-s-rl"></span></div>
        <div class="nico-sty"><div class="nico-s-rng" title="点击替换"><img class="nico-s-in" src="https://tuchuang.org.cn/imgs/2026/06/23/622edd03e58f1ebc.jpg"></div><span class="nico-s-nm"></span><span class="nico-s-rl"></span></div>
      </div>
    </div>
    <div class="nico-mcards" id="nico-mcards"></div>
    <div class="nico-m-box">
      <div class="nico-mono-post-top">
        <div class="nico-mono-live"><span class="nico-mono-dot" id="nico-live-dot"></span><span>正在播放</span></div>
        <div class="nico-m-tmr">
          <input type="number" id="nico-mu-in" placeholder="0" min="1" max="120" /> min
          <button id="nico-mu-btn">SET</button>
        </div>
      </div>
      <div class="nico-mono-stage">
        <img class="nico-stage-cover" alt="" decoding="async">
        <div class="nico-mono-disc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l11-2v12"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="17.5" cy="16" r="2.5"></circle></svg></div>
        <div class="nico-mono-meta">
          <div class="nico-m-inf">
            <div class="nico-m-tit" id="nico-mu-tit">Select Track</div>
          </div>
          <div class="nico-mono-artist" id="nico-stage-artist"></div>
        </div>
      </div>
      <div class="nico-m-prog">
        <span class="nico-m-pt" id="nico-mu-cur">0:00</span>
        <div class="nico-m-bar" id="nico-mu-bar"><div class="nico-m-fill" id="nico-mu-fill"></div><div class="nico-m-knob" id="nico-mu-knob"></div></div>
        <span class="nico-m-pt" id="nico-mu-dur">0:00</span>
      </div>
      <div class="nico-m-vol" id="nico-mu-vol-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4-3.2v11.4l-4-3.2H4z"/><path d="M15.6 8.9a4.6 4.6 0 0 1 0 6.2"/><path d="M18.2 6.4a8.2 8.2 0 0 1 0 11.2"/></svg>
        <input type="range" id="nico-mu-vol" min="0" max="100" value="100" step="1" aria-label="歌曲音量">
        <span class="nico-m-vol-v" id="nico-mu-vol-v">100%</span>
      </div>
      <div class="nico-m-ctr">
        <svg id="nico-mu-mode" viewBox="0 0 24 24"><path d="M17 2l4 4-4 4V7H7a1 1 0 0 0 0 2h10v3l4-4-4-4V2zm-4 13v3H3v-3l-4 4 4 4v-3h10z"/></svg>
        <svg id="nico-mu-prev" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
        <div id="nico-mu-play" style="display:flex;">
          <svg class="nico-ic-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <svg class="nico-ic-pause" viewBox="0 0 24 24" style="display:none;"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </div>
        <svg id="nico-mu-next" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        <svg id="nico-mu-list" viewBox="0 0 24 24"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
        <svg id="nico-mu-dl" viewBox="0 0 24 24"><title>导出 / 铃声片段</title><path d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16 6.3 10.3l1.4-1.4L11 12.2V3zM5 18h14v2.2H5z"/></svg>
      </div>
      <div class="nico-m-res" id="nico-mu-res"></div>
      <div class="nico-m-lst-hd" id="nico-mu-lsthd"></div>
      <div class="nico-m-lst" id="nico-mu-lst"></div>
    </div>
    <div class="nico-danmu-set">
      <div class="nico-danmu-hd" id="nico-danmu-toggle">
        <span>弹幕歌词</span>
        <span class="nico-danmu-ind" id="nico-danmu-ind"></span>
      </div>
      <div class="nico-danmu-body" id="nico-danmu-body">
        <div class="nico-danmu-prow">
          <div class="nico-danmu-tgl">
            <span class="nico-danmu-lbl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="3"></rect><path d="M7 10h6"></path><path d="M11 13.5h6"></path></svg><span>弹幕</span></span>
            <span class="nico-danmu-sw" id="nico-danmu-sw" title="弹幕歌词总开关"></span>
          </div>
          <div class="nico-danmu-tgl">
            <span class="nico-danmu-lbl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10"></path><path d="M9 4v2"></path><path d="M6.5 6c.4 3.4 2.4 6.2 5.4 7.7"></path><path d="M11.5 6c-.8 3.6-2.9 6.5-6.2 8.2"></path><path d="m14.5 20 3.2-7.5 3.3 7.5"></path><path d="M15.8 17.5h4"></path></svg><span>翻译</span></span>
            <span class="nico-danmu-sw" id="nico-danmu-tr" title="外语歌在当前句下面多显示一行中文译文（用官方译词，不影响播放）"></span>
          </div>
        </div>
        <div class="nico-danmu-prow">
          <div class="nico-danmu-size">
            <span class="nico-danmu-slbl">字号</span>
            <input class="nico-danmu-range" id="nico-danmu-size" type="range" min="10" max="40" value="20" aria-label="弹幕字号">
            <span class="nico-danmu-v" id="nico-danmu-size-v">20</span>
          </div>
          <label class="nico-danmu-hex" title="输入弹幕十六进制色号">
            <span class="nico-danmu-swatch" id="nico-danmu-swatch"></span>
            <input class="nico-danmu-color" id="nico-danmu-color" type="text" value="#FFFFFF" maxlength="7" spellcheck="false" placeholder="#RRGGBB" aria-label="弹幕色号">
          </label>
        </div>
        <div class="nico-danmu-more">
          <div class="nico-danmu-prow">
            <span class="nico-danmu-slbl">彩虹渐变</span>
            <span class="nico-danmu-sw" id="nico-danmu-rb" title="弹幕文字做七彩流动效果"></span>
          </div>
          <div class="nico-danmu-prow">
            <div class="nico-danmu-size"><span class="nico-danmu-slbl">不透明</span><input class="nico-danmu-range" id="nico-danmu-op" type="range" min="20" max="100" value="100" aria-label="弹幕不透明度"><span class="nico-danmu-v" id="nico-danmu-op-v">100%</span></div>
          </div>
          <div class="nico-danmu-prow">
            <div class="nico-danmu-size"><span class="nico-danmu-slbl">歌词偏移</span><input class="nico-danmu-range" id="nico-danmu-off" type="range" min="-20" max="20" step="1" value="0" aria-label="歌词时间偏移"><span class="nico-danmu-v" id="nico-danmu-off-v">0.0s</span></div>
          </div>
          <button class="nico-danmu-reset" id="nico-danmu-reset" type="button">恢复默认</button>
        </div>
      </div>
    </div>
    <div class="nico-danmu-set" id="nico-audio-set">
      <div class="nico-danmu-hd" id="nico-audio-toggle">
        <span>音频</span>
        <span class="nico-danmu-ind" id="nico-audio-ind">开</span>
      </div>
      <div class="nico-danmu-body open" id="nico-audio-body">
        <div class="nico-danmu-row"><span>静音保活</span><span class="nico-danmu-sw" id="nico-ka-sw" title="静音保活：切出酒馆或锁屏时，循环播放一段人耳听不见的静音音轨，浏览器不会冻结这个页面，酒馆照常在后台跑（不会发出声音、不影响你在听别的音乐）"></span></div>
        <div class="nico-danmu-row"><span>切出暂停</span><span class="nico-danmu-sw" id="nico-hp-sw" title="切到别的 App 时自动暂停本插件播放的歌曲，回来再接着放，不抢别的声音"></span></div>
      </div>
    </div>
    <div class="nico-danmu-set" id="nico-ncm-set">
      <div class="nico-danmu-hd" id="nico-ncm-toggle">
        <span>网易云会员</span>
        <span class="nico-danmu-ind" id="nico-ncm-ind">未填</span>
      </div>
      <div class="nico-danmu-body" id="nico-ncm-body">
        <div class="nico-danmu-row"><span>MUSIC_U</span><input class="nico-danmu-color" id="nico-ncm-cookie-in" type="text" placeholder="粘贴 MUSIC_U 的值，或整段 Cookie" autocomplete="off" spellcheck="false"></div>
        <div class="nico-danmu-row"><span>生效</span><button class="nico-danmu-test" id="nico-ncm-save" type="button">保存</button><button class="nico-danmu-test" id="nico-ncm-clear" type="button">清除</button><span class="nico-danmu-v" id="nico-ncm-st"></span></div>
        <div class="nico-danmu-tip">填了它，搜索结果会和手机 App 完全一致（能搜到原唱、按你的会员权益给曲目）。不填只能拿到网易云给「未登录访客」的降级结果：一片翻唱、冒名和同名单曲，热门原唱（尤其腾讯独家的那些）根本不在列表里——这是版权限制，任何第三方接口都一样，不是插件的问题。播放本身不受影响，能播的歌照样出全长。获取：浏览器登录 music.163.com → F12 → Application → Cookies → 复制 MUSIC_U 的值（整段 Cookie 直接粘也行，会自动提取）。Cookie 只存在本机、只发给音乐接口。</div>
      </div>
    </div>
    <div class="nico-danmu-set" id="nico-api-set">
      <div class="nico-danmu-hd" id="nico-api-toggle">
        <span>接口</span>
        <span class="nico-danmu-ind" id="nico-api-ind">默认</span>
      </div>
      <div class="nico-danmu-body" id="nico-api-body">
        <div class="nico-danmu-row"><span>音乐接口</span><input class="nico-danmu-color" id="nico-api-music-in" type="text" placeholder="留空=默认公共实例" autocomplete="off" spellcheck="false"></div>
        <div class="nico-danmu-row"><span>识曲接口</span><input class="nico-danmu-color" id="nico-api-id-in" type="text" placeholder="留空=跟随音乐接口" autocomplete="off" spellcheck="false"></div>
        <div class="nico-danmu-row"><span>生效</span><button class="nico-danmu-test" id="nico-api-save" type="button">保存</button><button class="nico-danmu-test" id="nico-api-test" type="button">测试</button><span class="nico-danmu-v" id="nico-api-st"></span></div>
        <div class="nico-danmu-tip">填的是 NeteaseCloudMusicApi 实例地址（例如 http://你的域名:3000），负责「搜歌结果按 ID 取直链」和「听歌识曲」；开 VPN / 代理后公共实例被挡、搜歌和识曲都报连不上时，换成你自己的实例即可恢复。留空就用默认公共实例；地址只存本机。</div>
      </div>
    </div>
    <div class="nico-gallery">
      <div class="nico-gal-post">
        <div class="nico-gal-head">
          <div class="nico-gal-ava" id="nico-gal-ava"></div>
          <div class="nico-gal-who">
            <div class="nico-gal-name" id="nico-gal-name">Nico</div>
            <div class="nico-gal-sub">为你推荐</div>
          </div>
          <button class="nico-gallery-add" type="button">上传</button>
          <button class="nico-gal-more" id="nico-gal-more" type="button" title="管理图片">···</button>
        </div>
        <div class="nico-gallery-roll" id="nico-gallery-roll"></div>
        <div class="nico-gal-dots" id="nico-gal-dots"></div>
        <div class="nico-gal-bar">
          <button class="nico-gal-ico nico-gal-like" type="button" aria-label="赞">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.3S4.6 15.7 4.6 10.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.4 2.4c0 5.3-7.4 9.9-7.4 9.9z"/></svg>
          </button>
          <span class="nico-gal-num" id="nico-gal-like-n">12,483</span>
          <button class="nico-gal-ico" type="button" aria-label="评论">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 11.6c0 4.1-3.7 7.4-8.2 7.4-1 0-2-.2-2.9-.5L4.6 20l1.3-3.4a7 7 0 0 1-1.9-5c0-4.1 3.7-7.4 8.2-7.4s8 3.3 8 7.4z"/></svg>
          </button>
          <span class="nico-gal-num">328</span>
          <button class="nico-gal-ico" type="button" aria-label="转发">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5h12.5M13.5 4l3.5 3.5-3.5 3.5"/><path d="M20 16.5H7.5M10.5 13 7 16.5l3.5 3.5"/></svg>
          </button>
          <span class="nico-gal-num">87</span>
          <button class="nico-gal-ico" type="button" aria-label="分享">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 3.2 3.6 9.9l6.8 2.9 2.9 6.8 7.5-16.4z"/><path d="M10.4 12.8 14.6 8.6"/></svg>
          </button>
          <span class="nico-gal-num">156</span>
          <span class="nico-gal-gap"></span>
          <button class="nico-gal-ico nico-gal-save" type="button" aria-label="收藏">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h11v17l-5.5-4.2-5.5 4.2v-17z"/></svg>
          </button>
        </div>
      </div>
    </div>
    <input type="file" id="nico-quick-file" accept="image/*" style="display:none">
  </div>
</div>
<div class="nico-pl" id="nico-pl" data-view="center">
  <div class="nico-pl-view nico-pl-view-center">
    <div class="nico-pl-hd">
      <button class="nico-pl-x" id="nico-pl-close" type="button" title="关闭歌单">×</button>
      <span class="nico-pl-hd-t">歌单</span>
      <button class="nico-pl-hd-btn" id="nico-pl-import" type="button" title="导入网易云歌单（链接或ID）">导入</button>
    </div>
    <div class="nico-pl-body">
      <div class="nico-pl-sec">角色歌单</div>
      <div class="nico-pl-rows" id="nico-pl-chars"></div>
      <div class="nico-pl-sec"><span>我的歌单</span><button class="nico-pl-add" id="nico-pl-new" type="button">+ 新建歌单</button></div>
      <div class="nico-pl-rows" id="nico-pl-customs"></div>
    </div>
  </div>
  <div class="nico-pl-view nico-pl-view-detail">
    <div class="nico-pl-hd">
      <button class="nico-pl-back" id="nico-pl-d-back" type="button" title="返回">‹</button>
      <span class="nico-pl-hd-t" id="nico-pl-d-name">歌单</span>
      <button class="nico-pl-hd-btn" id="nico-pl-d-play" type="button">播放全部</button>
    </div>
    <div class="nico-pl-body">
      <div class="nico-pl-d-meta" id="nico-pl-d-info"></div>
      <div class="nico-pl-songs" id="nico-pl-d-list"></div>
    </div>
  </div>
  <div class="nico-pl-pick" id="nico-pl-pick">
    <div class="nico-pl-pick-card">
      <div class="nico-pl-pick-hd"><span>添加到歌单</span><button id="nico-pl-pick-x" type="button" title="关闭">×</button></div>
      <input class="nico-pl-pick-in" id="nico-pl-pick-search" placeholder="筛选歌单…" autocomplete="off">
      <div class="nico-pl-pick-rows" id="nico-pl-pick-list"></div>
    </div>
  </div>
  <div class="nico-pl-modal" id="nico-pl-modal"></div>
</div>
<div class="nico-drg" id="Nico-Draw-Close"><div class="nico-d-br"></div></div>
<dialog class="nico-pst-mask" id="nico-pst-mask" aria-label="我的方案">
  <div class="nico-pst-box">
    <div class="nico-pst-hd">
      <div>
        <div class="nico-pst-tt">我的方案</div>
        <div class="nico-pst-sub" id="nico-pst-sub">保存整套装扮，随时一键切回</div>
      </div>
      <button class="nico-pst-x" id="nico-pst-x" type="button" aria-label="关闭">✕</button>
    </div>
    <div class="nico-pst-top"><button class="nico-pst-add" id="nico-pst-add" type="button">＋ 保存当前装扮</button></div>
    <div class="nico-pst-ls" id="nico-pst-ls"></div>
    <div class="nico-pst-ft">
      <input class="nico-pst-in" id="nico-pst-in" type="text" maxlength="24" placeholder="起个名字（可不填）" autocomplete="off" enterkeyhint="done">
      <button class="nico-pst-save" id="nico-pst-save" type="button">保存</button>
    </div>
  </div>
</dialog>
`;
document.body.appendChild(panel);

/* ===== v1.88.17 美化方案：把当前整套装扮存成方案，点击箭头随时切换 ===== */
var nicoPstMaskEl = panel.querySelector('#nico-pst-mask');
var nicoPstLsEl = panel.querySelector('#nico-pst-ls');
var nicoPstInEl = panel.querySelector('#nico-pst-in');
var nicoPstSubEl = panel.querySelector('#nico-pst-sub');
var NICO_PST_KEY = 'presets';
var NICO_PST_LS = ['nico-prof-v171','nico-quick-v171','nico-gal-order-v190','nico-galava-v180','nico-galname-v180'];
/* 装扮类的 localStorage 全都要进方案：以前只写死了五个键，收藏、本地歌单、弹幕配色这些一换方案就丢。
   排除的是跟「装扮」无关、或换机器必须保留的：重置标记、网易云 cookie、API 地址、云同步开关。 */
var NICO_PST_LS_SKIP = ['nico-reset-171','nico-ncm-cookie','nico-api-id','nico-api-music','nico-cloud','nico-presets','nico-favs','nico-favs-bak','nico-playlist','nico-playlist-bak','nico-au-index'];
/* 收藏、播放列表、音频缓存索引是「用户的歌」，不是装扮：切方案绝不能拿旧快照把它们盖掉 */
function nicoPstLsProtected(k){
    k = String(k || '');
    return k === 'nico-favs' || k === 'nico-favs-bak' || k === 'nico-playlist' || k === 'nico-playlist-bak' || k === 'nico-au-index';
}
function nicoPstLsKeys(){
    var out = [], i, k;
    try{
        for(i = 0; i < localStorage.length; i++){
            k = localStorage.key(i);
            if(!k || k.indexOf('nico-') !== 0) continue;
            if(NICO_PST_LS_SKIP.indexOf(k) >= 0) continue;
            out.push(k);
        }
    }catch(e){}
    if(!out.length) out = NICO_PST_LS.slice();
    return out;
}
var nicoPstCache = null;

function nicoPstReadStore(db, st){
    return new Promise(function(res){
        var done = false;
        var fin = function(v){ if(done) return; done = true; clearTimeout(tm); res(v); };
        var tm = setTimeout(function(){ fin(null); }, 9000);
        try{
            var tx = db.transaction(st, 'readonly');
            var os9 = tx.objectStore(st);
            var kq = os9.getAllKeys(), vq = os9.getAll();
            tx.oncomplete = function(){
                var ks = kq.result || [], vs = vq.result || [], out = [];
                for(var i = 0; i < ks.length; i++){
                    if(st === 'profile' && String(ks[i]) === NICO_PST_KEY) continue;
                    /* 每套方案自己的数据键不进快照：否则每存一套都会把其它几套的整包再抄一遍，越存越慢 */
                    if(st === 'profile' && String(ks[i]).indexOf('pst:') === 0) continue;
                    out.push({ k: ks[i], v: vs[i] });
                }
                fin(out);
            };
            tx.onerror = function(){ fin(null); };
            tx.onabort = function(){ fin(null); };
        }catch(e){ fin(null); }
    });
}
function nicoPstSnapshot(){
    return nicoDB().then(function(db){
        var out = { v: 1, at: Date.now(), profile: [], images: [], gallery: [], playlists: [], ls: {} };
        var bad = false;
        return ['profile','images','gallery','playlists'].reduce(function(chain, st){
            return chain.then(function(){
                return nicoPstReadStore(db, st).then(function(arr){
                    if(!arr){ bad = true; out[st] = []; }
                    else out[st] = arr;
                });
            });
        }, Promise.resolve()).then(function(){
            if(bad) return null;
            var lsKeys = nicoPstLsKeys();
            for(var i = 0; i < lsKeys.length; i++){
                var k = lsKeys[i];
                try{ var v = localStorage.getItem(k); if(v !== null) out.ls[k] = v; }catch(e){}
            }
            return out;
        });
    }).catch(function(){ return null; });
}
function nicoPstBytes(data){
    var n = 0;
    if(!data) return 0;
    try{
        ['profile','images','gallery','playlists'].forEach(function(st){
            (data[st] || []).forEach(function(it){
                var v = it && it.v;
                if(typeof v === 'string') n += v.length;
                else if(v && typeof v.size === 'number') n += v.size;
                else if(v){ try{ n += JSON.stringify(v).length; }catch(e){} }
            });
        });
        var ls = data.ls || {};
        Object.keys(ls).forEach(function(k){ n += String(ls[k]).length; });
    }catch(e){}
    return n;
}
/* 手机浏览器配额有限，图片过大时按需重编码成较小的 JPEG，只在存不下或超体量时触发 */
function nicoPstShrinkItem(v, maxEdge, q){
    return new Promise(function(res){
        var isStr = (typeof v === 'string' && v.indexOf('data:image/') === 0);
        var isBlob = false;
        try{ isBlob = (typeof Blob !== 'undefined' && v instanceof Blob && v.type && v.type.indexOf('image/') === 0); }catch(e){}
        if(!isStr && !isBlob) return res(v);
        var size = isStr ? v.length : (v.size || 0);
        if(size < 260000) return res(v);
        var objUrl = '', src = v;
        if(isBlob){ try{ objUrl = URL.createObjectURL(v); src = objUrl; }catch(e){ return res(v); } }
        var img = new Image();
        var finish = function(out){
            if(objUrl){ try{ URL.revokeObjectURL(objUrl); }catch(e){} }
            res(out || v);
        };
        img.onload = function(){
            try{
                var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
                if(!w || !h) return finish(v);
                var sc = Math.min(1, maxEdge / Math.max(w, h));
                var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                var cx = cv.getContext('2d');
                cx.fillStyle = '#ffffff';
                cx.fillRect(0, 0, cw, ch);
                cx.drawImage(img, 0, 0, cw, ch);
                var out = cv.toDataURL('image/jpeg', q || 0.82);
                finish((out && out.length < size) ? out : v);
            }catch(e){ finish(v); }
        };
        img.onerror = function(){ finish(v); };
        img.src = src;
    });
}
function nicoPstShrink(data, maxEdge, q){
    if(!data) return Promise.resolve(data);
    return ['profile','images','gallery','playlists'].reduce(function(chain, st){
        return chain.then(function(){
            return (data[st] || []).reduce(function(c2, it){
                return c2.then(function(){
                    return nicoPstShrinkItem(it.v, maxEdge, q).then(function(nv){ it.v = nv; });
                });
            }, Promise.resolve());
        });
    }, Promise.resolve()).then(function(){ return data; });
}
function nicoPstRestore(data){
    if(!data) return Promise.resolve({ ok: false, fail: ['快照'] });
    var failed = [];
    return nicoDB().then(function(db){
        var order = ['profile','images','gallery','playlists'];
        return order.reduce(function(chain, st){
            return chain.then(function(){
                return new Promise(function(res){
                    try{
                        var tx = db.transaction(st, 'readwrite');
                        var osA = tx.objectStore(st);
                        /* 老方案里没带这个库（例如 v1.88.25 之前的方案没有 playlists）：
                           保持现有内容不动，绝不能按空数组清库，否则一套旧方案就把歌单洗了 */
                        var arr = Array.isArray(data[st]) ? data[st] : null;
                        if(!arr){ res(); return; }
                        if(st === 'profile'){
                            /* 只替换装扮相关的键，方案清单本身要留着，否则切一次就自杀了 */
                            var kq = osA.getAllKeys();
                            kq.onsuccess = function(){
                                (kq.result || []).forEach(function(k){
                                    if(String(k) === NICO_PST_KEY) return;
                                    if(String(k).indexOf('pst:') === 0) return;
                                    try{ osA.delete(k); }catch(e){}
                                });
                                for(var i = 0; i < arr.length; i++){ try{ osA.put(arr[i].v, arr[i].k); }catch(e){} }
                            };
                        }else{
                            try{ osA.clear(); }catch(e){}
                            for(var j = 0; j < arr.length; j++){ try{ osA.put(arr[j].v, arr[j].k); }catch(e){} }
                        }
                        tx.oncomplete = function(){ res(); };
                        tx.onerror = function(){ failed.push(st); res(); };
                        tx.onabort = function(){ failed.push(st); res(); };
                    }catch(e){ failed.push(st); res(); }
                }).then(function(){ return new Promise(function(r){ setTimeout(r, 0); }); });
            });
        }, Promise.resolve()).then(function(){
            var ls = data.ls || {};
            Object.keys(ls).forEach(function(k){
                if(nicoPstLsProtected(k)) return;
                try{ localStorage.setItem(k, ls[k]); }catch(e){ failed.push(k); }
            });
            try{ localStorage.setItem('nico-reset-171', '1'); }catch(e){}
            return { ok: !failed.length, fail: failed };
        });
    }).catch(function(e){ return { ok: false, fail: ['数据库'] }; });
}
function nicoPstLoad(){
    return nicoProfileGet(NICO_PST_KEY).then(function(v){
        if(!v || !Array.isArray(v.list)) v = { v: 1, list: [], cur: '' };
        var legacy = false;
        (v.list || []).forEach(function(it){ if(it && it.data) legacy = true; });
        if(legacy){
            /* 老版本把每套方案的整包数据都塞在同一个键里，于是每切一次都要重写几 MB、
               酒馆正在生成时就卡在这一下。这里就地拆成「小索引 + 每套一个数据键」。 */
            var jobs = (v.list || []).map(function(it){
                if(!it || !it.data) return Promise.resolve();
                nicoPstDataCache[String(it.id)] = it.data;
                return nicoProfileSet(nicoPstDataKey(it.id), it.data).catch(function(){});
            });
            return Promise.all(jobs).then(function(){
                var stripped = nicoPstStrip(v);
                nicoPstCache = stripped;
                nicoPstPersist(stripped).catch(function(){});
                return stripped;
            });
        }
        nicoPstCache = v;
        return v;
    }).catch(function(){
        if(!nicoPstCache) nicoPstCache = { v: 1, list: [], cur: '' };
        return nicoPstCache;
    });
}
var nicoPstDataCache = {};
function nicoPstStrip(state){
    var c = { v: 2, cur: (state && state.cur) || '', list: [] };
    ((state && state.list) || []).forEach(function(it){
        if(!it) return;
        var b = it.bytes;
        if(typeof b !== 'number'){ try{ b = it.data ? nicoPstBytes(it.data) : 0; }catch(e){ b = 0; } }
        c.list.push({ id: it.id, name: it.name, at: it.at, bytes: b });
    });
    return c;
}
function nicoPstPersist(state){ return nicoProfileSet(NICO_PST_KEY, nicoPstStrip(state)); }
function nicoPstDataKey(id){ return 'pst:' + String(id); }
function nicoPstGetData(id){
    var k = String(id);
    if(nicoPstDataCache[k]) return Promise.resolve(nicoPstDataCache[k]);
    return nicoProfileGet(nicoPstDataKey(k)).then(function(d){
        if(d) nicoPstDataCache[k] = d;
        return d || null;
    }).catch(function(){ return null; });
}
function nicoPstPutData(id, data){
    nicoPstDataCache[String(id)] = data;
    return nicoProfileSet(nicoPstDataKey(id), data);
}
function nicoPstDropData(id){
    delete nicoPstDataCache[String(id)];
    return nicoProfileDrop(nicoPstDataKey(id));
}
function nicoPstWhen(ts){
    try{
        var d = new Date(ts || Date.now());
        var p = function(n){ return (n < 10 ? '0' : '') + n; };
        return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + p(d.getHours()) + ':' + p(d.getMinutes());
    }catch(e){ return ''; }
}
function nicoPstRender(){
    if(!nicoPstLsEl) return;
    var st = nicoPstCache || { list: [], cur: '' };
    var list = st.list || [];
    if(!list.length){
        nicoPstLsEl.innerHTML = '<div class="nico-pst-empty">还没有存过方案<br>把装扮调好后，在下面起个名字点「保存当前」</div>';
    }else{
        var h = '';
        for(var i = 0; i < list.length; i++){
            var it = list[i] || {};
            var on = (it.id && it.id === st.cur);
            h += '<div class="nico-pst-it' + (on ? ' on' : '') + '" data-pid="' + muEsc(String(it.id || '')) + '">'
               +   '<div class="nico-pst-tx">'
               +     '<div class="nico-pst-nm">' + muEsc(it.name || ('方案 ' + (i + 1))) + '</div>'
               +     '<div class="nico-pst-tm">' + nicoPstWhen(it.at) + '</div>'
               +   '</div>'
               +   '<span class="nico-pst-ck">' + (on ? '使用中' : '点击应用') + '</span>'
               +   '<button class="nico-pst-del" type="button" data-pdel="' + muEsc(String(it.id || '')) + '" aria-label="删除这套方案">×</button>'
               + '</div>';
        }
        nicoPstLsEl.innerHTML = h;
    }
    if(nicoPstSubEl){
        nicoPstSubEl.textContent = list.length ? ('共 ' + list.length + ' 套 · 点一下就切回去') : '保存整套装扮，随时一键切回';
    }
}
function nicoPstSyncTheme(){
    if(!panel || !nicoPstMaskEl) return;
    try{
        var cs = getComputedStyle(panel), st = nicoPstMaskEl.style;
        ['--m-fg','--m-bg','--m-sub','--m-line','--m-fill','--m-panel','--m-ink','--m-on-ink'].forEach(function(k){
            var v = cs.getPropertyValue(k);
            if(v && v.trim()) st.setProperty(k, v.trim());
        });
        nicoPstMaskEl.setAttribute('data-dark', panel.classList.contains('nico-mono-dark') ? '1' : '');
    }catch(e){}
}
function nicoPstOpen(){
    if(!nicoPstMaskEl) return;
    nicoPstSyncTheme();
    try{
        /* showModal 会把弹窗放进 top layer：不管面板或 body 上有没有 transform、筛选、滚动，它都相对屏幕居中 */
        if(typeof nicoPstMaskEl.showModal === 'function'){
            if(!nicoPstMaskEl.open) nicoPstMaskEl.showModal();
        }else{
            nicoPstMaskEl.hidden = false;
            nicoPstMaskEl.setAttribute('open','');
        }
    }catch(e){
        try{ nicoPstMaskEl.hidden = false; nicoPstMaskEl.setAttribute('open',''); }catch(_e){}
    }
    nicoPstLoad().then(nicoPstRender).catch(nicoPstRender);
}
function nicoPstClose(){
    if(!nicoPstMaskEl) return;
    try{
        if(typeof nicoPstMaskEl.close === 'function' && nicoPstMaskEl.open) nicoPstMaskEl.close();
        else { nicoPstMaskEl.removeAttribute('open'); nicoPstMaskEl.hidden = true; }
    }catch(e){ try{ nicoPstMaskEl.hidden = true; }catch(_e){} }
}
function nicoPstBusy(){
    try{
        var b = document.querySelector('#mes_stop');
        if(!b || b.offsetParent === null) return false;
        var r = b.getBoundingClientRect();
        return !!(r && r.width > 4 && r.height > 4);
    }catch(e){ return false; }
}
function nicoPstApply(id){
    var st = nicoPstCache || { list: [], cur: '' };
    var it = null;
    for(var i = 0; i < (st.list || []).length; i++){ if(st.list[i] && String(st.list[i].id) === String(id)){ it = st.list[i]; break; } }
    if(!it) return;
    if(nicoPstBusy()){ nicoShowToast('这一轮回复结束再切换方案'); return; }
    var nm = it.name || '方案';
    nicoShowToast('正在切换到「' + nm + '」…');
    nicoPstGetData(it.id).then(function(dat){
        if(!dat){ nicoShowToast('这套方案的数据不见了，重新保存一次'); return; }
        /* 先就地生效：拿快照里的资料对象与本地键直接贴到界面上，不等 IndexedDB 写完 */
        try{
            var _prof = null, _pa = (dat.profile || []);
            for(var _i = 0; _i < _pa.length; _i++){
                if(_pa[_i] && String(_pa[_i].k) === 'profile'){ _prof = _pa[_i].v; break; }
            }
            if(_prof){
                try{ if(typeof _prof === 'string') _prof = JSON.parse(_prof); }catch(_e){}
                try{ nicoApplyProfile(_prof); }catch(_e){}
            }
        }catch(e){}
        try{
            var _ls = dat.ls || {};
            Object.keys(_ls).forEach(function(k){
                if(nicoPstLsProtected(k)) return;
                try{ localStorage.setItem(k, _ls[k]); }catch(e){}
            });
        }catch(e){}
        return nicoPstRestore(dat).then(function(rs){
            st.cur = it.id;
            nicoPstCache = st;
            nicoPstRender();
            return nicoPstPersist(st).then(function(){ return rs; }, function(){ return rs; });
        }).then(function(rs){
            /* 原地把头像、背景、ID、快拍、相册重新读一遍贴回去，不刷新页面 */
            return nicoPstRepaintAll().then(function(){ return rs; });
        }).then(function(rs){
            if(rs && rs.fail && rs.fail.length){
                nicoShowToast('已切到「' + nm + '」，但 ' + rs.fail.slice(0, 2).join(' / ') + ' 没写成（空间可能不够）');
            }else{
                nicoShowToast('已切换到「' + nm + '」');
            }
        });
    }).catch(function(e){
        console.warn('[nico-pst] 切换方案失败', e);
        nicoShowToast('切换出错，已尽量就地生效');
    });
}
function nicoPstRepaintAll(){
    return new Promise(function(res){
        try{
            nicoReloadProfile();
            /* 相册 / 五张卡片 / 歌单这些要读图片、解图，酒馆正在流式输出时一坨放在同一帧里会顶住文字。
               先让当前这帧画完，再把这些重绘挪到下一帧去做。 */
            setTimeout(function(){ nicoPstRepaintRest(); }, 0);
            setTimeout(function(){ try{ nicoMonoScheme(); }catch(e){} res(true); }, 300);
        }catch(e){ res(false); }
    });
}
function nicoPstRepaintRest(){
        try{
            try{
                nicoProfileGet('quickpics').then(function(arr){
                    if(!arr || !arr.length) return;
                    for(var qi = 0; qi < nicoQuickImgs.length && qi < arr.length; qi++){
                        if(arr[qi] && arr[qi].indexOf('data:') === 0) nicoQuickImgs[qi].src = arr[qi];
                    }
                }).catch(function(){});
            }catch(e){}
            try{ if(typeof nicoLoadGallery === 'function') nicoLoadGallery(); }catch(e){}
            try{ if(typeof nicoGalPaintName === 'function') nicoGalPaintName(); }catch(e){}
            /* 音乐卡片五张图、角色歌单/我的歌单、收藏：也都是「能改的东西」，切方案时一起重绘 */
            try{
                nicoProfileGet('mcards').then(function(arr){
                    nicoMcards = nicoMcardsNorm(arr);
                    try{ nicoMcardsPaint(); }catch(e){}
                }).catch(function(){});
            }catch(e){}
            try{
                var _fr = localStorage.getItem('nico-favs');
                if(_fr){ var _fo = JSON.parse(_fr); if(Array.isArray(_fo)) nicoFavs = _fo; }
            }catch(e){}
            try{
                if(typeof nicoPLLoad === 'function'){
                    nicoPLLoad().then(function(){
                        try{ nicoRenderChars(); }catch(e){}
                        try{ nicoRenderCustoms(); }catch(e){}
                    }, function(){});
                }
            }catch(e){}
        }catch(e){}
}
function nicoPstFreeAudio(){
    return nicoDB().then(function(db){
        return new Promise(function(res){
            try{
                var tx = db.transaction('audio', 'readwrite');
                var osF = tx.objectStore('audio');
                var n = 0;
                tx.oncomplete = function(){ res(n); };
                tx.onerror = function(){ res(0); };
                var cq = osF.count();
                cq.onsuccess = function(){ n = cq.result || 0; };
                try{ osF.clear(); }catch(e){}
            }catch(e){ res(0); }
        });
    }).catch(function(){ return 0; });
}
function nicoPstSaveCurrent(name){
    var nm0 = String(name || (nicoPstInEl && nicoPstInEl.value) || '').trim();
    var t0 = Date.now();
    nicoShowToast('正在读取当前装扮…');
    var guard = new Promise(function(res){ setTimeout(function(){ res('__timeout__'); }, 15000); });
    /* 先把面板上的头像/背景/ID 写进库里，再抓快照 —— 否则刚换的图没落库，方案里就是旧的 */
    nicoSaveProfileP().then(function(){ return null; }, function(){ return null; })
    .then(function(){ return Promise.race([nicoPstSnapshot(), guard]); }).then(function(data){
        if(data === '__timeout__'){ nicoShowToast('读取装扮超时，先关掉其它酒馆页面再试'); return; }
        if(!data){ nicoShowToast('读取装扮失败，刷新页面后再试'); return; }
        var bytes = nicoPstBytes(data);
        var prep = (bytes > 8 * 1048576) ? nicoPstShrink(data, 1600, 0.85) : Promise.resolve(data);
        return prep.then(function(d2){
            return nicoPstLoad().then(function(st){
                var nm = nm0 || ('方案 ' + ((st.list || []).length + 1));
                var id = 'p' + Date.now().toString(36) + Math.floor(Math.random() * 90 + 10);
                var item = { id: id, name: nm.slice(0, 24), at: Date.now(), bytes: nicoPstBytes(d2) };
                var put = function(data){
                    /* 数据单独一个键：以后切换方案只改索引，不会每次重写整包 */
                    return nicoPstPutData(id, data).then(function(){
                        var base = (st.list || []).slice();
                        st.list = [{ id: id, name: item.name, at: item.at, bytes: nicoPstBytes(data) }].concat(base.filter(function(x){ return x && String(x.id) !== id; }));
                        if(st.list.length > 6) st.list.length = 6;
                        st.cur = id;
                        return nicoPstPersist(st).catch(function(e){ st.list = base; throw e; });
                    });
                };
                return put(d2).catch(function(e){
                    var en = String((e && (e.name || e.message)) || '');
                    if(en.indexOf('Quota') >= 0 || en.indexOf('quota') >= 0){
                        return nicoPstShrink(d2, 1200, 0.7).then(function(d3){ return put(d3); });
                    }
                    throw e;
                }).then(function(){
                    nicoPstCache = st;
                    if(nicoPstInEl) nicoPstInEl.value = '';
                    nicoPstRender();
                    var mb = Math.round(nicoPstBytes(nicoPstDataCache[String(id)] || d2) / 1048576 * 10) / 10;
                    nicoShowToast('已保存「' + nm + '」' + (mb >= 0.1 ? (' · ' + mb + 'MB') : '') + ' · ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
                });
            });
        });
    }).catch(function(e){
        var en = String((e && (e.name || e.message)) || '未知错误');
        if(en.indexOf('Quota') >= 0 || en.indexOf('quota') >= 0){
            nicoShowToast('浏览器空间不够，存不下这套装扮', '清空音频缓存', function(){
                nicoPstFreeAudio().then(function(n){
                    nicoShowToast('已清掉 ' + n + ' 首缓存，再点保存试试');
                });
            }, 9000);
        }else{
            nicoShowToast('保存失败：' + en);
        }
    });
}
function nicoPstDelete(id){
    var st = nicoPstCache || { list: [], cur: '' };
    var before = (st.list || []).length;
    st.list = (st.list || []).filter(function(x){ return !x || String(x.id) !== String(id); });
    if(st.list.length === before) return;
    if(String(st.cur) === String(id)) st.cur = '';
    nicoPstCache = st;
    nicoPstPersist(st).then(function(){
        nicoPstDropData(id);
        nicoPstRender();
        nicoShowToast('已删除这套方案');
    }).catch(function(){ nicoShowToast('删除失败，稍后再试'); });
}
try{
    if(nicoPstMaskEl){
        /* 弹窗挂到 body 上：万一面板祖先带 transform/滤镜，fixed 会退化成相对面板定位，弹窗就偏到屏幕外 */
        try{ document.body.appendChild(nicoPstMaskEl); }catch(_e){}
    }
    if(nicoPstMaskEl){
        var nicoPstArw = panel.querySelector('.nico-ig-cv');
        if(nicoPstArw){
            nicoPstArw.addEventListener('click', function(e){
                e.stopPropagation();
                e.preventDefault();
                nicoPstOpen();
            });
        }
        var nicoPstX = nicoPstMaskEl.querySelector('#nico-pst-x');
        if(nicoPstX) nicoPstX.addEventListener('click', function(e){ e.stopPropagation(); nicoPstClose(); });
        nicoPstMaskEl.addEventListener('click', function(e){ if(e.target === nicoPstMaskEl) nicoPstClose(); });
        /* 手机上按返回键/浏览器手势会触发 cancel，交给原生关闭，避免弹窗卡在打开态 */
        nicoPstMaskEl.addEventListener('cancel', function(e){ try{ e.preventDefault(); }catch(_e){} nicoPstClose(); });
        var nicoPstAdd = nicoPstMaskEl.querySelector('#nico-pst-add');
        if(nicoPstAdd) nicoPstAdd.addEventListener('click', function(e){ e.stopPropagation(); nicoPstSaveCurrent(); });
        var nicoPstSave = nicoPstMaskEl.querySelector('#nico-pst-save');
        if(nicoPstSave) nicoPstSave.addEventListener('click', function(e){ e.stopPropagation(); nicoPstSaveCurrent(); });
        if(nicoPstInEl) nicoPstInEl.addEventListener('keydown', function(e){
            if(e.key === 'Enter' || e.keyCode === 13){ e.preventDefault(); try{ nicoPstInEl.blur(); }catch(_e){} nicoPstSaveCurrent(); }
        });
        if(nicoPstLsEl) nicoPstLsEl.addEventListener('click', function(e){
            var del = e.target && e.target.closest ? e.target.closest('[data-pdel]') : null;
            if(del){ e.stopPropagation(); nicoPstDelete(del.getAttribute('data-pdel')); return; }
            var it = e.target && e.target.closest ? e.target.closest('[data-pid]') : null;
            if(it){ e.stopPropagation(); nicoPstApply(it.getAttribute('data-pid')); }
        });
    }
}catch(e){}



try{
    setTimeout(function(){ nicoPinBand(); nicoPageGuard(); nicoSyncPanelWidth(); }, 700);
    setTimeout(function(){ nicoPinBand(); nicoPageGuard(); nicoAuditOnce(); }, 2600);
    window.addEventListener('orientationchange', function(){
        setTimeout(function(){ applyLyricStyle(); nicoPageGuard(); }, 350);
    });
}catch(e){}

        (function(){
            if(window.__nicoEmToggleBound) return; window.__nicoEmToggleBound = true;
            try{
                document.addEventListener('click', function(ev){
                    var t = ev.target;
                    if(!t || !t.closest) return;
                    var em = t.closest('#chat .mes_block em, #chat .mes_text em');
                    if(!em) return;
                    em.classList.toggle('nico-em-show');
                    ev.stopPropagation();
                }, true);
            }catch(err){}
        })();

var sY=0, sX=0, isT=false, isM=false, ticking=false;

var NICO_TOP_HOT=60;
var nicoWidAt=0;
function nicoSyncPanelWidth(){
    try{
        if(!panel) return;
        if(window.innerWidth <= 768){ panel.style.maxWidth=''; return; }
        var c=document.querySelector('#chat');
        var w=c?Math.round(c.getBoundingClientRect().width):0;
        if(w>120 && w<=window.innerWidth) panel.style.maxWidth=w+'px';
        else panel.style.maxWidth='';
    }catch(e){}
}
window.addEventListener('resize', function(){
    var t=Date.now();
    if(t-nicoWidAt<150) return;
    nicoWidAt=t;
    nicoSyncPanelWidth();
}, {passive:true});
var handlers = {
    ts: function(e){ try{ sY=e.touches[0].clientY; sX=e.touches[0].clientX; }catch(_e){ return; } isT=sY<=NICO_TOP_HOT; },
    tm: function(e){
      if(!isT) return;
      if(!ticking) {
        window.requestAnimationFrame(function(){
          try{
            var cY=e.touches[0].clientY, cX=e.touches[0].clientX;
            if(cY-sY>30 && Math.abs(cY-sY)>Math.abs(cX-sX)) {
              panel.classList.add('is-open'); isT=false; nicoSyncPanelWidth();
            }
          }catch(_e){}
          ticking = false;
        });
        ticking = true;
      }
    },
    md: function(e){ sY=e.clientY; sX=e.clientX; isT=sY<=NICO_TOP_HOT; isM=true; },
    mm: function(e){
      if(!isM||!isT) return;
      if(!ticking) {
        window.requestAnimationFrame(function(){
          if(e.clientY-sY>30 && Math.abs(e.clientY-sY)>Math.abs(e.clientX-sX)) {
            panel.classList.add('is-open'); isT=false; nicoSyncPanelWidth(); isM=false;
          }
          ticking = false;
        });
        ticking = true;
      }
    },
    mu: function(){ isM=false; }
};
document._nicoDrawPanelHandlers = handlers;
document.addEventListener('touchstart', handlers.ts, {passive: true});
document.addEventListener('touchmove', handlers.tm, {passive: true});
document.addEventListener('mousedown', handlers.md, {passive: true});
document.addEventListener('mousemove', handlers.mm, {passive: true});
document.addEventListener('mouseup', handlers.mu, {passive: true});

var pl = [];
if(!window.__nico_sys_audio) window.__nico_sys_audio = new window.Audio();
var au = window.__nico_sys_audio;
au.loop = false;
/* 音源自愈：真正放起来的音频如果时长和这首歌记载的差太远，说明拿到的不是这首歌的音源 */
try{
    au.addEventListener('loadedmetadata', function(){
        try{
            var gs = playlist[cIdx];
            if(!gs || gs._durHealed) return;
            var gd = au.duration, gw = Number(gs.dur) || 0;
            if(!isFinite(gd) || gd < 45 || gw <= 60) return;
            var gDiff = Math.abs(gd - gw);
            if(gDiff < 30 || gDiff < gw * 0.25) return;
            gs._durHealed = 1;
            try{ console.log('[Nico-Draw-Panel] 这份音源 ' + Math.round(gd) + 's 与《' + gs.name + '》的 ' + Math.round(gw) + 's 对不上，自动重搜'); }catch(_e){}
            try{ if(gs.sid) nicoAuDrop(gs.sid); }catch(e2){}
            gs.url = ''; gs._blob = '';
            setTimeout(function(){
                try{
                    var gi2 = playlist.indexOf(gs);
                    if(gi2 >= 0) nicoRefreshTrack(gi2, null, gs);
                }catch(e3){}
            }, 80);
        }catch(e){}
    });
}catch(e){}

var nicoVolume = parseInt(localStorage.getItem('nico-volume') || '100', 10);
if(isNaN(nicoVolume)) nicoVolume = 100;
nicoVolume = Math.max(0, Math.min(100, nicoVolume));
au.volume = nicoVolume / 100;
function nicoApplyVolumeUI(){
    var r = document.getElementById('nico-mu-vol'), v = document.getElementById('nico-mu-vol-v'), row = document.getElementById('nico-mu-vol-row');
    if(r) r.value = String(nicoVolume);
    if(v) v.textContent = nicoVolume + '%';
    if(row){ if(nicoVolume === 0) row.classList.add('mute'); else row.classList.remove('mute'); }
}
(function(){
    var r = document.getElementById('nico-mu-vol');
    if(!r) return;

    r.addEventListener('input', function(){
        nicoVolume = Math.max(0, Math.min(100, parseInt(r.value, 10) || 0));
        try{ au.volume = nicoVolume / 100; }catch(e){}
        var v = document.getElementById('nico-mu-vol-v'); if(v) v.textContent = nicoVolume + '%';
        var row = document.getElementById('nico-mu-vol-row');
        if(row){ if(nicoVolume === 0) row.classList.add('mute'); else row.classList.remove('mute'); }
    });

    r.addEventListener('change', function(){
        try{ localStorage.setItem('nico-volume', String(nicoVolume)); }catch(e){}
    });
    nicoApplyVolumeUI();
})();

var nicoKeepAliveOn = (localStorage.getItem('nico-keepalive') || '1') === '1';
var nicoHangPauseOn = (localStorage.getItem('nico-hangpause') || '1') === '1';

var nicoKaCtx = null, nicoKaOsc = null, nicoKaGain = null, nicoKaGainOn = false;
/* 保活只留 <audio> 那一路。以前这里还有一路 AudioContext 正弦（45Hz @ -64dBFS），
   在电脑端音箱/耳机上就是能听见的低频嗡嗡，并且和 35Hz 那道拍频成「嗡—嗡—」的脉动，
   两路合起来就是「不算静音」的元凶。现在不建 AudioContext，函数保留成空实现。 */
function nicoEnsureKaCtx(){ return null; }
function nicoKaSetGain(on){ nicoKaGainOn = !!on; }

var nicoKaBox = null;
function nicoKaHost(){
    try{
        if(nicoKaBox && nicoKaBox.parentNode) return nicoKaBox;
        nicoKaBox = document.createElement('div');
        nicoKaBox.id = 'nico-ka-host';
        nicoKaBox.setAttribute('aria-hidden', 'true');
        nicoKaBox.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0;overflow:hidden;pointer-events:none;z-index:-1;';
        (document.body || document.documentElement).appendChild(nicoKaBox);
    }catch(e){ nicoKaBox = null; }
    return nicoKaBox;
}
var nicoKaLastT = -1, nicoKaStuck = 0;
var nicoKA = window.__nico_ka_audio || null;
if(nicoKA && !nicoKA.__nicoSilent){
    try{ nicoKA.pause(); nicoKA.removeAttribute('src'); }catch(e){}
    nicoKA = null;
    try{ window.__nico_ka_audio = null; }catch(e){}
}
function nicoEnsureKA(){
    if(nicoKA) return nicoKA;
    try{
        var sr = 48000, n = Math.floor(sr * 1.2);
        var buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
        var wr = function(off, str){ for(var i=0;i<str.length;i++) dv.setUint8(off + i, str.charCodeAt(i)); };
        wr(0,'RIFF'); dv.setUint32(4, 36 + n * 2, true); wr(8,'WAVEfmt ');
        dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
        wr(36,'data'); dv.setUint32(40, n * 2, true);

        /* 16bit 里只用到最低±2 位（约 -84dBFS）：数字域有波形，浏览器「在放音频」的判定照样过，
           但任何扬声器/耳机都推不出这个电平。以前是 ±16（-66dBFS），电脑端能听出低鸣。 */
        var kaAmp = 1, kaFreq = 35, kaStep = 2 * Math.PI * kaFreq / sr;
        for(var ki = 0; ki < n; ki++){
            var kaV = Math.sin(kaStep * ki) * kaAmp + (Math.random() * 2 - 1);
            dv.setInt16(44 + ki * 2, Math.round(kaV), true);
        }

        /* v1.88.12 起就不再用 19kHz 超声波（会解调出「嘶——」）；这一版再把电平压到 -84dBFS
           并去掉另一路 AudioContext 正弦，电脑端彻底听不到声音。 */

        var url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
        var el = document.createElement('audio');
        el.src = url; el.loop = true; el.preload = 'auto'; el.volume = 1; el.muted = false;
        el.setAttribute('playsinline', '');
        el.setAttribute('webkit-playsinline', '');
        el.setAttribute('x5-playsinline', '');
        try{ el.__nicoSilent = true; }catch(e){}
        ['pause','ended','stalled','waiting','suspend','emptied'].forEach(function(ev){
            try{ el.addEventListener(ev, nicoKaRevive); }catch(e){}
        });
        var kaBox = nicoKaHost();
        if(kaBox){ try{ kaBox.appendChild(el); }catch(e){} }
        nicoKA = el;
        try{ window.__nico_ka_audio = el; }catch(e){}
    }catch(e){ nicoKA = null; }
    return nicoKA;
}

function nicoKaRevive(){
    if(!nicoKeepAliveOn) return;
    if(document.visibilityState !== 'hidden') return;
    var a = nicoKA;
    if(!a || !a.paused) return;
    try{ var pr = a.play(); if(pr && pr.catch) pr.catch(function(){}); }catch(e){}
    var ctx = nicoKaCtx;
    if(ctx && ctx.state === 'suspended'){
        try{ var r = ctx.resume(); if(r && r.catch) r.catch(function(){}); }catch(e){}
    }
}

var nicoMediaHeld = false;
function nicoSongMeta(s){
    try{
        if(!navigator.mediaSession || !window.MediaMetadata) return;
        if(!s || !s.name) return;
        var art = [];
        try{
            var p = String(s.pic || '');
            if(p.indexOf('//') === 0) p = 'https:' + p;
            p = p.replace(/^http:\/\//, 'https://');
            if(/^https?:\/\//.test(p)){
                if(/126\.net|163\.com/.test(p)){
                    var szs = [192, 384, 512], zi;
                    for(zi = 0; zi < szs.length; zi++){
                        var u = /[?&]param=/.test(p)
                            ? p.replace(/param=[^&]*/, 'param=' + szs[zi] + 'y' + szs[zi])
                            : p + (p.indexOf('?') < 0 ? '?' : '&') + 'param=' + szs[zi] + 'y' + szs[zi];
                        art.push({ src: u, sizes: szs[zi] + 'x' + szs[zi], type: 'image/jpeg' });
                    }
                }else{
                    art = [{ src: p, sizes: '512x512', type: 'image/jpeg' }];
                }
            }
        }catch(e){}
        navigator.mediaSession.metadata = new MediaMetadata({
            title: s.name,
            artist: s.artist || '',
            album: 'Nico Draw Panel',
            artwork: art
        });
    }catch(e){}
}
function nicoKaMeta(){
    try{
        if(!navigator.mediaSession || !window.MediaMetadata) return;
        if(typeof au !== 'undefined' && au && !au.paused) return;
        var cur = (typeof playlist !== 'undefined' && playlist && typeof cIdx === 'number') ? playlist[cIdx] : null;
        if(cur && cur.name){ nicoSongMeta(cur); return; }
        navigator.mediaSession.metadata = new MediaMetadata({ title: '静音保活', artist: 'Nico Draw Panel', album: '后台运行中' });
    }catch(e){}
}
function nicoMediaHold(on){
    try{
        if(!navigator.mediaSession) return;
        if(on){
            if(!(nicoKeepAliveOn || nicoGenKeep)) return;
            if(!nicoMediaHeld){
                nicoKaMeta();
                nicoMediaHeld = true;
            }
            try{ navigator.mediaSession.playbackState = 'playing'; }catch(e){}
        }else{
            if(!nicoMediaHeld) return;
            try{ navigator.mediaSession.playbackState = 'paused'; }catch(e){}
            nicoMediaHeld = false;
        }
    }catch(e){}
}

var nicoWakeLock = null, nicoWakeBusy = false;
function nicoWakeAcquire(){
    if(!nicoKeepAliveOn) return;
    if(!(navigator.wakeLock && navigator.wakeLock.request)) return;
    if(nicoWakeLock || nicoWakeBusy) return;
    if(document.visibilityState === 'hidden') return;
    nicoWakeBusy = true;
    try{
        navigator.wakeLock.request('screen').then(function(lock){
            nicoWakeBusy = false;
            nicoWakeLock = lock;
            try{ lock.addEventListener('release', function(){ nicoWakeLock = null; }); }catch(e){}
        }).catch(function(){ nicoWakeBusy = false; });
    }catch(e){ nicoWakeBusy = false; }
}
function nicoWakeRelease(){
    if(nicoWakeLock){ try{ nicoWakeLock.release(); }catch(e){} nicoWakeLock = null; }
    nicoWakeBusy = false;
}

var nicoGenKeep = 0, nicoGenKeepTimer = 0;
function nicoGenKeepAlive(on){
    if(on){
        nicoGenKeep++;
        if(nicoGenKeepTimer){ clearTimeout(nicoGenKeepTimer); nicoGenKeepTimer = 0; }
        if(nicoKeepAliveOn){
            nicoWakeAcquire();
            nicoApplyKeepAlive();
            nicoMediaHold(true);
        }
    }else{
        nicoGenKeep = Math.max(0, nicoGenKeep - 1);
        if(!nicoGenKeep){
            if(nicoGenKeepTimer) clearTimeout(nicoGenKeepTimer);
            nicoGenKeepTimer = setTimeout(function(){
                nicoGenKeepTimer = 0;
                nicoWakeRelease();
                nicoApplyKeepAlive();
                if(!nicoKeepAliveOn) nicoMediaHold(false);
            }, 2000);
        }
    }
}

var nicoKaRetry = 0, nicoKaTimer = null;
function nicoKaRebuild(){
    nicoKaStuck = 0; nicoKaLastT = -1;
    try{
        if(nicoKA){
            nicoKA.pause();
            nicoKA.removeAttribute('src');
            try{ nicoKA.load(); }catch(e){}
            if(nicoKA.parentNode) nicoKA.parentNode.removeChild(nicoKA);
        }
    }catch(e){}
    nicoKA = null;
    try{ window.__nico_ka_audio = null; }catch(e){}
    var a2 = nicoEnsureKA();
    if(a2){
        try{ var p2 = a2.play(); if(p2 && p2.catch) p2.catch(function(){}); }catch(e){}
    }
    nicoMediaHold(true);
}
function nicoApplyKeepAlive(){
    var hidden = (document.visibilityState === 'hidden');

    var want = nicoKeepAliveOn && hidden;
    nicoKaSetGain(want);

    var a = nicoEnsureKA();
    if(!a) return;
    if(want){
        if(a.paused){
            try{
                var pr = a.play();
                if(pr && pr.catch) pr.catch(function(){});
            }catch(e){}
        }
        nicoMediaHold(true);
    }else{
        try{ if(!a.paused) a.pause(); }catch(e){}
        if(!nicoGenKeep) nicoMediaHold(false);
    }

    if(nicoKaTimer){ clearTimeout(nicoKaTimer); nicoKaTimer = null; }
    if(nicoKeepAliveOn && hidden){
        nicoKaRetry = 0;
        nicoKaTimer = setTimeout(nicoKaGuard, 1000);
    }
}
function nicoKaGuard(){
    nicoKaTimer = null;
    if(!nicoKeepAliveOn) return;
    if(document.visibilityState !== 'hidden'){ nicoApplyKeepAlive(); return; }
    nicoKaSetGain(true);
    var a = nicoKA;
    var ctx = nicoKaCtx;
    if(!a){ nicoKaRebuild(); }
    else if(a.paused){
        try{ var pr = a.play(); if(pr && pr.catch) pr.catch(function(){}); }catch(e){}
    }else{
        var t = a.currentTime || 0;
        if(nicoKaLastT >= 0 && Math.abs(t - nicoKaLastT) < 0.004) nicoKaStuck++;
        else nicoKaStuck = 0;
        nicoKaLastT = t;
        if(nicoKaStuck >= 2){ nicoKaRebuild(); }
    }
    if(!(ctx && ctx.state === 'running')){
        try{ if(ctx && ctx.state === 'suspended'){ var r2 = ctx.resume(); if(r2 && r2.catch) r2.catch(function(){}); } }catch(e){}
    }
    nicoMediaHold(true);
    nicoKaRetry++;
    if(nicoKaRetry < 6) nicoKaTimer = setTimeout(nicoKaGuard, 1000);
    else if(nicoKaRetry < 900) nicoKaTimer = setTimeout(nicoKaGuard, 20000);
}
try{
    document.addEventListener('freeze', function(){ try{ nicoKaStuck = 0; }catch(e){} });
    document.addEventListener('resume', function(){
        if(nicoKeepAliveOn && document.visibilityState === 'hidden'){ try{ nicoKaRebuild(); }catch(e){} }
    });
    document.addEventListener('pageshow', function(){
        if(nicoKeepAliveOn && document.visibilityState === 'hidden'){ try{ nicoApplyKeepAlive(); }catch(e){} }
    });
}catch(e){}

var nicoBgWantResume = false;
function nicoApplyHangPause(){
    if(document.visibilityState === 'hidden'){
        if(nicoHangPauseOn && !au.paused){
            nicoBgWantResume = true;
            try{ au.pause(); }catch(e){}
            try{ if(typeof uIcon === 'function') uIcon(false); }catch(e){}
        }
    }else if(nicoBgWantResume){
        nicoBgWantResume = false;
        try{ if(typeof pPlay === 'function') pPlay(); }catch(e){}
    }
}

var nicoGenHideAt = 0, nicoGenHideLen = -1;
function nicoLastMsgLen(){
    try{
        var els = document.querySelectorAll('#chat .mes .mes_text');
        if(!els.length) return 0;
        return (els[els.length - 1].innerText || '').length;
    }catch(e){ return 0; }
}
function nicoGenRecoverCheck(){
    if(!nicoGenHideAt) return;
    var away = Date.now() - nicoGenHideAt, before = nicoGenHideLen;
    nicoGenHideAt = 0; nicoGenHideLen = -1;
    if(away < 15000) return;
    setTimeout(function(){
        if(!nicoGenBusy) return;
        try{ if(document.querySelector('#mes_stop, .mes_stop')) return; }catch(e){}
        if(nicoLastMsgLen() !== before) return;
        var btn = document.querySelector('.mes_continue') || document.getElementById('option_continue');
        if(btn){
            try{
                btn.click();
                nicoShowToast('切后台时输出被打断，已自动点「继续」续写');
                return;
            }catch(e){}
        }
        nicoShowToast('切到后台时输出可能被打断', '继续', function(){
            var b2 = document.querySelector('.mes_continue') || document.getElementById('option_continue');
            if(b2){ try{ b2.click(); nicoShowToast('已尝试继续生成'); }catch(e){} }
            else nicoShowToast('请手动点酒馆里的「继续」');
        }, 7000);
    }, 2200);
}
function nicoOnVisibility(){
    nicoApplyHangPause();
    nicoApplyKeepAlive();
    if(document.visibilityState === 'hidden'){
        if(nicoGenBusy){ nicoGenHideAt = Date.now(); nicoGenHideLen = nicoLastMsgLen(); }
    }else{
        if(nicoGenKeep > 0) nicoWakeAcquire();
        if(nicoGenKeep > 0) nicoMediaHold(true);
        nicoGenRecoverCheck();
    }
}
try{
    if(document._nicoVisHandler) document.removeEventListener('visibilitychange', document._nicoVisHandler);
    document._nicoVisHandler = nicoOnVisibility;
}catch(e){}
document.addEventListener('visibilitychange', nicoOnVisibility);

document.addEventListener('pointerdown', function nicoKaWarm(){
    document.removeEventListener('pointerdown', nicoKaWarm, true);
    var ctx = nicoEnsureKaCtx();
    if(ctx){
        try{ if(ctx.state === 'suspended'){ var r = ctx.resume(); if(r && r.catch) r.catch(function(){}); } }catch(e){}
    }
    var a = nicoEnsureKA(); if(!a) return;
    try{
        var pr = a.play();
        if(pr && pr.then) pr.then(function(){
            if(document.visibilityState !== 'hidden' && !nicoGenKeep && !nicoKeepAliveOn){ try{ a.pause(); }catch(e){} }
        }).catch(function(){});
    }catch(e){}
}, true);

var playMode = 'loop';
var MODE_SVG = {
    loop: '<path d="M17 2l4 4-4 4V7H7a1 1 0 0 0 0 2h10v3l4-4-4-4V2zm-4 13v3H3v-3l-4 4 4 4v-3h10z"/>',
    order: '<path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>',
    random: '<path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>'
};
var modeBtn = document.getElementById('nico-mu-mode');
function setPlayMode(m){
    playMode = m;
    modeBtn.innerHTML = MODE_SVG[m];
}
modeBtn.onclick = function(){
    if(playMode === 'loop') setPlayMode('order');
    else if(playMode === 'order') setPlayMode('random');
    else setPlayMode('loop');
    nicoShowToast(playMode === 'loop' ? '单曲循环' : playMode === 'order' ? '顺序播放' : '随机播放');
};

var cIdx = 0;
var lDom = document.getElementById('nico-mu-lst');
var lDomHd = document.getElementById('nico-mu-lsthd');
var titD = document.getElementById('nico-mu-tit');
var iPlay = panel.querySelector('.nico-ic-play');
var iPause = panel.querySelector('.nico-ic-pause');
var nicoStageEl = panel.querySelector('.nico-mono-stage');
var nicoStageImg = panel.querySelector('.nico-stage-cover');
var nicoStageArtist = document.getElementById('nico-stage-artist');
function nicoHiPic(u){
    var h = String(u || '');
    if(!h) return '';
    try{
        if(h.indexOf('joox.com') >= 0){ return h.replace(/\/\d{2,4}(?=$|\?)/, '/300'); }
        if(h.indexOf('126.net') >= 0 || h.indexOf('163.com') >= 0){
            if(/[?&]param=/.test(h)) return h.replace(/param=[^&]*/, 'param=800y800');
            return h + (h.indexOf('?') < 0 ? '?' : '&') + 'param=800y800';
        }
    }catch(e){}
    return h;
}
function nicoStagePicFetch(tr){
    if(!tr || !tr.sid || tr._picTried) return;
    tr._picTried = 1;
    try{
        var base = (typeof NICO_NCM_API === 'string' && NICO_NCM_API) ? NICO_NCM_API : '';
        if(!base) return;
        fetch(base + 'song/detail?ids=' + encodeURIComponent(String(tr.sid)))
            .then(function(r){ return r && r.ok ? r.json() : null; })
            .then(function(j){
                var s0 = j && j.songs && j.songs[0];
                var p = s0 && s0.al && s0.al.picUrl;
                if(!p) return;
                tr.pic = String(p).replace(/^http:\/\//, 'https://');
                try{ nicoSavePlaylist(); }catch(e){}
                try{ nicoStageSync(); }catch(e){}
                try{ if(typeof nicoSongMeta === 'function') nicoSongMeta(tr); }catch(e){}
            }).catch(function(){});
    }catch(e){}
}
function nicoStageSync(){
    try{
        var tr = (typeof playlist !== 'undefined' && playlist && typeof cIdx === 'number') ? playlist[cIdx] : null;
        var pic = (tr && tr.pic) ? nicoHiPic(tr.pic) : '';
        if(nicoStageEl){
            if(pic){
                if(nicoStageImg && nicoStageImg.getAttribute('data-src') !== pic){
                    nicoStageImg.setAttribute('data-src', pic);
                    var _himg = new Image();
                    try{ _himg.decoding = 'async'; }catch(e){}
                    _himg.onload = function(){
                        try{ if(nicoStageImg && nicoStageImg.getAttribute('data-src') === pic) nicoStageImg.src = pic; }catch(e){}
                    };
                    _himg.src = pic;
                }
                nicoStageEl.classList.add('has-cover');
            }else{
                nicoStageEl.classList.remove('has-cover');
                if(nicoStageImg){ nicoStageImg.removeAttribute('src'); nicoStageImg.removeAttribute('data-src'); }
                try{ nicoStagePicFetch(tr); }catch(e){}
            }
        }
        if(nicoStageArtist){ nicoStageArtist.textContent = (tr && tr.artist) ? String(tr.artist) : ''; }
        var dotEl = document.getElementById('nico-live-dot');
        if(dotEl){ if(au && !au.paused) dotEl.classList.add('on'); else dotEl.classList.remove('on'); }
    }catch(e){}
}
if(titD){ try{ new MutationObserver(function(){ nicoStageSync(); }).observe(titD, {childList:true, characterData:true, subtree:true}); }catch(e){} }
setTimeout(nicoStageSync, 900);

var savedPl = null;
try{ var _raw = localStorage.getItem('nico-playlist'); if(_raw) savedPl = JSON.parse(_raw); }catch(e){ savedPl = null; }
try{
    if(!Array.isArray(savedPl) || !savedPl.length){
        var _plBak = localStorage.getItem('nico-playlist-bak');
        if(_plBak){ var _pbo = JSON.parse(_plBak); if(Array.isArray(_pbo) && _pbo.length){ savedPl = _pbo; try{ localStorage.setItem('nico-playlist', _plBak); }catch(e){} } }
    }
}catch(e){}
var nicoFavs = [];
try{ var _favRaw = localStorage.getItem('nico-favs'); if(_favRaw){ var _fo = JSON.parse(_favRaw); if(_fo && _fo.length) nicoFavs = _fo; } }catch(e){ nicoFavs = []; }
/* 主键被某次同步 / 换方案覆盖空了：从影子备份捞回来，收藏不会凭空少一截 */
try{
    if(!Array.isArray(nicoFavs) || !nicoFavs.length){
        var _favBak = localStorage.getItem('nico-favs-bak');
        if(_favBak){ var _fbo = JSON.parse(_favBak); if(Array.isArray(_fbo) && _fbo.length){ nicoFavs = _fbo; try{ localStorage.setItem('nico-favs', _favBak); }catch(e){} } }
    }
}catch(e){}
var nicoFavView = false, nicoFavBackup = null;
function nicoFavSave(){
    try{
        if(!nicoFavs || !nicoFavs.length){
            /* 用户自己把收藏全部取消了：影子备份一起清，别下次又把取消过的歌捞回来 */
            try{ localStorage.removeItem('nico-favs-bak'); }catch(e){}
        }else{
            var _old = localStorage.getItem('nico-favs');
            if(_old && _old !== '[]'){ try{ localStorage.setItem('nico-favs-bak', _old); }catch(e){} }
        }
        var _fvNext = nicoKeepFuller(nicoFavs, 'nico-favs', function(x){ return String(x.sid||x.id||'') + '|' + String(x.name||''); });
        localStorage.setItem('nico-favs', JSON.stringify(_fvNext));
    }catch(e){}
    try{ nicoCloudTouch(); }catch(e){}
}
function nicoFavKey(s){
    if(!s) return '';
    if(s.sid) return 's:' + String(s.sid);
    if(s.id) return 'i:' + String(s.id);
    return 'n:' + String(s.name || '') + '|' + String(s.artist || '');
}
function nicoFavHas(s){
    if(!nicoFavs || !nicoFavs.length) return -1;
    var k = nicoFavKey(s);
    if(!k) return -1;
    for(var i = 0; i < nicoFavs.length; i++){ if(nicoFavKey(nicoFavs[i]) === k) return i; }
    return -1;
}
function nicoFavToggle(s){
    if(!s) return;
    try{ window.__nicoUserEdit = Date.now(); }catch(e){}
    if(!nicoFavs) nicoFavs = [];
    var i = nicoFavHas(s);
    if(i >= 0){
        nicoFavs.splice(i, 1);
        nicoFavSave();
        try{ nicoShowToast('已取消收藏'); }catch(e){}
    }else{
        nicoFavs.unshift({ id: s.id || '', sid: s.sid || '', name: s.name || '', artist: s.artist || '', album: s.album || '', url: s.url || '', src: s.src || '', dur: s.dur || 0, pic: s.pic || '', vip: s.vip ? 1 : 0, cov: s.cov || 0 });
        nicoFavSave();
        try{ nicoShowToast('已收藏（共 ' + nicoFavs.length + ' 首）'); }catch(e){}
    }
}
/* v1.85.0 切歌跟随当前界面：歌单页走歌单，搜索/收藏页走当前结果列表 */
var nicoCtx = 'pl';
var nicoCtxSid = '';
/* 从搜索结果里的「歌单」点进去播的曲子，切歌/顺序/随机都该走这份歌单快照，
   而不是单曲搜索列表（那份列表一换关键词就变了，切歌会跳到不相干的歌）。 */
var nicoCtxList = null;
function nicoCtxResList(){
    try{
        var src = null;
        if(nicoCtx === 'pls') src = nicoCtxList;
        else if(nicoCtx === 'res') src = nicoNeSongs;
        if(!Array.isArray(src) || !src.length) return null;
        var out = [], i;
        for(i = 0; i < src.length; i++){
            if(src[i] && src[i].id) out.push(src[i]);
        }
        return out.length ? out : null;
    }catch(e){}
    return null;
}
function nicoStep(dir){
    var list = nicoCtxResList();
    if(list){
        if(list.length <= 1){ try{ au.currentTime = 0; }catch(e){} return; }
        var at = -1, i, csid = String(nicoCtxSid || '');
        for(i = 0; i < list.length; i++){
            if(csid && String(list[i].id) === csid){ at = i; break; }
        }
        if(at < 0) at = (dir > 0 ? -1 : 0);
        var n = (at + dir + list.length) % list.length;
        var song = list[n];
        if(!song) return;
        if(typeof nicoNePlayItem === 'function'){ nicoNePlayItem(song, null, false, list); }
        return;
    }
    if(!playlist.length){ try{ nicoShowToast('歌单是空的，先搜一首加进来'); }catch(e){} return; }
    if(playlist.length <= 1){ try{ au.currentTime = 0; }catch(e){} return; }
    cIdx = (cIdx + dir + playlist.length) % playlist.length;
    loadP();
    pPlay();
}
var playlist = [];
if(savedPl && savedPl.length){
    for(var _si=0; _si<savedPl.length; _si++){ playlist.push({name: savedPl[_si].name || '', artist: savedPl[_si].artist || '', url: savedPl[_si].url || '', sid: savedPl[_si].sid || '', src: savedPl[_si].src || '', dur: savedPl[_si].dur || 0, pic: savedPl[_si].pic || ''}); }
    /* v1.54.0：老存档里如果全是插件自带的占位曲，一次性清掉 */
    if(playlist.length){
        var _allPh = playlist.every(function(x){
            var t = String(x.name || '') + ' ' + String(x.url || '');
            return !x.sid && /Placeholder|pagehost\.icu|tofaka\.com|fukit\.cn/i.test(t);
        });
        if(_allPh){
            playlist = [];
            try{ localStorage.removeItem('nico-playlist'); }catch(e){}
            try{ localStorage.removeItem('nico-playlist-bak'); }catch(e){}
        }
    }
} else {
    for(var _pi=0; _pi<pl.length; _pi++){ playlist.push({name: pl[_pi].name, artist: '', url: pl[_pi].url}); }
}
/* 刚启动的 20 秒是热更新 / 重建实例的竞态窗口：这时内存里的 playlist 可能还没恢复完整，
   一旦有回调顺手写盘，就把盘上完好的歌单覆盖成残缺的一份，表现为「更新后少了几首歌」。
   这段时间里只允许「盘上更全」—— 内存缺的歌按盘上补回来，绝不反向删。 */
var nicoBootAt = Date.now();
function nicoKeepFuller(nextArr, lsKey, keyOf){
    try{
        if(Date.now() - nicoBootAt > 20000) return nextArr;
        if(!Array.isArray(nextArr)) return nextArr;
        /* 用户刚手动删过歌 / 取消过收藏：5 秒内不补，尊重他的操作 */
        if(Date.now() - (window.__nicoUserEdit || 0) < 5000) return nextArr;
        var raw2 = localStorage.getItem(lsKey);
        if(!raw2 || raw2 === '[]') return nextArr;
        var old = JSON.parse(raw2);
        if(!Array.isArray(old) || old.length <= nextArr.length) return nextArr;
        var have = {}, i, o, k, out;
        for(i = 0; i < nextArr.length; i++){ have[keyOf(nextArr[i])] = 1; }
        out = nextArr.slice();
        for(i = 0; i < old.length; i++){
            o = old[i]; if(!o) continue;
            k = keyOf(o);
            if(have[k]) continue;
            have[k] = 1; out.push(o);
        }
        try{ console.warn('[Nico-Draw-Panel] 启动保护：' + lsKey + ' 内存里少了 ' + (old.length - nextArr.length) + ' 首，已按盘上补回'); }catch(e){}
        return out;
    }catch(e){ return nextArr; }
}
function nicoSavePlaylist(){
    /* 心动模式：推荐队列本身不落盘，但用户从搜索 / 歌单点进来的新歌必须并回原歌单，
       否则退出心动时 playlist 被还原，刚加进去的歌凭空消失 */
    try{
        if(nicoHeart && nicoHeart.on){
            var _sv = nicoHeart.saved;
            if(Array.isArray(_sv)){
                var _add = [], _i, _j, _k;
                for(_i = 0; _i < playlist.length; _i++){
                    var _p = playlist[_i];
                    if(!_p || _p._heart) continue;
                    _k = nicoSongKey(_p);
                    var _has = false;
                    for(_j = 0; _j < _sv.length; _j++){ if(nicoSongKey(_sv[_j]) === _k){ _has = true; break; } }
                    if(!_has) _add.push(_p);
                }
                for(_i = _add.length - 1; _i >= 0; _i--){ try{ nicoHeartAdoptSong(_add[_i]); }catch(eA){} }
            }
            return;
        }
    }catch(e){}
    try{
        if(!playlist || !playlist.length){
            try{ localStorage.removeItem('nico-playlist-bak'); }catch(e){}
        }else{
            var _oldP = localStorage.getItem('nico-playlist');
            if(_oldP && _oldP !== '[]'){ try{ localStorage.setItem('nico-playlist-bak', _oldP); }catch(e){} }
        }
        var _plNext = playlist.map(function(s){ return {name:s.name, artist:s.artist||'', url:s.url, sid:s.sid||'', src:s.src||'', dur:s.dur||0, pic:s.pic||''}; });
        _plNext = nicoKeepFuller(_plNext, 'nico-playlist', function(x){ return String(x.sid||'') + '|' + String(x.url||'') + '|' + String(x.name||''); });
        localStorage.setItem('nico-playlist', JSON.stringify(_plNext));
    }catch(e){}
    try{ nicoCloudTouch(); }catch(e){}
}
function removeTrack(idx){
    if(idx < 0 || idx >= playlist.length) return;
    try{ window.__nicoUserEdit = Date.now(); }catch(e){}
    var wasPlaying = !au.paused;
    var wasCur = (idx === cIdx);
    playlist.splice(idx, 1);
    nicoSavePlaylist();
    if(playlist.length === 0){
        cIdx = 0;
        try{ au.pause(); au.removeAttribute('src'); au.load(); }catch(e){}
        uIcon(false);
        titD.textContent = '歌单为空';
        buildList();
        nicoShowToast('已移除');
        return;
    }
    if(idx < cIdx){ cIdx--; }
    else if(wasCur && cIdx >= playlist.length){ cIdx = playlist.length - 1; }
    buildList();
    loadP();
    if(wasCur && wasPlaying){ try{ pPlay(); }catch(e){} }
    nicoShowToast('已移除');
}
function nicoCvSrc(u){
    u = String(u || '').replace(/^http:\/\//, 'https://');
    if(!u) return '';
    if(u.indexOf('?') < 0) u += '?param=96y96';
    return u;
}
/* ===== 心动模式（照网易云：拿当前这首歌当种子，推荐相似的歌连成一条队列） ===== */
var nicoHeart = { on: false, loading: false, reqId: 0, seed: '', seedName: '', saved: null, savedIdx: 0 };
var nicoHeartCap = 30;
function nicoHeartBtnHtml(){
    var ico = '<svg viewBox="0 0 24 24"><path d="M20.4 5.7a5 5 0 0 0-7.1 0L12 7l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.2a5 5 0 0 0 0-7.1Z"></path></svg>';
    var on = !!(nicoHeart && nicoHeart.on), ld = !!(nicoHeart && nicoHeart.loading);
    return '<button type="button" class="nico-m-lst-heart' + (on ? ' on' : '') + (ld ? ' busy' : '') + '" data-heart="1" title="' + (on ? '退出心动模式' : '心动模式：按当前这首歌推荐') + '">' + ico + '<span>' + (ld ? '挑歌中' : (on ? '心动中' : '心动')) + '</span></button>';
}
function nicoHeartAdoptSong(s){
    /* 心动模式里听到的歌想留住：并进「退出后会还原的那份原歌单」，并立刻写盘 */
    try{
        if(!s) return false;
        var sv = (nicoHeart && nicoHeart.saved);
        if(!Array.isArray(sv)) return false;
        var k = nicoSongKey(s), i;
        for(i = 0; i < sv.length; i++){ if(nicoSongKey(sv[i]) === k) return false; }
        sv.unshift({ name: s.name || '', artist: s.artist || '', url: s.url || '', sid: s.sid || '', src: s.src || '', dur: s.dur || 0, pic: s.pic || '' });
        try{
            var _old = localStorage.getItem('nico-playlist');
            if(_old && _old !== '[]'){ try{ localStorage.setItem('nico-playlist-bak', _old); }catch(e0){} }
            localStorage.setItem('nico-playlist', JSON.stringify(sv.map(function(x){ return {name:x.name||'', artist:x.artist||'', url:x.url||'', sid:x.sid||'', src:x.src||'', dur:x.dur||0, pic:x.pic||''}; })));
        }catch(e1){}
        try{ nicoCloudTouch(); }catch(e2){}
        return true;
    }catch(e){ return false; }
}
function nicoHeartClone(s){
    var o = {}, k;
    if(!s) return o;
    for(k in s){ if(Object.prototype.hasOwnProperty.call(s, k)) o[k] = s[k]; }
    return o;
}
function nicoHeartTracks(list){
    var out = [], i, s;
    for(i = 0; i < (list || []).length; i++){
        s = list[i];
        if(!s || !s.name) continue;
        out.push({ name: s.name, artist: s.artist || '', url: '', sid: String(s.id || ''), src: 'netease', dur: s.dur || 0, pic: s.pic || '', vip: s.vip ? 1 : 0, cov: s.cov || 0, _heart: 1 });
    }
    return out;
}
function nicoHeartShuffle(a){
    var i, j, t;
    for(i = (a || []).length - 1; i > 0; i--){
        j = Math.floor(Math.random() * (i + 1));
        t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
}
/* 种子歌转成网易云 id：本身就是网易云的就直接用，别的平台先用歌名+歌手反查一次 */
function nicoHeartNt(song){
    var sid = String((song && (song.sid || song.id)) || '');
    if(song && (!song.src || song.src === 'netease') && /^\d{3,}$/.test(sid)) return Promise.resolve(sid);
    var kw = (((song && song.name) || '') + ' ' + ((song && song.artist) || '')).trim();
    if(!kw) return Promise.resolve('');
    var want = nicoHeartClone(song);
    return nicoNeSearch(kw, 'song', 0, 10).then(function(list){
        if(!list || !list.length) return '';
        var i, it, n1 = nicoNormTitle(want.name);
        for(i = 0; i < list.length; i++){
            it = nicoNeSongOf(list[i]);
            if(n1 && nicoNormTitle(it.name) === n1) return String(it.id || '');
        }
        return String(nicoNeSongOf(list[0]).id || '');
    }).catch(function(){ return ''; });
}
function nicoHeartSimi(id){
    if(!id) return Promise.resolve([]);
    return nicoNeJson('simi/song?id=' + encodeURIComponent(String(id)) + '&limit=40', 7000).then(function(j){
        var arr = (j && j.songs) || [];
        return arr.map(nicoNeSongOf).filter(function(s){ return s && s.name; });
    }).catch(function(){ return []; });
}
function nicoHeartArtistHit(a, want){
    if(!want) return false;
    var t = nicoNormTitle(a), w = nicoNormTitle(want);
    return !!(t && w && t.indexOf(w) >= 0);
}
function nicoHeartArtist(artist){
    var want = String(artist || '').split('/')[0].trim();
    if(!want) return Promise.resolve([]);
    return nicoNeSearch(want, 'song', 0, 30).then(function(list){
        var out = [], i, s;
        for(i = 0; i < (list || []).length; i++){
            s = nicoNeSongOf(list[i]);
            if(!s || !s.name) continue;
            if(!nicoHeartArtistHit(s.artist, want)) continue;
            out.push(s);
        }
        return out;
    }).catch(function(){ return []; });
}
/* 相似歌单：心动模式里「听着像」那一档，官方 simi/song 只给几条时靠它撑量 */
function nicoHeartSimiPl(id){
    if(!id) return Promise.resolve([]);
    return nicoNeJson('simi/playlist?id=' + encodeURIComponent(String(id)), 6000).then(function(j){
        var pls = (j && j.playlists) || [];
        if(!pls.length) return [];
        return nicoNeJson('playlist/track/all?id=' + encodeURIComponent(String(pls[0].id)) + '&limit=40', 9000).then(function(k){
            var songs = (k && k.songs) || [];
            return songs.map(nicoNeSongOf).filter(function(s){ return s && s.name; });
        }).catch(function(){ return []; });
    }).catch(function(){ return []; });
}
function nicoHeartClean(list, cur){
    var out = [], seen = {}, i, s, k;
    var cid = String((cur && (cur.sid || cur.id)) || '');
    var cn = nicoNormTitle(cur && cur.name), ca = nicoNormTitle(cur && cur.artist);
    for(i = 0; i < (list || []).length; i++){
        s = list[i];
        if(!s || !s.name) continue;
        if(cid && String(s.id) === cid) continue;
        /* 同名就算重复：翻唱版和原唱同名，不能让心动队列里出现「当前这首歌」的翻版 */
        if(cn && nicoNormTitle(s.name) === cn) continue;
        k = nicoNormTitle(s.name) + '|' + nicoNormTitle(s.artist);
        if(!k || k === '|') k = 'id|' + String(s.id || s.name);
        if(seen[k]) continue;
        seen[k] = 1;
        out.push(s);
    }
    return out;
}
function nicoHeartOrigOnly(list){
    var o = [], i, s;
    for(i = 0; i < (list || []).length; i++){
        s = list[i];
        if(!s) continue;
        if(nicoNeIsCover(s.name, s.artist, s.album, s.cov)) continue;
        o.push(s);
    }
    return o;
}
function nicoHeartOn(){
    var cur = playlist[cIdx];
    if(!cur){ try{ nicoShowToast('先放一首歌再开心动模式'); }catch(e){} return; }
    if(nicoHeart.loading) return;
    var req = ++nicoHeart.reqId;
    nicoHeart.loading = true;
    nicoHeart.seedName = cur.name || '';
    try{ nicoLstHdPaint(); }catch(e){}
    nicoHeartNt(cur).then(function(id){
        if(req !== nicoHeart.reqId) return null;
        nicoHeart.seed = id;
        /* 三路并发：官方相似、同歌手、相似歌单，谁先回来都不空等 */
        return Promise.all([
            nicoHeartSimi(id),
            nicoHeartArtist(cur.artist),
            nicoHeartSimiPl(id)
        ]).then(function(res){
            var simi = res[0] || [], ar = res[1] || [], pl = res[2] || [];
            /* 同歌手只取一部分，其余留给相似歌单，别整条队列都唱同一个人 */
            ar = nicoHeartShuffle(ar.slice()).slice(0, 12);
            pl = nicoHeartShuffle(pl.slice()).slice(0, 14);
            var picked = nicoHeartClean(simi, cur);
            var more = nicoHeartClean(ar.concat(pl), cur);
            var all = nicoHeartClean(picked.concat(more), cur);
            /* 翻唱、伴奏先按住；剩得太少才放开 */
            var orig = nicoHeartOrigOnly(all);
            if(orig.length >= 10) all = orig;
            if(all.length > nicoHeartCap) all = all.slice(0, nicoHeartCap);
            /* 最相似的前三首保留顺位，其余打散，每次开出来都不一样 */
            if(all.length > 4){
                all = all.slice(0, 3).concat(nicoHeartShuffle(all.slice(3)));
            }
            return all;
        });
    }).then(function(list){
        if(req !== nicoHeart.reqId) return;
        nicoHeart.loading = false;
        if(!list || list.length < 3){
            nicoHeart.on = false;
            try{ nicoShowToast('没取到足够的推荐，换首歌再试'); }catch(e){}
            try{ nicoLstHdPaint(); }catch(e){}
            return;
        }
        nicoHeart.saved = playlist.slice();
        nicoHeart.savedIdx = cIdx;
        playlist = [nicoHeartClone(cur)].concat(nicoHeartTracks(list));
        cIdx = 0;
        nicoHeart.on = true;
        try{ buildList(); }catch(e){}
        try{ loadP(); }catch(e){}
        try{ nicoShowToast('心动模式已开启 · 按《' + (cur.name || '') + '》挑了 ' + list.length + ' 首'); }catch(e){}
    }).catch(function(){
        if(req !== nicoHeart.reqId) return;
        nicoHeart.loading = false;
        nicoHeart.on = false;
        try{ nicoShowToast('心动模式开启失败，稍后再试'); }catch(e){}
        try{ nicoLstHdPaint(); }catch(e){}
    });
}
function nicoHeartOff(){
    if(!nicoHeart.on && !nicoHeart.loading) return;
    var cur = playlist[cIdx];
    var saved = nicoHeart.saved || [];
    nicoHeart.on = false;
    nicoHeart.loading = false;
    nicoHeart.reqId++;
    nicoHeart.saved = null;
    if(!saved.length){ try{ nicoLstHdPaint(); }catch(e){} return; }
    playlist = saved;
    var idx = -1, i;
    if(cur){
        for(i = 0; i < playlist.length; i++){ if(nicoSongKey(playlist[i]) === nicoSongKey(cur)){ idx = i; break; } }
    }
    if(idx < 0) idx = Math.min(nicoHeart.savedIdx, playlist.length - 1);
    cIdx = idx < 0 ? 0 : idx;
    try{ buildList(); }catch(e){}
    try{ loadP(); }catch(e){}
    try{ nicoShowToast('已退出心动模式'); }catch(e){}
}
function nicoHeartTap(){
    if(nicoHeart.loading){ try{ nicoShowToast('正在为你挑歌…'); }catch(e){} return; }
    if(nicoHeart.on) nicoHeartOff(); else nicoHeartOn();
}

var nicoLstPg = 'list';
function nicoLstHdHtml(){
    var ico = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"></path><circle cx="6.5" cy="18" r="2.2"></circle><circle cx="16.5" cy="16" r="2.2"></circle></svg>';
    var hrt = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 5.7a5 5 0 0 0-7.1 0L12 7l-1.3-1.3a5 5 0 1 0-7.1 7.1L12 21l8.4-8.2a5 5 0 0 0 0-7.1Z"></path></svg>';
    var fav = nicoLstPg === 'fav';
    var cnt = fav ? (nicoFavs || []).length : playlist.length;
    var dots = '<span class="nico-m-lst-dots"><i class="' + (fav ? '' : 'on') + '"></i><i class="' + (fav ? 'on' : '') + '"></i></span>';
    var hOn = !!(nicoHeart && nicoHeart.on);
    var ttl = fav ? '我的收藏' : (hOn ? '心动模式' : '我的歌单');
    var tip = fav ? ('收藏 ' + cnt + ' 首') : (hOn ? ('心动模式 · 根据《' + String((nicoHeart && nicoHeart.seedName) || '').replace(/"/g, '') + '》推荐 ' + cnt + ' 首') : ('歌单共 ' + cnt + ' 首'));
    return '<div class="nico-m-lst-hd"><span class="nico-m-lst-num" title="' + tip + '">' + (fav ? hrt : ico) + cnt + '</span><span class="nico-m-lst-ttl" title="' + tip + '">' + ttl + '</span>' + dots + (fav ? '' : nicoHeartBtnHtml()) + '</div>';
}

function nicoLstHdPaint(){
    if(!lDomHd) return;
    lDomHd.innerHTML = nicoLstHdHtml();
    var fb = lDomHd.querySelector('[data-favview]');
    if(fb) fb.addEventListener('click', function(e){ e.stopPropagation(); nicoPgToggleFav(); });
    var hb = lDomHd.querySelector('[data-heart]');
    if(hb) hb.addEventListener('click', function(e){ e.stopPropagation(); nicoHeartTap(); });
}

function nicoLstFavPaint(){
    if(!lDom) return;
    nicoLstPg = 'fav';
    try{ nicoLstHdPaint(); }catch(e){}
    var list = (nicoFavs || []);
    if(!list.length){
        lDom.innerHTML = '<div class="nico-ne-empty">还没有收藏，点歌曲右边的 ♡ 收起来</div>';
        return;
    }
    var frag = document.createDocumentFragment();
    for(var i = 0; i < list.length; i++){
        (function(song){
            var d = document.createElement('div');
            d.className = 'nico-s-it';
            var cv = nicoCvSrc(song.pic);
            if(cv){
                var img = document.createElement('img');
                img.className = 'nico-s-cv'; img.loading = 'lazy'; img.decoding = 'async'; img.alt = ''; img.src = cv;
                d.appendChild(img);
            }else{
                var ph = document.createElement('div');
                ph.className = 'nico-s-cv ph'; ph.textContent = '♪';
                d.appendChild(ph);
            }
            var tx = document.createElement('div');
            tx.className = 'nico-s-tx';
            var t1 = document.createElement('div');
            t1.className = 'nico-s-t1'; t1.textContent = song.name || '';
            var t2 = document.createElement('div');
            t2.className = 'nico-s-t2'; t2.textContent = song.artist || '未知歌手';
            tx.appendChild(t1); tx.appendChild(t2); d.appendChild(tx);
            var add = document.createElement('button');
            add.type = 'button'; add.className = 'nico-s-pl'; add.textContent = '＋'; add.title = '把这首歌加入歌单';
            add.addEventListener('click', function(e){
                e.stopPropagation();
                nicoOpenPicker({name: song.name, artist: song.artist || '', url: song.url, sid: song.sid || '', src: song.src || ''});
            });
            var rsf = document.createElement('button');
            rsf.type = 'button'; rsf.className = 'nico-s-rf'; rsf.textContent = '↻'; rsf.title = '重新搜索这首歌的音源（失效时一键更新）';
            (function(sg){
                rsf.addEventListener('click', function(e){
                    e.stopPropagation();
                    if(sg._reResolving) return;
                    sg._reResolving = true;
                    try{ nicoShowToast('正在重新搜索音源…'); }catch(e1){}
                    nicoReResolve(sg).then(function(f){
                        sg._reResolving = false;
                        if(!f || !f.url){ nicoShowToast('没找到可用音源'); return; }
                        sg.url = f.url;
                        sg._blob = '';
                        if(f.src) sg.src = f.src;
                        if(f.pic) sg.pic = f.pic;
                        try{ if(sg.sid) nicoAuDrop(sg.sid); }catch(eD){}
                        /* 播放列表里若也有这首歌，一起换掉，否则回去点播放还是老音源 */
                        try{
                            var pSync = false;
                            for(var pj = 0; pj < playlist.length; pj++){
                                var pS = playlist[pj];
                                if(!pS) continue;
                                if(String(pS.sid || '') !== String(sg.sid || '')) continue;
                                if(String(pS.name || '') !== String(sg.name || '')) continue;
                                pS.url = sg.url; pS._blob = '';
                                if(f.src) pS.src = f.src;
                                if(pj === cIdx) pSync = true;
                            }
                            if(pSync){ buildList(); if(!au.paused){ loadP(); try{ pPlay(); }catch(e4){} } }
                            nicoSavePlaylist();
                        }catch(e5){}
                        var q;
                        try{
                            for(q = 0; q < nicoFavs.length; q++){
                                var fs = nicoFavs[q];
                                if(!fs) continue;
                                if(String(fs.sid || '') === String(sg.sid || '') && String(fs.name || '') === String(sg.name || '')){
                                    fs.url = sg.url;
                                    if(f.src) fs.src = f.src;
                                    if(f.pic) fs.pic = f.pic;
                                }
                            }
                            nicoFavSave();
                        }catch(e2){}
                        try{
                            for(q = 0; q < playlist.length; q++){
                                var pq = playlist[q];
                                if(!pq) continue;
                                if(String(pq.sid || '') && String(pq.sid) === String(sg.sid || '')){
                                    pq.url = sg.url;
                                    if(f.pic) pq.pic = f.pic;
                                    if(f.src) pq.src = f.src;
                                    if(q === cIdx){ try{ loadP(); }catch(e3){} }
                                }
                            }
                            nicoSavePlaylist(); buildList();
                        }catch(e2){}
                        nicoLstFavPaint();
                        nicoShowToast('音源已更新');
                    }).catch(function(){ sg._reResolving = false; try{ nicoShowToast('重新搜索失败'); }catch(e3){} });
                });
            })(song);
            d.appendChild(rsf);
            d.appendChild(add);
            var fav = document.createElement('button');
            fav.type = 'button'; fav.className = 'nico-s-fav on'; fav.textContent = '♥'; fav.title = '取消收藏';
            fav.addEventListener('click', function(e){
                e.stopPropagation();
                nicoFavToggle(song);
                nicoLstFavPaint();
                try{ if(resDom && resDom.classList.contains('show')) nicoPgPaint(); }catch(e2){}
            });
            d.appendChild(fav);
            d.onclick = function(){ nicoNePlayItem(song, d); };
            frag.appendChild(d);
        })(list[i]);
    }
    lDom.innerHTML = '';
    lDom.appendChild(frag);
}
function nicoLstGo(pg){
    if(!pg || pg === nicoLstPg) return;
    if(pg === 'fav'){ nicoLstFavPaint(); }
    else{ nicoLstPg = 'list'; buildList(); }
    try{
        lDom.classList.remove('nico-pg-l', 'nico-pg-r');
        void lDom.offsetWidth;
        lDom.classList.add(pg === 'fav' ? 'nico-pg-l' : 'nico-pg-r');
        setTimeout(function(){ try{ lDom.classList.remove('nico-pg-l', 'nico-pg-r'); }catch(e){} }, 280);
    }catch(e){}
}
function nicoLstBindSwipe(){
    if(!lDom || lDom.__nicoLs) return;
    lDom.__nicoLs = 1;
    var sx = 0, sy = 0;
    lDom.addEventListener('touchstart', function(e){
        if(e.touches.length !== 1) return;
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, {passive: true});
    lDom.addEventListener('touchend', function(e){
        var t = e.changedTouches && e.changedTouches[0];
        if(!t) return;
        var dx = t.clientX - sx, dy = t.clientY - sy;
        if(Math.abs(dx) < 54) return;
        if(Math.abs(dx) < Math.abs(dy) * 1.5) return;
        nicoLstGo(dx < 0 ? 'fav' : 'list');
    }, {passive: true});
}
try{ nicoLstBindSwipe(); }catch(e){}
function nicoFavToggleView(){
    if(nicoFavView){ nicoFavExit(); return; }
    nicoFavBackup = nicoNeSongs.slice();
    nicoFavPaint();
}
function buildList(){
    if(nicoLstPg === 'fav'){ try{ nicoLstHdPaint(); }catch(e){} return; }
    var frag = document.createDocumentFragment();
    for(var i=0; i<playlist.length; i++){
        var s = playlist[i];
        var d = document.createElement('div');
        d.className = 'nico-s-it' + (i===cIdx ? ' on':'');
        var cv = nicoCvSrc(s.pic);
        if(cv){
            var img = document.createElement('img');
            img.className = 'nico-s-cv';
            img.loading = 'lazy';
            img.decoding = 'async';
            img.alt = '';
            img.src = cv;
            if(s.sid) img.setAttribute('data-sid', String(s.sid));
            d.appendChild(img);
        }else{
            var ph = document.createElement('div');
            ph.className = 'nico-s-cv ph';
            ph.textContent = '♪';
            if(s.sid) ph.setAttribute('data-ph', String(s.sid));
            d.appendChild(ph);
        }
        var tx = document.createElement('div');
        tx.className = 'nico-s-tx';
        var t1 = document.createElement('div');
        t1.className = 'nico-s-t1';
        t1.textContent = (i+1) + '. ' + (s.name || '');
        var t2 = document.createElement('div');
        t2.className = 'nico-s-t2';
        t2.textContent = s.artist || '未知歌手';
        tx.appendChild(t1);
        tx.appendChild(t2);
        d.appendChild(tx);
        var fav = document.createElement('button'); fav.type = 'button';
        var isFav = false;
        try{ isFav = nicoFavHas(s) >= 0; }catch(e){ isFav = false; }
        fav.className = 'nico-s-fav' + (isFav ? ' on' : '');
        fav.textContent = isFav ? '\u2665' : '\u2661';
        fav.title = isFav ? '取消收藏' : '收藏这首歌';
        (function(song, btn){
            btn.addEventListener('click', function(e){
                e.stopPropagation();
                nicoFavToggle(song);
                var has = nicoFavHas(song) >= 0;
                btn.textContent = has ? '\u2665' : '\u2661';
                btn.classList.toggle('on', has);
                btn.title = has ? '取消收藏' : '收藏这首歌';
            });
        })(s, fav);
        d.appendChild(fav);
        if(nicoHeart && nicoHeart.on){
            var addB = document.createElement('button'); addB.type = 'button';
            var inSv = false;
            try{
                var _svL = nicoHeart.saved || [];
                var _kL = nicoSongKey(s);
                for(var _q = 0; _q < _svL.length; _q++){ if(nicoSongKey(_svL[_q]) === _kL){ inSv = true; break; } }
            }catch(e0){}
            addB.className = 'nico-s-add' + (inSv ? ' done' : '');
            addB.textContent = inSv ? '\u2713' : '\uFF0B';
            addB.title = inSv ? '已在歌单里' : '加入我的歌单（退出心动后仍在）';
            (function(song, btn){
                btn.addEventListener('click', function(e){
                    e.stopPropagation();
                    var ok = false;
                    try{ ok = nicoHeartAdoptSong(song); }catch(e1){ ok = false; }
                    btn.textContent = '\u2713'; btn.className = 'nico-s-add done'; btn.title = '已在歌单里';
                    try{ nicoShowToast(ok ? '已加入我的歌单' : '这首歌已在你的歌单里'); }catch(e2){}
                });
            })(s, addB);
            d.appendChild(addB);
        }
        var rf = document.createElement('button'); rf.type = 'button';
        rf.className = 'nico-s-rf'; rf.textContent = '↻';
        rf.title = '重新搜索这首歌的原唱音源（失效时一键更新，不换翻唱/试听版）';
        (function(song){ rf.addEventListener('click', function(e){ e.stopPropagation(); var _i = playlist.indexOf(song); nicoRefreshTrack(_i >= 0 ? _i : cIdx, rf, song); }); })(s);
        d.appendChild(rf);
        var del = document.createElement('button'); del.type = 'button';
        del.className = 'nico-s-del'; del.textContent = '×'; del.title = '移除这首歌';
        (function(song){
            d.onclick = function(){
                var idx = playlist.indexOf(song);
                if(idx < 0){ try{ buildList(); }catch(e){} return; }
                nicoCtx = 'pl';
                nicoCtxList = null;
                nicoCtxSid = song.sid ? String(song.sid) : '';
                cIdx = idx;
                loadP(); pPlay();
            };
            del.addEventListener('click', function(e){
                e.stopPropagation();
                var i2 = playlist.indexOf(song);
                if(i2 >= 0) removeTrack(i2);
                else { try{ buildList(); }catch(err){} }
            });
        })(s);
        d.appendChild(del);
        frag.appendChild(d);
    }
    nicoLstHdPaint();
    lDom.innerHTML = '';
    lDom.appendChild(frag);
}
var nicoCvAsked = {};
function nicoCvBackfill(){
    var ids = [], i, s;
    for(i = 0; i < playlist.length && ids.length < 50; i++){
        s = playlist[i];
        if(!s || !s.sid || s.pic) continue;
        if(nicoCvAsked[s.sid]) continue;
        nicoCvAsked[s.sid] = 1;
        ids.push(String(s.sid));
    }
    if(!ids.length) return;
    nicoNeJson('song/detail?ids=' + ids.join(','), 9000).then(function(j){
        var songs = (j && j.songs) || [], map = {}, k;
        for(k = 0; k < songs.length; k++){
            var pu = (songs[k].al && songs[k].al.picUrl) || '';
            if(pu) map[String(songs[k].id)] = pu;
        }
        var changed = false;
        for(var n = 0; n < playlist.length; n++){
            var it = playlist[n];
            if(!it || !it.sid || it.pic) continue;
            var p2 = map[String(it.sid)];
            if(!p2) continue;
            it.pic = p2;
            changed = true;
            var oldPh = lDom.querySelector('[data-ph="' + String(it.sid) + '"]');
            if(oldPh){
                var im = document.createElement('img');
                im.className = 'nico-s-cv';
                im.loading = 'lazy';
                im.decoding = 'async';
                im.alt = '';
                im.src = nicoCvSrc(p2);
                im.setAttribute('data-sid', String(it.sid));
                oldPh.parentNode.replaceChild(im, oldPh);
            }
        }
        if(changed) nicoSavePlaylist();
    }).catch(function(){});
}

function nicoNormTitle(x){
    return String(x == null ? '' : x).toLowerCase()
        .replace(/[（(][^）)]*[）)]/g, '')
        .replace(/[\s\u3000·•\-—_.,，、!！?？'"“”‘’]/g, '');
}
function nicoHasCoverMark(x){
    var t = String(x == null ? '' : x).toLowerCase();
    return /翻唱|翻自|cover|伴奏|纯音乐|instrumental|karaoke|remix|remaster|live|现场|试听|片段|剪辑|加速|降调|铃声|盗版|ai翻/.test(t);
}
function nicoSameTitle(a, b){
    var na = nicoNormTitle(a), nb = nicoNormTitle(b);
    if(!na || !nb) return false;
    return na === nb || na.indexOf(nb) >= 0 || nb.indexOf(na) >= 0;
}
function nicoSameArtist(a, b){
    var na = nicoNormTitle(a), nb = nicoNormTitle(b);
    if(!na || !nb) return false;
    return na.indexOf(nb) >= 0 || nb.indexOf(na) >= 0;
}
function nicoHitArtist(h){ return (h && Array.isArray(h.artist)) ? h.artist.join(' / ') : ((h && h.artist) || ''); }

function nicoKnownDur(s){
    if(s && s.dur && isFinite(s.dur) && s.dur > 20) return s.dur;
    try{
        if(s && playlist[cIdx] === s && au && isFinite(au.duration) && au.duration > 20) return au.duration;
    }catch(e){}
    return 0;
}

async function nicoPickOriginal(hits, s, base, expArt){
    var cands = [], seen = {}, i, h, art;
    for(i = 0; i < hits.length && cands.length < 6; i++){
        h = hits[i];
        if(!h || !h.url || seen[h.url]) continue;
        seen[h.url] = 1;
        art = nicoHitArtist(h);
        if(!nicoSameTitle(h.name, s.name)) continue;
        var refArt = (expArt === undefined) ? (s.artist || '') : (expArt || '');
        if(refArt){ if(!nicoSameArtist(art, refArt)) continue; }
        if(nicoHasCoverMark(h.name) && !nicoHasCoverMark(s.name)) continue;
        if(nicoHasCoverMark(art) && !nicoHasCoverMark(s.artist || '')) continue;
        cands.push(h);
    }
    if(!cands.length) return null;
    cands.sort(function(a, b){
        var sa = (s.src && a.source === s.src) ? 0 : 1, sb = (s.src && b.source === s.src) ? 0 : 1;
        if(sa !== sb) return sa - sb;
        var ia = (s.sid && a.id && a.id === s.sid) ? 0 : 1, ib = (s.sid && b.id && b.id === s.sid) ? 0 : 1;
        if(ia !== ib) return ia - ib;
        return (a.pri || 0) - (b.pri || 0);
    });
    var probe = cands.slice(0, 3);
    var durs = await Promise.all(probe.map(function(c){
        return muCheckUrlDur(c.url, 5000).catch(function(){ return null; });
    }));
    var best = null, bestScore = -1, bestDur = 0, bestPass = -1, j, d, pass;

    for(pass = 0; pass < 2 && !best; pass++){
        for(j = 0; j < probe.length; j++){
            d = durs[j];
            if(d === null || d === undefined) continue;
            if(isFinite(d) && d < (pass === 0 ? 20 : 20)) continue;
            if(pass === 0){
                if(base > 20){ if(isFinite(d) && d < base * 0.7) continue; }
                else if(isFinite(d) && d < 45) continue;
            }
            var score = isFinite(d) ? d : 1e6;
            if(score > bestScore){ bestScore = score; best = probe[j]; bestDur = (isFinite(d) ? d : 0); bestPass = pass; }
        }
    }
    if(!best) return null;

    return { url: best.url, sid: best.id || s.sid || '', src: best.source || s.src || '', dur: bestDur, short: (bestPass === 1) };
}
var nicoRefreshBusy = {};

function nicoWait(p, ms, fallback){
    return new Promise(function(res){
        var done = false;
        var tm = setTimeout(function(){ if(!done){ done = true; res(fallback === undefined ? null : fallback); } }, ms);
        Promise.resolve(p).then(function(v){ if(!done){ done = true; try{ clearTimeout(tm); }catch(e){} res(v); } },
                                function(){ if(!done){ done = true; try{ clearTimeout(tm); }catch(e){} res(fallback === undefined ? null : fallback); } });
    });
}
async function nicoRefreshTrack(idx, btn, sRef){
    var s = sRef || playlist[idx];
    if(!s) return;
    var liveIdx = playlist.indexOf(s);
    if(liveIdx >= 0) idx = liveIdx;
    if(nicoRefreshBusy[idx]){ nicoShowToast('这首正在重新解析，稍等一下再点'); return; }
    nicoRefreshBusy[idx] = 1;
    var t0 = Date.now(), oldTxt = (btn && btn.textContent && btn.textContent !== '…') ? btn.textContent : '↻';
    if(btn){ btn.textContent = '…'; btn.classList.add('on'); btn.style.cursor = 'progress'; }
    nicoShowToast('正在重新解析「' + (s.name || '') + '」的原唱音源…');
    var base = 0, fixed = null, shortFix = null;
    try{
        base = nicoKnownDur(s);

        try{
            var idr = await nicoWait(nicoReResolve(s), 8000, null);
            if(idr && idr.url){
                var did = await nicoWait(muCheckUrlDur(idr.url, 3500), 3800, null);
                if(did !== null && did !== undefined && (!isFinite(did) || did >= 20)){
                    var rec = { url: idr.url, sid: idr.sid || s.sid || '', src: idr.src || s.src || '', dur: (isFinite(did) ? did : 0) };

                    if(!(base > 20) || !isFinite(did) || did >= base * 0.7){
                        if(!((base > 20) === false && isFinite(did) && did < 45)) fixed = rec;
                        else { rec.short = true; shortFix = rec; }
                    }else{ rec.short = true; shortFix = rec; }
                }
            }
        }catch(e){}

        /* 解析回来的还是原来那条链，等于什么都没换（多半是 sid 指错了歌），改走歌名重搜 */
        if(fixed && fixed.url && s.url && fixed.url === s.url) fixed = null;

        if(!fixed && s.name){
            try{
                var cq = muCleanQuery(s.name) || s.name;
                var wantArt = (s.artist || '').trim() || nicoArtistFromPlaylist(s.name, s);
                muCacheDel((cq + '|' + wantArt).toLowerCase());
                var hits = await nicoWait(muResolveMultiFresh(cq, wantArt), 10000, null);
                if(hits && hits.length) fixed = await nicoWait(nicoPickOriginal(hits, s, base, wantArt), 8500, null);
            }catch(e){ fixed = null; }
        }
        if(!fixed && shortFix) fixed = shortFix;
    }catch(e){
        fixed = null;
        try{ console.log('[Nico-Draw-Panel] 重搜异常：' + ((e && e.message) || e)); }catch(_e){}
    }finally{
        delete nicoRefreshBusy[idx];
    }
    if(!fixed || !fixed.url){
        if(btn){ btn.textContent = '↻'; btn.classList.remove('on'); btn.style.cursor = ''; }
        try{ console.log('[Nico-Draw-Panel] 重搜未命中原唱：' + (s.name || '')); }catch(_e){}
        nicoShowToast('没找到「' + (s.name || '') + '」的原唱音源，原音源已保留（不降级替换）');
        return;
    }
    var liveNow = playlist.indexOf(s);
    if(liveNow >= 0) idx = liveNow;
    var wasCur = (idx === cIdx), wasPlaying = wasCur && !au.paused;

    try{ delete muPlayRetried[(s.name || '') + '|' + (s.url || '')]; }catch(e){}
    s.url = fixed.url;
    try{ s._blob = ''; }catch(e){}
    try{ if(s.sid) nicoAuDrop(s.sid); }catch(e){}

    if(fixed.sid) s.sid = fixed.sid;
    if(fixed.src) s.src = fixed.src;
    if(fixed.dur && isFinite(fixed.dur) && fixed.dur > 20) s.dur = Math.round(fixed.dur);
    try{ delete muPlayRetried[(s.name || '') + '|' + (s.url || '')]; }catch(e){}
    nicoSavePlaylist();
    buildList();
    if(wasCur){
        loadP();
        if(wasPlaying){ try{ pPlay(); }catch(e){} }
    }
    if(fixed.short){
        nicoShowToast('原唱只解析到约 ' + Math.round(fixed.dur || 0) + 's 的试听片段，已先保证能播放；稍后可再点 ↻ 或换一首源');
    }else{
        nicoShowToast('原唱音源已更新（' + Math.round((Date.now() - t0) / 100) / 10 + 's）');
    }
}

var nicoPlaySeq = 0;
/* 当前真正装载进 <audio> 的那首歌的身份（平台|sid|歌名|歌手）。
   只看 au.src 不够：两首解析到同一条直链、或命中同一份缓存时 src 一样，
   以前就顺着上一首继续播——这就是「点 A 播 B」。 */
var nicoLoadedKey = '';
function nicoSongKey(s){
    if(!s) return '';
    return [String(s.src||''), String(s.sid||''), String(s.name||''), String(s.artist||'')].join('\u0001');
}
/* 当前曲目没有可用音源时就地解析：解析成功再装载，绝不沿用上一首的音频 */
function nicoResolveThenPlay(s){
    if(!s || s._nicoResolving) return;
    s._nicoResolving = true;
    var seq = nicoPlaySeq;
    try{ nicoShowToast('音源解析中…'); }catch(e){}
    nicoReResolve(s).then(function(f){
        s._nicoResolving = false;
        if(!f || !f.url){ try{ nicoShowToast('这首歌没搜到可用音源，点它的 ↻ 再试'); }catch(e){} return; }
        if(playlist[cIdx] !== s) return;
        if(seq !== nicoPlaySeq) return;
        /* 只换音源，曲目身份（歌名/歌手/封面/sid）保持原样，避免串成别人的歌 */
        s.url = f.url;
        if(f.src) s.src = f.src;
        try{ nicoSavePlaylist(); buildList(); }catch(e){}
        loadP();
        if(muPlayIntent){ try{ pPlay(); }catch(e){} }
    }).catch(function(){ s._nicoResolving = false; });
}
function loadP(){
    nicoPlaySeq++;
    var s = playlist[cIdx];
    if(!s){ try{ au.pause(); }catch(e){} nicoLoadedKey=''; return; }
    try{ if(s.sid && nicoAuKnown[String(s.sid)]) nicoSwapGuardUntil = Date.now() + 2600; }catch(e){}
    var src = nicoAuSrcOf(s);
    var key = nicoSongKey(s);
    var absSrc = src;
    try{ if(src) absSrc = new URL(src, location.href).href; }catch(e){ absSrc = src; }
    if(src){
        if(nicoLoadedKey !== key){
            /* 换的是另一首歌：先停、再换源、再 load，时间轴归零，绝不接着上一首播 */
            try{ au.pause(); }catch(e){}
            try{ au.src = src; }catch(e){}
            try{ au.load(); }catch(e){}
            try{ au.currentTime = 0; }catch(e){}
            nicoLoadedKey = key;
        }else if(au.src !== absSrc){
            /* 同一首歌换了新音源（↻ 重搜 / 缓存换全曲）：保留播放进度 */
            try{ au.src = src; au.load(); }catch(e){}
        }
    }else{
        nicoLoadedKey = '';
        try{ au.pause(); }catch(e){}
        try{ au.removeAttribute('src'); au.load(); }catch(e){}
        try{ uIcon(false); }catch(e){}
        try{ nicoResolveThenPlay(s); }catch(e){}
    }
    titD.textContent = s.name + (s.artist ? ' - '+s.artist : '');
    try{ if(typeof nicoStageSync === 'function') nicoStageSync(); }catch(e){}
    nicoCtxSid = s.sid ? String(s.sid) : '';
    try{ nicoSongMeta(s); }catch(e){}
    var items = lDom.querySelectorAll('.nico-s-it');
    for(var i=0;i<items.length;i++){ items[i].className = 'nico-s-it' + (i===cIdx ? ' on':''); }
    try{ nicoAuTrySwap(s); }catch(e){}
}
function uIcon(isP){
    try{ if(typeof nicoStageSync === 'function') nicoStageSync(); }catch(e){}
    try{ if(isP && typeof nicoLyrRafKick === 'function') nicoLyrRafKick(); }catch(e){}
    iPlay.style.display = isP ? 'none':'block';
    iPause.style.display = isP ? 'block':'none';
}
var muPlayIntent = false;
var nicoPlayRetryT = null;
function pPlay(){
    muPlayIntent = true;
    var nicoSeqP = nicoPlaySeq;
    if(!playlist.length){ try{ nicoShowToast('歌单是空的，先搜一首加进来'); }catch(e){} return; }
    var nicoCurS = playlist[cIdx];
    if(nicoCurS && !nicoAuSrcOf(nicoCurS)){ try{ nicoResolveThenPlay(nicoCurS); }catch(e){} return; }
    if(nicoCurS && nicoAuSrcOf(nicoCurS) && nicoLoadedKey !== nicoSongKey(nicoCurS)){
        try{ loadP(); }catch(e){}
    }

    var p = au.play();
    if(p !== undefined) p.then(function(){
        if(nicoSeqP !== nicoPlaySeq) return;
        uIcon(true);
        try{ nicoSongMeta(playlist[cIdx]); }catch(e){}
    }).catch(function(err){
        uIcon(false);
        var nm = '';
        try{ nm = (err && err.name) ? String(err.name) : ''; }catch(e){}
        try{ console.log('[Nico-Draw-Panel] play 失败：' + (nm || 'unknown') + ' | src=' + (au && au.src ? String(au.src).slice(0, 120) : '')); }catch(e){}

        if(nm && nm !== 'AbortError'){
            if(Date.now() < nicoSwapGuardUntil) return;
            try{ nicoShowToast('这首播放失败（' + nm + '），可以点这首的 ↻ 重搜音源'); }catch(e){}
            return;
        }
        if(nicoPlayRetryT) return;
        nicoPlayRetryT = setTimeout(function(){
            nicoPlayRetryT = null;
            if(!muPlayIntent || !au.paused || !au.src) return;
            if(nicoSeqP !== nicoPlaySeq) return;
            try{ var p2 = au.play(); if(p2 !== undefined) p2.then(function(){ uIcon(true); }).catch(function(){}); }catch(e){}
        }, 700);
    });
}
buildList();
loadP();
setTimeout(function(){ try{ nicoAuBackfill(); }catch(e){} }, 9000);
setTimeout(function(){ try{ nicoCvBackfill(); }catch(e){} }, 3500);
panel.querySelector('#nico-mu-play').onclick = function(){
    if(au.paused) { pPlay(); } else { au.pause(); uIcon(false); }
};
panel.querySelector('#nico-mu-prev').onclick = function(){ nicoStep(-1); };
panel.querySelector('#nico-mu-next').onclick = function(){ nicoStep(1); };
if(panel.querySelector('#nico-mu-dl')) panel.querySelector('#nico-mu-dl').onclick = function(){ nicoDlOpen(); };
/* 面板被重建或热更换代后 onclick 会跟着旧节点丢掉，这里用一次事件委托兜住 */
try{
    if(!window.__nicoDlBound){
        window.__nicoDlBound = 1;
        document.addEventListener('click', function(e){
            var t = e.target;
            if(!t || typeof t.closest !== 'function') return;
            var b = t.closest('#nico-mu-dl');
            if(!b || !b.closest('#Nico-Draw-Panel')) return;
            try{ e.preventDefault(); }catch(_e){}
            try{ nicoDlOpen(); }catch(err){ try{ console.warn('[nico-dl] 打开失败', err); }catch(_e2){} }
        }, true);
    }
}catch(e){}
panel.querySelector('#nico-mu-list').onclick = function(){
    var on = lDom.classList.toggle('show');
    if(lDomHd) lDomHd.classList.toggle('show', on);
};
au.onended = function(){
    var resList = nicoCtxResList();
    if(playMode === 'loop'){ pPlay(); return; }
    if(!resList && playlist.length <= 1){ pPlay(); return; }
    if(playMode === 'order'){ nicoStep(1); return; }
    if(resList){
        if(resList.length <= 1){ pPlay(); return; }
        var pick = resList[Math.floor(Math.random() * resList.length)];
        if(pick && typeof nicoNePlayItem === 'function') nicoNePlayItem(pick, null, false, resList);
        return;
    }
    cIdx = Math.floor(Math.random() * playlist.length); loadP(); pPlay();
};

var muPlayRetried = {};
function muGotoNext(){
    nicoStep(1);
}
var nicoFullTried = {}, nicoFullSwitch = false;
/* ===== 本地解灰引擎：同机 3000 端口，探测不到就静默跳过，不影响原有通道 ===== */
var nicoLocalState = 0, nicoLocalProbeP = null, NICO_LOCAL_PORT = 3000;
function nicoLocalBase(){
    try{
        var h = location.hostname || "127.0.0.1";
        var pr = (location.protocol === "https:") ? "https://" : "http://";
        return pr + h + ":" + NICO_LOCAL_PORT;
    }catch(e){ return "http://127.0.0.1:" + NICO_LOCAL_PORT; }
}
function nicoLocalProbe(){
    if(nicoLocalState === 1) return Promise.resolve(true);
    if(nicoLocalState === 2) return Promise.resolve(false);
    if(nicoLocalProbeP) return nicoLocalProbeP;
    var ctl = null, tm = null;
    try{ ctl = new AbortController(); tm = setTimeout(function(){ try{ ctl.abort(); }catch(e){} }, 1500); }catch(e){}
    nicoLocalProbeP = fetch(nicoLocalBase() + "/nico/ping", ctl ? { cache: "no-store", signal: ctl.signal } : { cache: "no-store" })
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(j){ if(tm) clearTimeout(tm); nicoLocalState = (j && j.ok) ? 1 : 2; return nicoLocalState === 1; })
        .catch(function(){ if(tm) clearTimeout(tm); nicoLocalState = 2; return false; });
    return nicoLocalProbeP;
}
function nicoLocalUrl(id, timeout){
    if(!id) return Promise.resolve("");
    return nicoLocalProbe().then(function(ok){
        if(!ok) return "";
        var ctl = null, tm = null;
        try{ ctl = new AbortController(); tm = setTimeout(function(){ try{ ctl.abort(); }catch(e){} }, timeout || 9000); }catch(e){}
        var opt = ctl ? { cache: "no-store", signal: ctl.signal } : { cache: "no-store" };
        return fetch(nicoLocalBase() + "/nico/url?id=" + encodeURIComponent(String(id)), opt)
            .then(function(r){ return r.ok ? r.json() : null; })
            .then(function(j){ if(tm) clearTimeout(tm); return (j && j.url) || ""; })
            .catch(function(){ if(tm) clearTimeout(tm); return ""; });
    }).catch(function(){ return ""; });
}
function nicoLocalReset(){ nicoLocalState = 0; nicoLocalProbeP = null; return nicoLocalProbe(); }

function nicoFullCandidates(s){
    var jobs = [];
    if(s.sid) jobs.push(nicoLocalUrl(s.sid, 9000));
    if(s.sid) jobs.push(muIarcUrl(s.sid));
    if(s.sid) jobs.push(muQijieyaById(s.sid));
    if(s.sid) jobs.push(muInjahowById(s.sid));
    if(s.sid) jobs.push(muNcmUrlById(s.sid, 4000, true).catch(function(){ return ''; }));
    if(s.sid) jobs.push(muFetch(MUSIC_API + '?types=url&source=netease&id=' + encodeURIComponent(String(s.sid)) + '&br=320', 5200)
        .then(function(r){ return r.json(); })
        .then(function(j){ return nicoUpHttps((j && j.url) || ''); })
        .catch(function(){ return ''; }));
    if(s.name) jobs.push(nicoJooxFull(s.name, s.artist || '', 35));
    if(!jobs.length) return Promise.resolve('');
    var all = Promise.all(jobs.map(function(p){ return Promise.resolve(p).catch(function(){ return ''; }); })).then(function(arr){
        var cands = [], seen = {};
        for(var i = 0; i < arr.length; i++){
            var u = arr[i];
            if(u && !seen[u]){ seen[u] = 1; cands.push(u); }
        }
        if(!cands.length) return '';
        return new Promise(function(res){
            var left = cands.length, best = '', bestDur = 0;
            cands.forEach(function(u){
                muCheckUrlDur(u, 2600).then(function(dd){
                    var v = (dd === Infinity) ? 3600 : (dd || 0);
                    if(v > bestDur){ bestDur = v; best = u; }
                }).catch(function(){}).finally(function(){
                    left--;
                    if(!left) res(bestDur > 40 ? best : '');
                });
            });
        });
    });
    return Promise.race([all, nicoLater(12000).then(function(){ return ''; })]);
}
function nicoTryFullTrack(){
    if(nicoFullSwitch) return;
    var s = playlist[cIdx];
    if(!s) return;
    var d = au.duration;
    if(!isFinite(d) || d <= 0) return;
    var expect = (s.dur && isFinite(s.dur) && s.dur > 0) ? s.dur : 0;
    var isPreview = (d <= 35) || (d < 60 && expect > 90);
    if(!isPreview) return;
    var k = String(s.sid || s.name || '') + '|' + (s.url || '');
    var tried = nicoFullTried[k];
    if(tried && (Date.now() - tried) < 180000) return;
    nicoFullTried[k] = Date.now();
    var t0 = au.currentTime || 0, playing = !au.paused;
    nicoFullCandidates(s).then(function(u){
        if(!u){ delete nicoFullTried[k]; return; }
        if(playlist[cIdx] !== s){ s.url = u; nicoSavePlaylist(); return; }
        nicoFullSwitch = true;
        s.url = u;
        s._blob = '';
        var done = false;
        function afterLoad(){
            if(done) return; done = true;
            try{ au.removeEventListener('loadedmetadata', afterLoad); }catch(e){}
            try{ if(t0 > 0 && isFinite(au.duration) && t0 < au.duration) au.currentTime = t0; }catch(e){}
            if(playing){ try{ pPlay(); }catch(e){} }
            nicoFullSwitch = false;
            try{
                var fullDur = (au && isFinite(au.duration) && au.duration > 0) ? au.duration : (s.dur || 0);
                if(fullDur && Math.abs(fullDur - (s.dur || 0)) > 2){ s.dur = Math.round(fullDur); }
                nicoAuQueue(s.sid, u, fullDur, s.name);
            }catch(e){}
            nicoShowToast('已切到完整音源');
            nicoSavePlaylist(); buildList();
        }
        au.addEventListener('loadedmetadata', afterLoad);
        setTimeout(afterLoad, 3000);
        try{ au.src = u; au.load(); }catch(e){ nicoFullSwitch = false; }
    }).catch(function(){ nicoFullSwitch = false; delete nicoFullTried[k]; });
}
au.addEventListener('loadedmetadata', nicoTryFullTrack);
au.addEventListener('durationchange', nicoTryFullTrack);
au.addEventListener('error', function(){
    if(nicoFullSwitch) return;
    var s = playlist[cIdx];
    if(!s) return;
    if(!muPlayIntent && !(s.sid && s.src === 'netease')) return;
    if(au.error && au.error.code === 1) return;
    if(/(placeholder|track\s?\d{2})/i.test(s.name||'')) return;
    var k = (s.name||'') + '|' + (s.url||'');
    if(muPlayRetried[k]){
        delete muPlayRetried[k];

        try{ au.pause(); }catch(e){}
        uIcon(false);
        nicoShowToast('音源失效，已暂停（可点下一首）');
        return;
    }
    muPlayRetried[k] = true;
    nicoShowToast('音源失效，正在重新解析…');

    nicoReResolve(s).then(function(fixed){
        if(fixed){
            s.url = fixed.url;
            if(fixed.name) s.name = fixed.name;
            if(fixed.artist) s.artist = fixed.artist;
            if(fixed.sid) s.sid = fixed.sid;
            if(fixed.src) s.src = fixed.src;
            nicoSavePlaylist(); buildList();
            loadP();
            if(muPlayIntent){ try{ pPlay(); }catch(e){} }
            nicoShowToast('已切换到新音源');
        }else{

            try{ au.pause(); }catch(e){}
            uIcon(false);
            nicoShowToast('音源失效，已暂停（可点下一首）');
        }
    });
});

var barEl = panel.querySelector('#nico-mu-bar');
var fillEl = panel.querySelector('#nico-mu-fill');
var knobEl = panel.querySelector('#nico-mu-knob');
var curTEl = panel.querySelector('#nico-mu-cur');
var durTEl = panel.querySelector('#nico-mu-dur');
function fmtTime(s){
    if(!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), ss = Math.floor(s % 60);
    return m + ':' + (ss < 10 ? '0' : '') + ss;
}
function updProg(){
    var d = au.duration;
    if(!d || !isFinite(d) || d <= 0){
        fillEl.style.width = '0%'; knobEl.style.left = '0%';
        curTEl.textContent = '0:00'; durTEl.textContent = '0:00';
        return;
    }
    var p = Math.max(0, Math.min(1, au.currentTime / d));
    fillEl.style.width = (p * 100) + '%';
    knobEl.style.left = (p * 100) + '%';
    curTEl.textContent = fmtTime(au.currentTime);
    durTEl.textContent = fmtTime(d);
    updLyric && updLyric();
}
au.addEventListener('timeupdate', updProg);
au.addEventListener('seeked', function(){ if(danmuEnabled) updLyric(); });
au.addEventListener('playing', function(){ if(danmuEnabled) updLyric(); });
au.addEventListener('loadedmetadata', updProg);

au.addEventListener('loadedmetadata', function(){
    try{
        var s = playlist[cIdx], d = au.duration;
        if(!s || !isFinite(d) || d <= 0) return;
        if(d >= 60 && (!s.dur || Math.abs(s.dur - d) > 2)){ s.dur = Math.round(d); nicoSavePlaylist(); }
        if(d < 45 && s.dur > 60) nicoShowToast('「' + (s.name || '') + '」只解析到约 ' + Math.round(d) + 's 的试听片段，点这首的 ↻ 可换回完整原唱');
    }catch(e){}
});
au.addEventListener('play', updProg);
var barDragging = false;

function seekUI(e){
    var r = barEl.getBoundingClientRect();
    if(!r.width) return 0;
    var cx = e.clientX;
    if(cx === undefined || cx === null){
        var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
        if(t) cx = t.clientX;
    }
    if(cx === undefined || cx === null) return 0;
    var p = Math.max(0, Math.min(1, (cx - r.left) / r.width));
    fillEl.style.width = (p * 100) + '%';
    knobEl.style.left = (p * 100) + '%';
    curTEl.textContent = fmtTime(p * (au.duration || 0));
    return p;
}

function seekCommit(p){
    if(au.duration && isFinite(au.duration)){ try{ au.currentTime = p * au.duration; }catch(err){} }
}
barEl.addEventListener('mousedown', function(e){ barDragging = true; seekUI(e); e.preventDefault(); });
document.addEventListener('mousemove', function(e){ if(barDragging) seekUI(e); });
document.addEventListener('mouseup', function(e){ if(barDragging){ barDragging = false; seekCommit(seekUI(e)); } });
barEl.addEventListener('touchstart', function(e){ barDragging = true; seekUI(e); }, {passive:true});
document.addEventListener('touchmove', function(e){ if(barDragging) seekUI(e); }, {passive:true});
document.addEventListener('touchend', function(e){
    if(barDragging){
        barDragging = false;
        var t = e.changedTouches && e.changedTouches[0];
        if(t) seekCommit(seekUI({clientX: t.clientX}));
    }
});

var MUSIC_API='https://music-api.gdstudio.xyz/api.php';

var NICO_NCM_API='https://api.2leo.top/';

var nicoNcmCookie = '';
try{ nicoNcmCookie = localStorage.getItem('nico-ncm-cookie') || ''; }catch(e){}

function nicoCleanCookie(v){
    var t = String(v == null ? '' : v).trim();
    if(!t) return '';
    if(!/MUSIC_U=/i.test(t)){

        if(/^[0-9a-fA-F]{20,}$/.test(t)) return 'MUSIC_U=' + t;
    }
    var m = t.match(/MUSIC_U=[^;\s]+/i);
    return m ? m[0] : '';
}

function nicoNcmVerify(cb){
    var done = false;
    function fin(ok, txt){
        if(done) return;
        done = true;
        try{ cb(ok, txt); }catch(e){}
    }
    var t = setTimeout(function(){ fin(false, '接口超时，稍后重试'); }, 8000);
    try{
        muNcmJson('song/url/v1?id=186016&level=exhigh', 6500).then(function(j){
            clearTimeout(t);
            var d = j && j.data, u = (Array.isArray(d) && d[0] && d[0].url) || '';
            if(u && !/song\/media\/outer/.test(u)) fin(true, '已验证：VIP 可出全长');
            else fin(false, j && j.code === 200 ? '接口未给直链（Cookie 可能过期）' : '接口返回异常');
        }).catch(function(){ clearTimeout(t); fin(false, '接口连不上'); });
    }catch(e){ clearTimeout(t); fin(false, '接口异常'); }
}
function nicoCookieQuery(){
    return nicoNcmCookie ? ('&cookie=' + encodeURIComponent(nicoNcmCookie)) : '';
}
var NICO_METING_APIS=[
    'https://meting.icodeq.com/api',
    'https://api.i-meto.com/meting/api'
];

var muActive=new Set();
var muSearchGen=0;
function muAbortAll(){ muSearchGen++; muActive.forEach(function(c){ try{c.abort();}catch(e){} }); muActive.clear(); muProbeAbortAll(); }
function muFetch(url,timeout){

    function once(left){
        var c=new AbortController();var tm=setTimeout(function(){c.abort();},timeout||8000);
        muActive.add(c);
        var t0=Date.now();
        return fetch(url,{signal:c.signal}).then(function(r){
            clearTimeout(tm);muActive.delete(c);return r;
        },function(e){
            clearTimeout(tm);muActive.delete(c);
            if(left>0 && e && e.name!=='AbortError' && (Date.now()-t0)<1200){
                return once(left-1);
            }
            throw e;
        });
    }
    return once(1);
}

function muJSONP(url, cbParam, timeout){
    return new Promise(function(res){
        var cbName = '__nico_jsonp_' + Date.now() + '_' + Math.floor(Math.random()*1e6);
        var done = false;
        var script = document.createElement('script');
        var timer = setTimeout(function(){ cleanup(); res(null); }, timeout||7000);
        function cleanup(){
            if(done) return; done = true;
            clearTimeout(timer);
            try{ delete window[cbName]; }catch(e){ window[cbName] = undefined; }
            if(script && script.parentNode) script.parentNode.removeChild(script);
        }
        window[cbName] = function(data){ cleanup(); res(data); };
        script.onerror = function(){ cleanup(); res(null); };
        script.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + cbParam + '=' + cbName;
        document.head.appendChild(script);
    });
}

var muProbeQueue=[], muProbeActive=new Set(), muProbePool=[], muProbeMax=8;
function muProbeGet(){
    if(muProbePool.length) return muProbePool.pop();
    var t=new Audio(); t.preload='metadata'; t.muted=true; return t;
}
function muProbePut(t){ if(muProbePool.length<8) muProbePool.push(t); }
function muProbeStart(task){
    var t=muProbeGet(), done=false;
    muProbeActive.add(t);
    if(task.tokens) task.tokens.add(t);
    function finish(d){
        if(done) return; done=true;
        clearTimeout(tm);
        t._nicoProbeFinish=null;
        t.onloadedmetadata=t.onerror=t.oncanplay=null;
        try{ t.pause(); }catch(e){}
        try{ t.removeAttribute('src'); t.load(); }catch(e){}
        muProbeActive.delete(t);
        if(task.tokens) task.tokens.delete(t);
        muProbePut(t);
        task.res(d);
        muProbeDrain();
    }
    t._nicoProbeFinish=finish;
    var tm=setTimeout(function(){ finish(null); }, task.timeout||3000);
    t.onloadedmetadata=function(){
        var d=t.duration;
        if(d && isFinite(d) && d<=0.5) finish(null);

    };
    t.oncanplay=function(){
        var d=t.duration;
        if(d && isFinite(d)){ finish(d>2?d:null); }
        else if(d===Infinity){ finish(Infinity); }
        else { finish(null); }
    };
    t.onerror=function(){ finish(null); };
    try{ t.src=task.url; }catch(e){ finish(null); }
}
function muProbeDrain(){
    while(muProbeActive.size<muProbeMax && muProbeQueue.length){
        muProbeStart(muProbeQueue.shift());
    }
}
function muProbeKill(t){
    if(!t || !t._nicoProbeFinish) return;
    var f=t._nicoProbeFinish;
    try{ t.onloadedmetadata=t.onerror=t.oncanplay=null; }catch(e){}
    f(null);
}
function muProbeAbortAll(){
    muProbeQueue.length=0;
    muProbeActive.forEach(function(t){ muProbeKill(t); });
}

function muProbeCheck(url,timeout,tokens){
    return new Promise(function(res){
        if(!url)return res(null);
        muProbeQueue.push({url:url,timeout:timeout||3000,tokens:tokens||null,res:res});
        muProbeDrain();
    });
}
function muCheckUrlDur(url,timeout){ return muProbeCheck(url,timeout); }

function muCheckUrlFast(url,timeout){
    return muCheckUrlDur(url,timeout||3000).then(function(d){ return d!==null && d!==undefined; });
}

function nicoUpHttps(u){ if(u&&u.indexOf('http://')===0)u=u.replace('http://','https://'); return u; }
var nicoIarcDeadUntil = 0, nicoIarcFailN = 0;
function muIarcUrl(id){
    if(!id) return Promise.resolve('');
    if(Date.now() < nicoIarcDeadUntil) return Promise.resolve('');
    var ep = muIarcEndpoint(id);
    function once(left){
        var c = new AbortController();
        var tm = setTimeout(function(){ try{ c.abort(); }catch(e){} }, 4600);
        var t0 = Date.now();
        return fetch(ep, { signal: c.signal, cache: 'no-store' }).then(function(rr){
            clearTimeout(tm);
            try{
                if(rr && rr.ok){
                    var ct = (rr.headers.get('content-type') || '').toLowerCase();
                    if(rr.url && rr.url.indexOf('iarc.top') < 0 && ct.indexOf('json') < 0 && ct.indexOf('html') < 0){
                        nicoIarcFailN = 0;
                        try{ c.abort(); }catch(e){}
                        return nicoUpHttps(rr.url);
                    }
                    if(ct.indexOf('json') >= 0){
                        return rr.json().then(function(j){
                            var u = Array.isArray(j) ? ((j[0] && j[0].url) || '') : ((j && (j.url || (j.data && j.data.url))) || '');
                            try{ c.abort(); }catch(e){}
                            if(u){ nicoIarcFailN = 0; return nicoUpHttps(u); }
                            return '';
                        }).catch(function(){ return ''; });
                    }
                }
                return '';
            }catch(e){ return ''; }
        }, function(e){
            clearTimeout(tm);
            if(left > 0 && e && e.name !== 'AbortError' && (Date.now() - t0) < 1200) return once(left - 1);
            return '';
        });
    }
    return Promise.resolve(once(1)).then(function(u){
        if(!u){ nicoIarcFailN++; if(nicoIarcFailN >= 3) nicoIarcDeadUntil = Date.now() + 3 * 60 * 1000; }
        return u || '';
    }).catch(function(){ return ''; });
}
function muIarcEndpoint(id){
    if(!id) return '';
    return 'https://v.iarc.top/?type=url&id=' + encodeURIComponent(String(id));
}
function muQijieyaById(id){
    if(!id) return Promise.resolve('');
    return Promise.resolve('https://api.qijieya.cn/meting/?server=netease&type=url&id=' + encodeURIComponent(String(id)));
}
function muInjahowById(id){
    if(!id) return Promise.resolve('');
    return Promise.resolve('https://api.injahow.cn/meting/?server=netease&type=url&id=' + encodeURIComponent(String(id)));
}

function muFirstUrl(promises){
    return new Promise(function(res){
        var done=false,left=promises.length;
        if(!left)return res('');
        function fin(u){if(done)return;if(u){done=true;res(u);}else{left--;if(left<=0)res('');}}
        promises.forEach(function(p){p.then(fin).catch(function(){fin('');});});
    });
}
async function muGdItemUrl(source,item){
    var finalUrl='';
    if(source==='netease'){

        var nuP=muNcmUrlById(item.id,4200,true);
        var gdP=muFetch(MUSIC_API+'?types=url&source=netease&id='+item.id+'&br=320',5200)
            .then(function(r){return r.json();})
            .then(function(j){ return (j&&j.url)||muFetch(MUSIC_API+'?types=url&source=netease&id='+item.id+'&br=128',4200).then(function(r2){return r2.json();}).then(function(j2){return (j2&&j2.url)||'';}).catch(function(){return '';}); })
            .catch(function(){return '';});
        var gu=await gdP, nu=await nuP;
        finalUrl=nu||gu;
        if(!finalUrl){ try{ finalUrl=(await muIarcUrl(item.id))||''; }catch(e){} }
        if(!finalUrl)finalUrl=('https://api.qijieya.cn/meting/?server=netease&type=url&id='+encodeURIComponent(String(item.id)))||muIarcEndpoint(item.id);
    }else{
        try{
            var ur=await muFetch(MUSIC_API+'?types=url&source='+source+'&id='+item.id+'&br=320',5600).then(function(r){return r.json();});
            if(ur&&ur.url)finalUrl=ur.url;
        }catch(e){}
    }
    if(finalUrl&&finalUrl.indexOf('http://')===0)finalUrl=finalUrl.replace('http://','https://');
    return finalUrl?{url:finalUrl,item:item}:null;
}

var muT2S={'傑':'杰','倫':'伦','劉':'刘','陳':'陈','張':'张','孫':'孙','楊':'杨','鄧':'邓','蘇':'苏','鄒':'邹','黃':'黄','吳':'吴','鄭':'郑','許':'许','謝':'谢','韓':'韩','馮':'冯','趙':'赵','蔣':'蒋','蕭':'萧','葉':'叶','羅':'罗','項':'项','鍾':'钟','鐘':'钟','譚':'谭','馬':'马','陸':'陆','萬':'万','賴':'赖','範':'范','龍':'龙','鳳':'凤','愛':'爱','國':'国','學':'学','樂':'乐','單':'单','雙':'双','東':'东','華':'华','麗':'丽','兒':'儿'};

var muArtAlias={
 '周杰伦':['周董','jay','jay chou','jaychou'],
 '林俊杰':['jj','jj lin','jjlin','wayne','wayne lim'],
 '陈奕迅':['eason','eason chan','easonchan'],
 '邓紫棋':['g.e.m','gem','g.e.m.tang','gloria','gloria tang'],
 '王力宏':['leehom','lee hom','wang leehom'],
 '陶喆':['david tao','davidtao'],
 '蔡依林':['jolin','jolin tsai','jolintsai'],
 '孙燕姿':['stefanie','stefanie sun','stefaniesun'],
 '王菲':['faye','faye wong','fayewong'],
 '张学友':['jacky','jacky cheung','jackycheung'],
 '刘德华':['andy','andy lau','andylau'],
 '张国荣':['leslie','leslie cheung','lesliecheung'],
 '李荣浩':['ronghao','li ronghao','ronghaoli'],
 '薛之谦':['joker','joker xue','jokerxue'],
 '田馥甄':['hebe','hebe tien','hetien'],
 '萧敬腾':['jam','jam hsiao','jamhsiao'],
 '潘玮柏':['wilber','wilber pan','willpan'],
 '张韶涵':['angela','angela chang','angelachang'],
 '杨丞琳':['rainie','rainie yang'],
 '梁静茹':['fish','fish leong','fishleong'],
 '周兴哲':['eric','eric chou','ericchou'],
 '五月天':['mayday']
};
var muArtAliasRev=null;
function muArtSpace(s){ return String(s||'').toLowerCase().split('').map(function(c){return muT2S[c]||c;}).join('').replace(/[-_'、,&，,/]+/g,' ').replace(/\s+/g,' ').trim(); }
function muArtBuildRev(){
  if(muArtAliasRev) return muArtAliasRev;
  var rev={};
  Object.keys(muArtAlias).forEach(function(canon){
    [canon].concat(muArtAlias[canon]||[]).forEach(function(x){ rev[muNormKey(x)]=canon; rev[muArtSpace(x)]=canon; });
  });
  muArtAliasRev=rev; return rev;
}
function muArtIds(wantRaw){
  var rev=muArtBuildRev(), ids=[], seen={};
  function add(x){ var f=muNormKey(x); if(f&&!seen[f]){ seen[f]=1; ids.push({v:f, zh:/[\u4e00-\u9fa5]/.test(f), sp:muArtSpace(x)}); } }
  String(wantRaw||'').split(/[\/、,&，,\s]+/).filter(Boolean).forEach(function(seg){
    add(seg);
    var canon=rev[muNormKey(seg)]||rev[muArtSpace(seg)];
    if(canon){ add(canon); (muArtAlias[canon]||[]).forEach(add); }
  });
  return ids;
}
function muArtTokenHit(text,id){
  if(!text) return false;
  if(id.zh) return muNormKey(text).indexOf(id.v)>=0;
  var esc=id.sp.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');
  return new RegExp('(^|[^a-z0-9])'+esc+'([^a-z0-9]|$)').test(muArtSpace(text));
}
function muArtFieldHit(artistRaw,wantRaw){ var ids=muArtIds(wantRaw); return ids.length?ids.some(function(id){return muArtTokenHit(artistRaw,id);}):false; }
function muArtNameHit(nameRaw,wantRaw){ var ids=muArtIds(wantRaw); return ids.length?ids.some(function(id){return muArtTokenHit(nameRaw,id);}):false; }

function muRank(items,query,artist){

    function norm(s){return String(s||'').toLowerCase().split('').map(function(c){return muT2S[c]||c;}).join('');}
    var q=norm(query);
    var parts=q.split(/\s+/).filter(Boolean);
    var wantArt=norm(artist);
    function artOf(it){return norm(it.artist||it.author||'');}

    function artTokens(a){return String(a||'').split(/[\/、,&，,\s]+/).filter(Boolean);}
    return items.map(function(it,idx){
        var name=norm(it.name||''),score=0;
        var bare=name.replace(/[（(].*?[)）]/g,'').trim();
        var art=artOf(it);

        var artHitInName = !!wantArt && muArtNameHit(it.name, wantArt);
        if(wantArt){
            var artParts=artTokens(wantArt),artFieldHit=muArtFieldHit(it.artist||it.author||'', wantArt),artHit=artFieldHit||artHitInName;

            if(artFieldHit){ score+=60; if(muNormKey(art)===muNormKey(wantArt))score+=30; else score+=15; }
            else if(artHitInName){ score+=25; }
            else if(art){ score-=35; }

            if(!artFieldHit && art) score-=45;
        }
        if(parts.length>1){
            var nHitW={},aHitW={};
            for(var i=0;i<parts.length;i++){if(bare.indexOf(parts[i])>=0)nHitW[i]=1;if(art.indexOf(parts[i])>=0||muArtFieldHit(it.artist||it.author||'',parts[i]))aHitW[i]=1;}
            var covered=0;
            for(var i=0;i<parts.length;i++){if(nHitW[i]||aHitW[i])covered++;}
            score+=covered*35;
            if(bare===parts[0])score+=40; else if(bare===q)score+=50;
            if(covered===parts.length)score+=25;
        }else{
            if(name===q)score+=100; else if(bare===q)score+=85; else if(bare.indexOf(q)>=0)score+=40;
        }

        if(bare===q&&(!wantArt||art===wantArt))score+=120;

        if(!/[（(].*?[)）]/.test(it.name||''))score+=8;

        if(/翻唱|伴奏|[Ll]ive|现场|[Rr]emix|钢琴|纯音乐|深情|女声|男声|电音|R&B|串烧|合唱|英文版|日文版|吉他|Cover|cover|版/.test(name))score-=30;

        if(/原唱/.test(name)&&(!wantArt||artFieldHit))score+=10;

        if(/原唱/.test(name)&&/[（(]/.test(name))score-=25;
        return {it:it,score:score,idx:idx};
    }).sort(function(a,b){return b.score-a.score||a.idx-b.idx;}).map(function(x){return x.it;});
}

function muRaceCheck(list,mkHit,timeout,minDur){
    return new Promise(function(resolve){
        var total=list.length;
        if(!total)return resolve(null);
        var done=0,resolved=false,state=[];
        var tokens=new Set();
        function muRaceKill(){ tokens.forEach(function(t){ muProbeKill(t); }); tokens.clear(); }
        function settle(){
            if(resolved)return;
            for(var i=0;i<list.length;i++){
                if(state[i]===undefined)break;
                if(state[i]===true){ resolved=true; resolve(mkHit(list[i])); muRaceKill(); return; }
            }
            if(done===total){ resolved=true; resolve(null); muRaceKill(); }
        }
        list.forEach(function(g,idx){
            muProbeCheck(g.url,timeout,tokens).then(function(d){
                state[idx]=!!d && (!minDur || d===Infinity || d>=minDur);
            }).catch(function(){
                state[idx]=false;
            }).finally(function(){
                done++;
                settle();
            });
        });
    });
}

function muResolveBest(entries, timeout, wantObj){
    return new Promise(function(res){
        var list = entries.slice();
        if(!list.length) return res(wantObj ? null : '');
        var results = [], left = list.length, settled = false;
        function finishObj(o){ if(settled) return; settled = true; res(wantObj ? (o || null) : ((o && o.url) || '')); }
        function settle(){
            if(settled) return;

            for(var i=0;i<results.length;i++){
                var r0 = results[i];
                if(r0 && (r0.name === 'iarc' || r0.name === 'iarc-ep') && (r0.dur === Infinity || r0.dur > 60)){ finishObj(r0); return; }
            }
            if(left > 0) return;

            var known = [], unknown = [];
            for(var j=0;j<results.length;j++){
                if(!results[j]) continue;
                if(isFinite(results[j].dur)) known.push(results[j]);
                else unknown.push(results[j]);
            }
            if(known.length){
                known.sort(function(a,b){ return (b.dur - a.dur) || (a.pri - b.pri); });
                finishObj(known[0]);
            } else if(unknown.length){
                unknown.sort(function(a,b){ return a.pri - b.pri; });
                finishObj(unknown[0]);
            } else {
                finishObj(null);
            }
        }
        list.forEach(function(c, idx){
            Promise.resolve().then(c.get).then(function(u){
                if(!u){ left--; settle(); return; }
                if(u.indexOf('http://') === 0) u = u.replace('http://','https://');
                return muCheckUrlDur(u, timeout).then(function(d){
                    results[idx] = d ? {name:c.name, pri:c.pri, url:u, dur:d} : null;
                    left--; settle();
                });
            }).catch(function(){ left--; settle(); });
        });

        setTimeout(settle, (timeout || 3000) + 2200);
    });
}
var nicoJooxMemo = {}, nicoJooxDownUntil = 0, nicoJooxFailN = 0;
function nicoLater(ms){
    return new Promise(function(res){ setTimeout(res, ms); });
}
function nicoJooxTry(fullQ, left){
    return muFetch(MUSIC_API + '?types=search&count=12&source=joox&name=' + encodeURIComponent(fullQ), 5000)
        .then(function(r){
            if(!r || !r.ok) throw new Error('joox ' + (r && r.status));
            return r.json();
        })
        .catch(function(e){
            if(left > 0) return nicoLater(350).then(function(){ return nicoJooxTry(fullQ, left - 1); });
            throw e;
        });
}
function nicoJooxSearch(name, artist){
    var q = String(name || ''), a = String(artist || '');
    if(!q) return Promise.resolve([]);
    var key = q + '|' + a, m = nicoJooxMemo[key];
    if(m && (Date.now() - m.t) < 120000) return Promise.resolve(m.v);
    if(Date.now() < nicoJooxDownUntil) return Promise.resolve([]);
    var fullQ = a ? (q + ' ' + a) : q;
    return nicoJooxTry(fullQ, 2)
        .then(function(list){
            if(!Array.isArray(list)) throw new Error('joox bad');
            nicoJooxFailN = 0;
            if(!list.length){ nicoJooxMemo[key] = { t: Date.now(), v: [] }; return []; }
            var ranked = muRank(list, fullQ, a).filter(function(it){ return muGateOk(it, q, a); });
            var top = ranked.slice(0, 4);
            nicoJooxMemo[key] = { t: Date.now(), v: top };
            return top;
        })
        .catch(function(){
            nicoJooxFailN++;
            if(nicoJooxFailN >= 3) nicoJooxDownUntil = Date.now() + 15000;
            return [];
        });
}
function nicoJooxItemUrl(it, timeout){
    if(!it || !it.id) return Promise.resolve('');
    var idv = encodeURIComponent(String(it.id));
    function once(left){
        return muFetch(MUSIC_API + '?types=url&source=joox&id=' + idv + '&br=320', timeout || 4800)
            .then(function(r){ return r.json(); })
            .then(function(j){ return nicoUpHttps((j && j.url) || ''); })
            .catch(function(){
                if(left > 0) return nicoLater(300).then(function(){ return once(left - 1); });
                return '';
            });
    }
    return once(1);
}
function nicoDurPick(list, minDur, timeout){
    var arr = (list || []).filter(Boolean);
    if(!arr.length) return Promise.resolve('');
    return muCheckUrlDur(arr[0], timeout || 2400).then(function(d){
        if(d && (d === Infinity || d >= (minDur || 35))) return arr[0];
        return nicoDurPick(arr.slice(1), minDur, timeout);
    });
}
function nicoJooxFull(name, artist, minDur){
    return nicoJooxSearch(name, artist).then(function(items){
        if(!items.length) return '';
        return Promise.all(items.slice(0, 3).map(function(it){ return nicoJooxItemUrl(it); })).then(function(urls){
            var ok = [], seen = {};
            for(var i = 0; i < urls.length; i++){
                if(urls[i] && !seen[urls[i]]){ seen[urls[i]] = 1; ok.push(urls[i]); }
            }
            return nicoDurPick(ok, minDur || 35, 2400);
        });
    });
}
/* v1.49.0 原唱通道（搜索级）：网易云对部分歌手（周杰伦等）没有版权，
   未登录/登录都搜不到原唱，列表里只剩翻唱。joox（透过 gdstudio 代理）有这些曲目的
   正规版权，能返回原唱并给出 320k 整首直链，所以搜索时并行补一路，播放直接用它。
   只补"歌名对得上"的条目，不引入无关结果；失败静默降级，不影响网易云主链路。 */
var nicoJxMemo = {}, nicoJxMemoN = 0, nicoJxDownUntil = 0, nicoJxFailN = 0;
function nicoJxPic(picId){
    /* joox 封面只认 100 / 300 两档，其它尺寸返回 400 */
    return picId ? ('https://image.joox.com/JOOXcover/0/' + picId + '/100') : '';
}
/* joox 曲库偏繁体，这里补一层常用繁简字（不改动全局 muT2S，避免影响其它匹配） */
var NICO_JX_T2S = {'氣':'气','聲':'声','風':'风','時':'时','間':'间','無':'无','與':'与','為':'为','這':'这','說':'说','聽':'听','願':'愿','夢':'梦','遠':'远','後':'后','裡':'里','個':'个','們':'们','開':'开','關':'关','記':'记','戀':'恋','傷':'伤','淚':'泪','線':'线','結':'结','緣':'缘','讓':'让','還':'还','過':'过','來':'来','從':'从','誰':'谁','邊':'边','處':'处','點':'点','熱':'热','飄':'飘','飛':'飞','雲':'云','霧':'雾','憶':'忆','斷':'断','絲':'丝','給':'给','對':'对','錯':'错','會':'会','車':'车','話':'话','語':'语','詞':'词','讀':'读','寫':'写','請':'请','雖':'虽','嗎':'吗','閉':'闭','盡':'尽','頭':'头','顔':'颜','顏':'颜','體':'体','離':'离','還':'还','難':'难','歡':'欢','變':'变','聽':'听','響':'响','韓':'韩','華':'华','舊':'旧','麵':'面','麼':'么','樣':'样','當':'当','發':'发','現':'现','實':'实','質':'质','見':'见','裝':'装','環':'环','節':'节','類':'类','總':'总','認':'认','識':'识','課':'课','題':'题','專':'专','業':'业','隊':'队','際':'际','隊':'队','險':'险','營':'营','報':'报','買':'买','賣':'卖','費':'费','價':'价','錢':'钱','銀':'银','鐵':'铁','長':'长','門':'门','閃':'闪','陽':'阳','陰':'阴','隨':'随','雙':'双','靜':'静','響':'响','頁':'页','風':'风','飯':'饭','養':'养'};
function nicoJxKey(x){
    var v = String(x == null ? '' : x);
    try{ if(typeof muNormKey === 'function') v = muNormKey(v); else v = v.toLowerCase(); }catch(e){ v = v.toLowerCase(); }
    try{ v = v.replace(/[（(][^）)]*[）)]/g, ''); }catch(e){}
    v = v.replace(/[\s\u3000·•\-—_.,，、!！?？'"“”‘’]/g, '');
    return v.replace(/[\u3400-\u9fff]/g, function(c){ return NICO_JX_T2S[c] || c; });
}
/* 歌名同款判定：joox 常回繁体（告白氣球 / 起風了），不能只做包含比较，
   长度差 1 以内且字符重合 ≥65% 视为同一首，避免繁体版本被丢出去 */
function nicoJxLike(a, b){
    if(!a || !b) return false;
    if(a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return true;
    var la = a.length, lb = b.length;
    if(Math.abs(la - lb) > 1) return false;
    var set = {}, i, hit = 0, c;
    for(i = 0; i < lb; i++){ c = b.charAt(i); set[c] = (set[c] || 0) + 1; }
    for(i = 0; i < la; i++){
        c = a.charAt(i);
        if(set[c]){ set[c]--; hit++; }
    }
    return (hit / Math.max(la, lb)) >= 0.65;
}
function nicoJxSearch(kw){
    var k = String(kw || '').trim();
    if(!k) return Promise.resolve([]);
    var key = k.toLowerCase(), m = nicoJxMemo[key];
    if(m && (Date.now() - m.t) < 120000) return Promise.resolve(m.v);
    if(Date.now() < nicoJxDownUntil) return Promise.resolve([]);
    var url = MUSIC_API + '?types=search&source=joox&name=' + encodeURIComponent(k) + '&count=10&pages=1';
    function once(left){
        return muFetch(url, 6000).then(function(r){ return r.json(); }).then(function(list){
            nicoJxFailN = 0;
            var out = [], i, it, ar;
            for(i = 0; i < (list || []).length; i++){
                it = list[i];
                if(!it || !it.id || !it.name) continue;
                ar = it.artist;
                if(Object.prototype.toString.call(ar) === '[object Array]') ar = ar.join(' / ');
                out.push({
                    id: 'jx' + it.id,
                    name: String(it.name || ''),
                    artist: String(ar || ''),
                    album: String(it.album || ''),
                    dur: 0,
                    pic: nicoJxPic(it.pic_id),
                    vip: 0, pop: 0, cov: 0,
                    src: 'joox',
                    jid: String(it.url_id || it.id)
                });
            }
            if(nicoJxMemoN > 24){ nicoJxMemo = {}; nicoJxMemoN = 0; }
            nicoJxMemo[key] = { t: Date.now(), v: out };
            nicoJxMemoN++;
            return out;
        }).catch(function(){
            if(left > 0) return nicoLater(380).then(function(){ return once(left - 1); });
            nicoJxFailN++;
            if(nicoJxFailN >= 5) nicoJxDownUntil = Date.now() + 20000;
            return [];
        });
    }
    return once(2);
}
function nicoJxUrl(jid, timeout){
    if(!jid) return Promise.resolve('');
    function once(left){
        return muFetch(MUSIC_API + '?types=url&source=joox&id=' + encodeURIComponent(String(jid)) + '&br=320', timeout || 6000)
            .then(function(r){ return r.json(); })
            .then(function(j){ return nicoUpHttps((j && j.url) || ''); })
            .catch(function(){
                if(left > 0) return nicoLater(300).then(function(){ return once(left - 1); });
                return '';
            });
    }
    return once(1);
}
/* 只留歌名与查询互为包含的条目（含繁简/大小写归一），保证补进来的都是同一个歌 */
function nicoJxFilter(arr, kw){
    var nk = nicoJxKey(kw), out = [], seen = {}, i, s, nn, k;
    if(!nk) return [];
    for(i = 0; i < (arr || []).length; i++){
        s = arr[i];
        if(!s || !s.name) continue;
        nn = nicoJxKey(s.name);
        if(!nn) continue;
        if(!nicoJxLike(nn, nk)) continue;
        k = String(s.id);
        if(seen[k]) continue;
        seen[k] = 1;
        out.push(s);
    }
    return out;
}
/* 原唱源只补最靠前的"干净"条目：第一条就是干净原唱就只补这一条；
   若第一条带版本标记（如"孤勇者(《…主题曲》)"），再往下补一条干净的，最多 2 条。
   这样列表不会被外站结果挤满，也不会把翻唱顶到原唱前面。 */
function nicoJxDirty(x){
    var t = String(x || '');
    return nicoNeBadName(t) || t.indexOf('(') >= 0 || t.indexOf('\uFF08') >= 0 || t.indexOf('[') >= 0 || t.indexOf('\u3010') >= 0;
}
function nicoJxTop(arr, n){
    var out = [], seen = {}, i, s, k, lim = n || 2, needClean = true;
    for(i = 0; i < (arr || []).length; i++){
        s = arr[i];
        if(!s || !s.name) continue;
        k = nicoJxKey(s.name) + '|' + nicoJxKey(s.artist);
        if(seen[k]) continue;
        seen[k] = 1;
        s.jxIdx = out.length;
        out.push(s);
        if(!nicoJxDirty(s.name)) needClean = false;
        if(!needClean) break;
        if(out.length >= lim) break;
    }
    return out;
}
var muSearchCache={};
var MU_CACHE_TTL=2*60*1000;
var MU_CACHE_MAX=200;
function muCacheGet(key){
    var e=muSearchCache[key];
    if(e&&e.hits&&e.hits.length&&(Date.now()-e.t)<MU_CACHE_TTL)return e.hits;
    return null;
}
function muCacheSet(key,hits){
    if(!hits||!hits.length)return;
    muSearchCache[key]={t:Date.now(),hits:hits};
    var ks=Object.keys(muSearchCache);
    if(ks.length>MU_CACHE_MAX)delete muSearchCache[ks[0]];
}
function muCacheDel(key){ try{ delete muSearchCache[key]; }catch(e){} }

var MU_HEALTH_KEY='nico-mu-health-v1';
function muHealthLoad(){ try{ var h=JSON.parse(localStorage.getItem(MU_HEALTH_KEY)); return h&&typeof h==='object'?h:{}; }catch(e){ return {}; } }
function muHealthSave(h){ try{ localStorage.setItem(MU_HEALTH_KEY,JSON.stringify(h)); }catch(e){} }
function muHealthMark(name,ok,ms){
    var h=muHealthLoad(),e=h[name]||{fail:0,last:0,lat:0};
    if(ok){ e.fail=0; e.last=Date.now(); e.lat=Math.round((e.lat*3+(ms||0))/4); }
    else{ e.fail=(e.fail||0)+1; e.last=Date.now(); }
    h[name]=e; muHealthSave(h);
}
function muHealthIsBad(name){
    var e=muHealthLoad()[name];
    if(!e||!e.fail)return false;
    if(e.fail>=3&&(Date.now()-e.last)<10*60*1000)return true;
    return false;
}
function muTimedEngine(name,fn){
    return function(){
        var t0=Date.now(),gen=muSearchGen;
        return fn().then(function(h){
            if(gen===muSearchGen)muHealthMark(name,!!(h&&h.url),Date.now()-t0);
            return h;
        }).catch(function(e){
            if(gen===muSearchGen&&(!e||e.name!=='AbortError'))muHealthMark(name,false,Date.now()-t0);
            throw e;
        });
    };
}

function muConfirmSlow(cleanQ,artist){
    return new Promise(function(res){
        var fns=[function(){return muSearchNeteaseV2(cleanQ,artist,'meting');},
                 function(){return muSearchNeteaseV2(cleanQ,artist,'ncm');},
                 function(){return muSearchGD('netease',cleanQ,artist,5000);}];
        var got=null,done=0;
        fns.forEach(function(f){
            f().then(function(h){ if(h&&h.url&&!got)got=h; }).catch(function(){})
             .finally(function(){ done++; if(done===fns.length)res(got); });
        });
        setTimeout(function(){res(got);},10000);
    });
}

var muCleanQuery = (typeof window.muCleanQuery === 'function')
    ? window.muCleanQuery
    : function(q){
        q = String(q || '');
        q = q.replace(/[（(]([^）)]*)[)）]/g, ' $1 ');
        q = q.replace(/\[\d{1,2}:\d{2}(?:[.:]\d{1,3})?\]/g, ' ').replace(/\[by:[^\]]*\]/gi, ' ').replace(/\[.*?\]/g, ' ');
        return q.replace(/[^\w\u4e00-\u9fa5\s.-]/g, ' ').replace(/\s+/g, ' ').trim();
    };

function muResolveMulti(query,artist,onProgress){
    var cleanQ=muCleanQuery(query);
    if(!cleanQ)cleanQ=query;
    var wantArt=(artist||'').trim();
    var cacheKey=(cleanQ+'|'+wantArt).toLowerCase();
    var cached=muCacheGet(cacheKey);
    if(cached){
        var c0=cached[0];

        if(c0&&c0.url){
            return muCheckUrlFast(c0.url,2500).then(function(ok){
                if(!ok){ muCacheDel(cacheKey); return muResolveMultiFresh(cleanQ,wantArt,onProgress); }
                if(onProgress)cached.forEach(function(h,idx){setTimeout(function(){onProgress(h,idx+1,cached.length,null,true);},idx*25);});
                return cached.slice();
            });
        }
        if(onProgress)cached.forEach(function(h,idx){setTimeout(function(){onProgress(h,idx+1,cached.length,null,true);},idx*25);});
        return Promise.resolve(cached.slice());
    }
    return muResolveMultiFresh(cleanQ,wantArt,onProgress);
}

function muResolveMultiFresh(cleanQ,wantArt,onProgress){
    var cacheKey=(cleanQ+'|'+wantArt).toLowerCase();
    var enginesBase = [
        {name:'网易云',key:'ncm-meting',base:0,fn:function(){return muSearchNeteaseV2(cleanQ,wantArt,'meting');}},
        {name:'网易云直连',key:'ncm-api',base:1,fn:function(){return muSearchNeteaseV2(cleanQ,wantArt,'ncm');}},
        {name:'Joox',key:'gd-joox',base:2,fn:function(){return muSearchGD('joox',cleanQ,wantArt);}},
        {name:'QQ音乐',key:'qq',base:3,fn:function(){return muSearchQQFull(cleanQ,wantArt);}},
        {name:'酷狗',key:'kugou',base:4,fn:function(){return muSearchKugou2(cleanQ,wantArt);}},
        {name:'网易云旧',key:'gd-netease',base:5,fn:function(){return muSearchGD('netease',cleanQ,wantArt);}},
        {name:'Meting旧',key:'qijieya',base:6,fn:function(){return muSearchQijieya(cleanQ,wantArt);}},
        {name:'酷我',key:'gd-kuwo',base:7,fn:function(){return muSearchGD('kuwo',cleanQ,wantArt);}}
    ];
    var engines=[];
    enginesBase.forEach(function(e){ if(!muHealthIsBad(e.key)) engines.push({name:e.name,base:e.base,fn:muTimedEngine(e.key,e.fn)}); });
    if(!engines.length){ engines=enginesBase.map(function(e){ return {name:e.name,base:e.base,fn:muTimedEngine(e.key,e.fn)}; }); }
    return new Promise(function(resolve){
        var results=[],finished=0,seen={},settled=false,graceTimer=null,firstHitAt=0,waitTimer=null;
        var pendingTimers=[];
        var PRIORITY_WAIT = 2200;
        function byPri(a,b){ return (a.pri||0)-(b.pri||0); }
        function cacheNow(){ if(results.length){ muCacheSet(cacheKey,results.slice().sort(byPri)); } }

        function minBaseArrived(){
            var b=Infinity;
            for(var i=0;i<results.length;i++){ var bb=Math.floor((results[i].pri||0)/100); if(bb<b)b=bb; }
            return b;
        }

        function higherPriInFlight(){
            var cur=minBaseArrived();
            if(cur===Infinity)return false;
            for(var i=0;i<engines.length;i++){
                if(!engines[i].done && engines[i].base < cur) return true;
            }
            return false;
        }
        function settle(){
            if(settled)return;

            if(results.length && higherPriInFlight() && (Date.now()-firstHitAt) < PRIORITY_WAIT) return;
            settled=true;
            for(var pz=0;pz<pendingTimers.length;pz++){ clearTimeout(pendingTimers[pz]); }
            pendingTimers.length=0;
            if(graceTimer)clearTimeout(graceTimer);
            if(waitTimer){ clearTimeout(waitTimer); waitTimer=null; }
            if(results.length){
                resolve(results.slice().sort(byPri));
                graceTimer=setTimeout(function(){
                    cacheNow();

                    if(onProgress)onProgress(null,results.length,engines.length,null,true);
                },3000);
                return;
            }

            muConfirmSlow(cleanQ,wantArt).then(function(h2){
                if(h2&&!seen[h2.url]){ seen[h2.url]=1; results.push(h2); if(onProgress)onProgress(h2,1,1,null,true); }
                cacheNow(); muAbortAll();
                resolve(results.slice().sort(byPri));
            });
        }
        function pushHit(eng,hit){

            var idKey = hit && hit.id ? ((hit.source || '') + '|' + hit.id) : '';
            if(hit && hit.url && !seen[hit.url] && !(idKey && seen['k:' + idKey])){
                seen[hit.url]=1;
                if(idKey) seen['k:' + idKey]=1;
                if(hit.pri===undefined)hit.pri=0;
                hit.pri=eng.base*100+(hit.pri||0);
                results.push(hit);
                if(!firstHitAt){
                    firstHitAt=Date.now();
                    if(!waitTimer) waitTimer=setTimeout(function(){ waitTimer=null; settle(); }, PRIORITY_WAIT+40);
                }
                if(onProgress)onProgress(hit,results.length,engines.length);
                if(!settled)settle();
            }
        }
        engines.forEach(function(eng){
            eng.done=false;
            var go=function(){
                if(settled)return;
                eng.fn().then(function(hit){ if(hit)pushHit(eng,hit); })
                    .catch(function(){})
                    .finally(function(){
                        eng.done=true;
                        finished++;
                        if(finished===engines.length&&!settled)settle();
                    });
            };
            if(eng.base >= 4){
                var tm=setTimeout(go, 700+(eng.base-4)*450);
                pendingTimers.push(tm);
            } else go();
        });
        setTimeout(function(){ if(!settled)settle(); }, 7000);
    });
}

var MU_RES_MAX = 30;
var muHits = [], muHitsAdded = {}, muHitsTicket = -1, muHitsRAF = 0, muHitsRendered = [];
function muEsc(s){ return String(s===null||s===undefined?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function muHitsReset(ticket){
    muHits = []; muHitsAdded = {}; muHitsTicket = ticket; muHitsRendered = [];
    if(muHitsRAF){ try{ cancelAnimationFrame(muHitsRAF); }catch(e){} muHitsRAF = 0; }
}
function muSongFromHit(hit){
    var art=Array.isArray(hit.artist)?hit.artist.join(' / '):(hit.artist||'');
    return {name:hit.name, artist:art, url:hit.url, sid:hit.id||'', src:hit.source||''};
}
function appendSearchResult(hit){
    if(!hit || !hit.url) return;
    if(muHitsTicket !== muSearchTicket) muHitsReset(muSearchTicket);
    for(var i=0;i<muHits.length;i++){ if(muHits[i].url===hit.url) return; }
    muHits.push(hit);
    if(!muHitsRAF){
        try{ muHitsRAF = requestAnimationFrame(muRenderHits); }
        catch(e){ muHitsRAF = 0; muRenderHits(); }
    }
}

function muHitRank(h, qName, qArtist){
    var qn = qName || (muLastQuery && muLastQuery.name) || '';
    var qa = (qArtist === undefined || qArtist === null) ? ((muLastQuery && muLastQuery.artist) || '') : (qArtist || '');
    if(!qn || !h) return 0;
    var art = nicoHitArtist(h);
    var sameT = nicoSameTitle(h.name, qn);
    var artOk = qa ? nicoSameArtist(art, qa) : true;
    var marked = nicoHasCoverMark(h.name) || nicoHasCoverMark(art);
    if(sameT && artOk && !marked) return 0;
    if(sameT && !marked) return 1;
    return 2;
}

function nicoArtistFromPlaylist(name, skip){
    if(!name) return '';
    var n = nicoNormTitle(name);
    if(!n) return '';
    try{
        for(var i = 0; i < playlist.length; i++){
            var p = playlist[i];
            if(!p || p === skip || !p.artist) continue;
            if(nicoNormTitle(p.name) === n) return p.artist;
        }
    }catch(e){}
    return '';
}
function muRenderHits(){
    muHitsRAF = 0;
    if(muHitsTicket !== muSearchTicket) return;

    var expArt = (muLastQuery && muLastQuery.artist) || nicoArtistFromPlaylist(muLastQuery && muLastQuery.name);
    var artistKnown = !!expArt;
    var ranked = muHits.map(function(h){ return { h: h, r: muHitRank(h, muLastQuery && muLastQuery.name, expArt) }; });
    ranked.sort(function(a,b){ return (a.r - b.r) || ((a.h.pri||0)-(b.h.pri||0)); });
    var sorted = ranked.slice(0, MU_RES_MAX).map(function(x){ return x.h; });
    var topRank = ranked.length ? ranked[0].r : 3;
    muHitsRendered = sorted;
    var h = '';
    for(var i=0;i<sorted.length;i++){
        var song = muSongFromHit(sorted[i]);
        var label = song.name + (song.artist ? ' - '+song.artist : '');
        var isAdded = muHitsAdded[song.url] ? ' added' : '';
        var isOrig = (topRank === 0 && artistKnown);
        var badge = i===0 ? '<span class="nico-m-res-badge" title="' + (isOrig ? '与原唱同名且歌手一致' : '全局相关度最高的版本') + '">' + (isOrig ? '原唱' : '推荐') + '</span>' : '';
        h += '<div class="nico-m-res-it" data-i="'+i+'">'
           + '<span class="nico-m-res-name" title="'+muEsc(label)+'">'+muEsc(label)+badge+'</span>'
           + '<button class="nico-m-res-pick" type="button" title="把这首歌加入歌单">＋</button>'
           + '<button class="nico-m-res-add'+isAdded+'" type="button">'+(isAdded?'已添加':'添加')+'</button>'
           + '</div>';
    }
    resDom.innerHTML = h;
}
function muQueueAdd(hit, autoplay){
    var song = muSongFromHit(hit);
    var idx = muPlaylistIndexOf(song);
    if(idx < 0){
        playlist.unshift({name:song.name,artist:song.artist,url:song.url,sid:song.sid,src:song.src});
        idx = 0; nicoSavePlaylist();
    }
    buildList(); cIdx = idx;
    muHitsAdded[song.url] = 1;
    muRenderHits();
    if(autoplay){ loadP(); try{ pPlay(); }catch(e){} nicoShowToast('已添加并播放'); }
    else nicoShowToast('已添加到播放列表');
}

/* 在播放列表里定位这首歌：先按 url，再按 sid（同源），最后按歌名+歌手 */
function muPlaylistIndexOf(song){
    if(!song) return -1;
    var i, p;
    if(song.url){
        for(i = 0; i < playlist.length; i++){
            p = playlist[i];
            if(p && p.url && p.url === song.url) return i;
        }
    }
    if(song.sid){
        for(i = 0; i < playlist.length; i++){
            p = playlist[i];
            if(!p || !p.sid) continue;
            if(String(p.sid) !== String(song.sid)) continue;
            if(song.src && p.src && String(p.src) !== String(song.src)) continue;
            return i;
        }
    }
    if(song.name){
        var nk = nicoNormTitle(song.name);
        if(nk){
            for(i = 0; i < playlist.length; i++){
                p = playlist[i];
                if(!p || !p.name) continue;
                if(nicoNormTitle(p.name) !== nk) continue;
                if(song.artist && p.artist && !nicoSameArtist(p.artist, song.artist)) continue;
                return i;
            }
        }
    }
    return -1;
}
function muResClick(e){
    if(document.getElementById(PANEL_ID)!==panel) return;
    if(!e.target || !e.target.closest) return;
    if(!e.target.closest('#nico-mu-res')) return;
    var pickBtn = e.target.closest('.nico-m-res-pick');
    if(pickBtn){
        e.stopPropagation();
        var rowP = pickBtn.closest('.nico-m-res-it'); if(!rowP) return;
        var hitP = muHitsRendered[parseInt(rowP.dataset.i,10)]; if(!hitP) return;
        nicoOpenPicker(muSongFromHit(hitP));
        return;
    }
    var addBtn = e.target.closest('.nico-m-res-add');
    if(addBtn){
        e.stopPropagation();
        if(addBtn.classList.contains('added')) return;
        var rowA = addBtn.closest('.nico-m-res-it'); if(!rowA) return;
        var hitA = muHitsRendered[parseInt(rowA.dataset.i,10)]; if(!hitA) return;
        muQueueAdd(hitA, false);
        return;
    }
    var row = e.target.closest('.nico-m-res-it');
    if(row && row.dataset.i !== undefined){
        var hit = muHitsRendered[parseInt(row.dataset.i,10)];
        if(!hit) return;
        if(muHitsAdded[hit.url]){
            var _song = muSongFromHit(hit);
            var _idx = muPlaylistIndexOf(_song);
            if(_idx < 0){ muQueueAdd(hit, true); return; }
            buildList(); cIdx = _idx; loadP(); try{ pPlay(); }catch(ex){}
        }
        else muQueueAdd(hit, true);
    }
}
document.addEventListener('click', muResClick);
async function muSearchGD(source,query,artist,checkTimeout){
    try{
        var fullQ = artist ? query + ' ' + artist : query;
        var sr=await muFetch(MUSIC_API+'?types=search&count=8&source='+source+'&name='+encodeURIComponent(fullQ),4500).then(function(r){return r.json();});
        if(!sr||!sr.length)return null;
        var ranked=muRank(sr,fullQ,artist);

        ranked = ranked.filter(function(it){ return muGateOk(it, query, artist); });

        var pool=[],seenP={};
        function pushP(it,pri){ var k=(it.id||it.name||'')+''; if(!seenP[k]){ seenP[k]=1; pool.push({it:it,pri:pri}); } }
        ranked.slice(0,3).forEach(function(it,ri){ pushP(it,ri+1); });
        if(sr[0] && muGateOk(sr[0], query, artist) && !seenP[(sr[0].id||sr[0].name||'')+'']) pushP(sr[0],99);
        var got=(await Promise.all(pool.map(function(p){ return muGdItemUrl(source,p.it).then(function(r){ if(r)r.pri=p.pri; return r; }).catch(function(){return null;}); }))).filter(Boolean);

        if(!got.length)return null;
        return await muRaceCheck(got,function(g){return {url:g.url,name:g.item.name,artist:g.item.artist||g.item.author||'',source:source,id:g.item.id,pri:g.pri};},checkTimeout,(source==='joox'||source==='netease')?45:0);
    }catch(e){}return null;
}

function muNcmJson(path, timeout){

    var q = path + nicoCookieQuery();
    return muFetch(NICO_NCM_API + q, timeout || 5500).then(function(r){
        if(!r || !r.ok) throw new Error('ncm ' + (r && r.status));
        return r.json();
    });
}

var muNcmUrlMemo = {};
function muNcmUrlById(id, timeout, noOuter){
    if(!id) return Promise.resolve('');

    var mk = String(id) + '|' + (noOuter ? '1' : '0');
    var memo = muNcmUrlMemo[mk];
    if(memo && (Date.now() - memo.t) < 40000) return memo.p;
    var p = muNcmUrlByIdReal(id, timeout, noOuter).then(function(u){
        try{
            if(u && !/song\/media\/outer/.test(u)) muNcmUrlMemo[mk] = { t: Date.now(), p: Promise.resolve(u) };
            else delete muNcmUrlMemo[mk];
        }catch(e){}
        return u;
    }, function(e){
        try{ delete muNcmUrlMemo[mk]; }catch(e2){}
        throw e;
    });
    muNcmUrlMemo[mk] = { t: Date.now(), p: p };
    try{
        var ks = Object.keys(muNcmUrlMemo);
        if(ks.length > 120){
            for(var ki=0; ki<ks.length-80; ki++) delete muNcmUrlMemo[ks[ki]];
        }
    }catch(e){}
    return p;
}
function muNcmUrlByIdReal(id, timeout, noOuter){
    if(!id) return Promise.resolve('');
    var idv = encodeURIComponent(String(id));
    function pick(j){
        try{
            var d = j && j.data;
            if(!Array.isArray(d) || !d.length || !d[0]) return '';
            var x = d[0];
            if(x.freeTrialInfo) return '';
            if(!x.url) return '';
            if(!x.br || x.br <= 0) return '';
            return x.url;
        }catch(e){}
        return '';
    }
    var steps = [
        function(){ return muNcmJson('song/url/v1?id=' + idv + '&level=exhigh', timeout || 5200).then(pick); },

        function(){ return muNcmJson('song/url?id=' + idv + '&br=320000', Math.min(timeout || 4200, 2600)).then(pick); }
    ];
    function next(i){
        if(i >= steps.length){
            if(noOuter) return '';
            return 'https://music.163.com/song/media/outer/url?id=' + idv + '.mp3';
        }
        return steps[i]().then(function(u){ return u ? nicoUpHttps(u) : next(i + 1); })
                          .catch(function(){ return next(i + 1); });
    }
    return Promise.resolve(next(0));
}

function muNcmSearchList(keyword, timeout){
    return muNcmJson('search?keywords=' + encodeURIComponent(keyword) + '&limit=12&type=1', timeout || 6000)
        .then(function(j){
            var songs = (j && j.result && j.result.songs) || [], out = [];
            for(var i=0;i<songs.length;i++){
                var s = songs[i], arts = (s && (s.artists || s.ar)) || [];
                var an = arts.map(function(a){ return (a && a.name) || ''; }).filter(Boolean).join(' / ');
                if(s && s.name && s.id) out.push({name:s.name, artist:an, id:s.id, source:'netease', dur:(s.duration || s.dt) ? Math.round((s.duration || s.dt) / 1000) : 0});
            }
            return out;
        });
}

function muMetingSearchList(keyword, timeout){
    var jobs = NICO_METING_APIS.map(function(base){
        return muFetch(base + '?server=netease&type=search&id=' + encodeURIComponent(keyword), timeout || 4200)
            .then(function(r){ return r.json(); })
            .then(function(arr){
                if(!Array.isArray(arr)) return [];
                var out = [];
                for(var i=0;i<arr.length;i++){
                    var x = arr[i] || {}, u = String(x.url || ''), m = u.match(/[?&]id=(\d+)/);
                    if(x.title && m) out.push({name:x.title, artist:x.author || '', id:m[1], source:'netease'});
                }
                return out;
            })
            .catch(function(){ return []; });
    });
    return Promise.all(jobs).then(function(lists){
        var out = [], seen = {};
        (lists || []).forEach(function(l){
            (l || []).forEach(function(x){ if(!seen[x.id]){ seen[x.id] = 1; out.push(x); } });
        });
        return out;
    });
}

function nicoNcmLyricById(id, timeout){
    if(!id) return Promise.resolve(null);
    return muNcmJson('lyric?id=' + encodeURIComponent(String(id)), timeout || 5200)
        .then(function(j){
            return { lyric: (j && j.lrc && j.lrc.lyric) || '', tl: (j && j.tlyric && j.tlyric.lyric) || '' };
        })
        .catch(function(){ return null; });
}

function muNcmDetailDurs(ids){
    if(!ids) return Promise.resolve({});
    var arr = String(ids).split(',').filter(Boolean).slice(0, 10);
    if(!arr.length) return Promise.resolve({});
    return muNcmJson('song/detail?ids=' + encodeURIComponent(arr.join(',')), 4200)
        .then(function(j){
            var out = {}, ss = (j && j.songs) || [];
            for(var i = 0; i < ss.length; i++){
                var s = ss[i];
                if(s && s.id && s.dt) out[s.id] = Math.round(s.dt / 1000);
            }
            return out;
        })
        .catch(function(){ return {}; });
}

function nicoDropClips(ref, items){
    try{
        var mx = {}, i, it, t;
        for(i = 0; i < (ref || []).length; i++){
            it = ref[i];
            if(!it || !it.dur) continue;
            t = nicoNormTitle(it.name || '');
            if(!t) continue;
            if(!mx[t] || it.dur > mx[t]) mx[t] = it.dur;
        }
        return (items || []).filter(function(x){
            if(!x || !x.dur) return true;
            var tt = nicoNormTitle(x.name || ''), m = mx[tt];
            if(!m || m < 60) return true;
            return x.dur >= m * 0.72;
        });
    }catch(e){ return items || []; }
}

function muPickLongestByRank(list, timeout, minDur){
    return new Promise(function(resolve){
        var total = list.length;
        if(!total) return resolve(null);
        var done = 0, durs = [], tokens = new Set();
        list.forEach(function(g, idx){
            muProbeCheck(g.url, timeout, tokens).then(function(d){
                durs[idx] = (d === Infinity) ? 3600 : (d || 0);
            }).catch(function(){
                durs[idx] = 0;
            }).finally(function(){
                done++;
                if(done < total) return;
                try{ tokens.forEach(function(t){ muProbeKill(t); }); tokens.clear(); }catch(e){}
                var groups = {};
                for(var i = 0; i < list.length; i++){
                    var it = list[i].item || {}, kd = (it.dur && isFinite(it.dur)) ? it.dur : 0;
                    if(kd > 30 && durs[i] && durs[i] !== 3600 && durs[i] < kd * 0.72) continue;
                    var grp = Math.floor(((list[i].pri || 0) - 1) / 3);
                    if(!groups[grp] || durs[i] > groups[grp].d) groups[grp] = { d: durs[i], g: list[i] };
                }
                var keys = Object.keys(groups).map(Number).sort(function(a, b){ return a - b; });
                for(var k = 0; k < keys.length; k++){
                    var c = groups[keys[k]];
                    if(c.d && (c.d === 3600 || c.d >= (minDur || 0))){
                        return resolve({url:c.g.url, name:c.g.item.name, artist:c.g.item.artist, source:'netease', id:c.g.item.id, pri:c.g.pri});
                    }
                }
                resolve(null);
            });
        });
    });
}

async function muSearchNeteaseV2(query, artist, mode){
    try{
        var fullQ = artist ? query + ' ' + artist : query;
        var raw = (mode === 'meting')
            ? await muMetingSearchList(fullQ, 4200)
            : await muNcmSearchList(fullQ, 6000);
        if(!raw || !raw.length) return null;
        var ranked = muRank(raw, fullQ, artist).filter(function(it){ return muGateOk(it, query, artist); });
        if(!ranked.length) return null;
        if(raw.some(function(it){ return !it.dur; })){
            var head = raw.slice(0, 10);
            var dmap = await muNcmDetailDurs(head.map(function(it){ return it.id; }).join(','));
            head.forEach(function(it){ if(!it.dur && dmap[it.id]) it.dur = dmap[it.id]; });
        }
        ranked = nicoDropClips(raw, ranked);
        if(!ranked.length) return null;
        var pool = ranked.slice(0, 4);

        function mkCands(items, off){
            var arr = [];
            items.forEach(function(it, i){
                var b = (off + i) * 3;
                arr.push({id:it.id, item:it, kind:'gd',   pri:b + 1});
                arr.push({id:it.id, item:it, kind:'ncm',  pri:b + 2});
                arr.push({id:it.id, item:it, kind:'iarc', pri:b + 3});
            });
            return arr;
        }
        async function runCands(cands){
            var got = (await Promise.all(cands.map(function(c){
                var p = (c.kind === 'iarc')
                    ? muIarcUrl(c.id)
                    : (c.kind === 'gd'
                        ? muFetch(MUSIC_API + '?types=url&source=netease&id=' + encodeURIComponent(String(c.id)) + '&br=320', 5200).then(function(r){ return r.json(); }).then(function(j){ return nicoUpHttps((j && j.url) || ''); }).catch(function(){ return ''; })
                        : muNcmUrlById(c.id, 4800, true).catch(function(){ return ''; }));
                return Promise.resolve(p).then(function(u){
                    return u ? {url:u, item:c.item, pri:c.pri} : null;
                }).catch(function(){ return null; });
            }))).filter(Boolean);
            if(!got.length) return null;
            return await muPickLongestByRank(got, 4200, 45);
        }
        var hit = await runCands(mkCands(pool.slice(0, 1), 0));
        if(!hit && pool.length > 1) hit = await runCands(mkCands(pool.slice(1), 1));
        if(hit) return hit;

        for(var qi = 0; qi < pool.length; qi++){
            var ou = 'https://music.163.com/song/media/outer/url?id=' + encodeURIComponent(String(pool[qi].id)) + '.mp3';
            var od = await muCheckUrlDur(ou, 4000);
            if(od && (od === Infinity || od >= 45)){
                return {url:ou, name:pool[qi].name, artist:pool[qi].artist, source:'netease', id:pool[qi].id, pri:99};
            }
        }
        return null;
    }catch(e){ return null; }
}

async function muSearchQijieya(query,artist){
    try{
        var fullQ = artist ? query + ' ' + artist : query;
        var qj=await muFetch('https://api.qijieya.cn/meting/?server=netease&type=search&name='+encodeURIComponent(fullQ),4500).then(function(r){return r.json();});
        if(!qj||!qj.length)return null;
        var ranked=muRank(qj,fullQ,artist);

        ranked = ranked.filter(function(it){ return muGateOk(it, query, artist); });

        var pool=[],seenP={};
        function pushP(it,pri){ var k=(it.id||it.name||'')+''; if(!seenP[k]){ seenP[k]=1; pool.push({it:it,pri:pri}); } }
        if(qj[0] && muGateOk(qj[0], query, artist))pushP(qj[0],0);
        ranked.slice(0,3).forEach(function(it,ri){ pushP(it,ri+1); });
        var got=pool.map(function(p){
            if(!p.it.url)return null;
            var u=p.it.url;
            if(u.indexOf('http://')===0)u=u.replace('http://','https://');
            return {url:u,item:p.it,pri:p.pri};
        }).filter(Boolean);
        if(!got.length)return null;
        return await muRaceCheck(got,function(g){
            return {url:g.url,name:g.item.name,artist:g.item.artist||g.item.author||'',source:'qijieya',id:g.item.id||g.item.lrc_id||'',pri:g.pri};
        },5000);
    }catch(e){return null;}
}

function muQQSearchCandidates(query){
    return muJSONP('https://c.y.qq.com/soso/fcgi-bin/client_search_cp?w='+encodeURIComponent(query)+'&format=jsonp&p=1&n=6&cr=1&g_tk=5381&loginUin=0&hostUin=0', 'jsonpCallback', 5000).then(function(d){
        try{
            var list=(d&&d.data&&d.data.song&&d.data.song.list)||[];
            return list.map(function(s){
                return {name:s.songname||'', artist:(s.singer||[]).map(function(x){return x.name||'';}).join(' / '), songmid:s.songmid||''};
            });
        }catch(e){return [];}
    });
}

function muQQUrl(songmid){
    return 'https://api.injahow.cn/meting/?server=tencent&type=url&id='+encodeURIComponent(songmid);
}
function muKugouSearchCandidates(query){
    return muJSONP('https://songsearch.kugou.com/song_search_v2?keyword='+encodeURIComponent(query)+'&page=1&pagesize=5&platform=WebFilter&userid=-1', 'callback', 5000).then(function(d){
        try{
            var list=(d&&d.data&&d.data.lists)||[];
            return list.map(function(s){
                return {name:s.SongName||'', artist:s.SingerName||''};
            });
        }catch(e){return [];}
    });
}

function muNormKey(s){ return String(s||'').toLowerCase().split('').map(function(c){return muT2S[c]||c;}).join('').replace(/\s+/g,''); }
function muStrongMatch(hit, qName, qArtist){
    if(!hit || !hit.name) return false;
    var qn = muNormKey(qName), hn = muNormKey(hit.name);
    var hnBare = hn.replace(/[（(].*?[)）]/g,'');
    var nameOk = qn && (hnBare === qn || hnBare.indexOf(qn) >= 0 || qn.indexOf(hnBare) >= 0);
    if(!nameOk) return false;
    if(qArtist){
        var ha = muNormKey(hit.artist||'');
        var qa = muNormKey(qArtist);
        if(ha && qa){
            var qParts = qa.split(/[\/、,&，,]/).filter(Boolean);

            var hitPart = qParts.some(function(t){ return t && (ha.indexOf(t) >= 0 || muNormKey(hit.name).indexOf(t) >= 0); });
            if(!hitPart) return false;
        }
    }
    return true;
}

function muGateOk(it, query, artist){
    if(!it || !it.name) return false;
    var q = String(query||'') .trim();
    if(!q) return false;
    var qn = muNormKey(q), hn = muNormKey(it.name);
    var hnBare = hn.replace(/[（(].*?[)）]/g,'');
    if(!hnBare) return false;
    if(hnBare !== qn && hnBare.indexOf(qn) < 0){

        var tokens = q.split(/\s+/).filter(Boolean);
        if(tokens.length < 2 && !artist) return false;
        if(qn.indexOf(hnBare) < 0) return false;
    }
    var qpos = hnBare.indexOf(qn);
    if(qpos > 0 && hnBare !== qn && /[\u4e00-\u9fa5]/.test(qn) && /[\u4e00-\u9fa5]/.test(hnBare.charAt(qpos - 1))) return false;
    if(artist){
        var ha0 = String(it.artist||it.author||'');
        if(muNormKey(ha0)){

            if(!muArtFieldHit(ha0, artist)) return false;
        }
    }
    return true;
}

function muPickBestMatch(hits, name, artist){
    if(!hits || !hits.length) return null;
    var sorted = hits.slice().sort(function(a,b){ return (a.pri||0) - (b.pri||0); });
    var expArt = (artist || '').trim() || nicoArtistFromPlaylist(name);
    if(expArt){

        var orig = sorted.slice().sort(function(a,b){
            var ra = muHitRank(a, name, expArt), rb = muHitRank(b, name, expArt);
            return (ra - rb) || ((a.pri||0)-(b.pri||0));
        });
        for(var k=0;k<orig.length;k++){ if(muHitRank(orig[k], name, expArt) === 0) return orig[k]; }
    }
    for(var i=0;i<sorted.length;i++){
        if(muStrongMatch(sorted[i], name, artist)) return sorted[i];
    }
    return null;
}
async function muSearchByCandidates(cands, fallbackQ, tag, artist){
    if(!cands || !cands.length) return null;
    var SRC3=['netease','kuwo','joox'];
    var jobs=[];
    for(var i=0; i<cands.length && i<3; i++){
        var q = (cands[i].name + ' ' + (artist || cands[i].artist || '')).trim();
        (function(pri,qq){
            for(var si=0; si<SRC3.length; si++){
                (function(src){ jobs.push({pri:pri, p:muSearchGD(src,qq,artist).catch(function(){return null;})}); })(SRC3[si]);
            }

            jobs.push({pri:pri, p:muSearchQijieya(qq,artist).catch(function(){return null;})});
        })(i, q);
    }

    if(fallbackQ){
        for(var si2=0; si2<SRC3.length; si2++){
            (function(src){ jobs.push({pri:9, p:muSearchGD(src,fallbackQ,artist).catch(function(){return null;})}); })(SRC3[si2]);
        }
        jobs.push({pri:9, p:muSearchQijieya(fallbackQ,artist).catch(function(){return null;})});
    }
    var pairs=await Promise.all(jobs.map(function(j){ return j.p.then(function(h){ return {pri:j.pri, h:h}; }); }));

    pairs = pairs.filter(function(p){ return !p.h || muStrongMatch(p.h, fallbackQ, artist); });
    pairs.sort(function(a,b){ return a.pri - b.pri; });
    for(var k=0; k<pairs.length; k++){
        if(pairs[k].h){
            if(pairs[k].h.pri===undefined)pairs[k].h.pri=0;
            pairs[k].h.pri = pairs[k].pri*10 + (pairs[k].h.pri||0);
            return pairs[k].h;
        }
    }
    return null;
}

async function muSearchQQFull(query,artist){
    try{
        var cands=await muQQSearchCandidates(query);
        if(!cands||!cands.length)return await muSearchQQ2(query,artist);
        var list=[];
        for(var i=0;i<cands.length&&i<3;i++){
            if(cands[i].songmid){
                list.push({url:muQQUrl(cands[i].songmid),item:cands[i],pri:i});
            }
        }
        if(!list.length)return await muSearchQQ2(query,artist);
        var hit=await muRaceCheck(list,function(g){
            return {url:g.url,name:g.item.name,artist:g.item.artist,source:'tencent',id:g.item.songmid,pri:g.pri};
        },5000);
        if(hit)return hit;
        return await muSearchQQ2(query,artist);
    }catch(e){}
    return await muSearchQQ2(query,artist);
}
async function muSearchQQ2(query,artist){
    try{
        var cands = await muQQSearchCandidates(query);
        if(!cands.length) return null;
        return await muSearchByCandidates(cands, query, 'tencent', artist);
    }catch(e){return null;}
}
async function muSearchKugou2(query,artist){
    try{
        var cands = await muKugouSearchCandidates(query);
        if(!cands.length) return null;
        return await muSearchByCandidates(cands, query, 'kugou', artist);
    }catch(e){return null;}
}

var sIn = panel.querySelector('#nico-mu-search-in');
var aIn = panel.querySelector('#nico-mu-artist-in');
var sBtn = panel.querySelector('#nico-mu-search-btn');
var resDom = document.getElementById('nico-mu-res');
try{
  var dmBodyMv = document.getElementById('nico-danmu-body');
  var kaSwMv = document.getElementById('nico-ka-sw');
  var hpSwMv = document.getElementById('nico-hp-sw');
  if(dmBodyMv && kaSwMv && hpSwMv){
    var kaRowMv = kaSwMv.parentNode, hpRowMv = hpSwMv.parentNode;
    if(kaRowMv && hpRowMv && kaRowMv !== dmBodyMv && hpRowMv !== dmBodyMv){
      dmBodyMv.insertBefore(hpRowMv, dmBodyMv.firstChild);
      dmBodyMv.insertBefore(kaRowMv, dmBodyMv.firstChild);
    }
  }
}catch(e){}
try{
  var barIco = panel.querySelector('.nico-ne-bar-ico');
  if(barIco) barIco.addEventListener('click', function(){ nicoNeSearchRun(); });
}catch(e){}
try{
  if(resDom && resDom.parentNode && !document.getElementById('nico-pg-dots')){
    var dw = document.createElement('div');
    dw.className = 'nico-pg-dots'; dw.id = 'nico-pg-dots';
    dw.innerHTML = '<span class="nico-pg-ttl">搜索结果</span>'
      + '<span class="nico-pg-dw"><i class="on"></i><i></i></span>'
      + '<button class="nico-pg-close" type="button" title="收起搜索结果">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"></path></svg></button>';
    var pgc = dw.querySelector('.nico-pg-close');
    if(pgc) pgc.addEventListener('click', function(e){
      e.stopPropagation();
      try{ nicoNeCollapse(); }catch(err){}
    });
    resDom.parentNode.insertBefore(dw, resDom);
  }
}catch(e){}

var muSearchTicket = 0;
var muLastQuery = { name: '', artist: '' };

function doSearchLegacy(q, art){
    q = (q||'').trim();
    if(!q) return;
    art = art || '';
    art = art.trim();
    muLastQuery = { name: q, artist: art };
    muAbortAll();
    var myTicket = ++muSearchTicket;
    sBtn.disabled = true; sBtn.textContent = '…';
    resDom.innerHTML = ''; resDom.classList.remove('show');
    var firstArrived = false, totalShown = 0;
    muResolveMulti(q, art, function(hit, count, total, done, isFinal){
        if(myTicket !== muSearchTicket) return;

        if(!firstArrived){
            firstArrived = true;
            sBtn.disabled = false; sBtn.textContent = '搜索';
            resDom.innerHTML = '';
        }
        if(hit) appendSearchResult(hit);
        totalShown = count || 0;
        resDom.classList.add('show');
    }).then(function(hits){
        if(myTicket !== muSearchTicket) return;
        sBtn.disabled = false; sBtn.textContent = '搜索';
        if(!hits || !hits.length){
            var empty = document.createElement('div'); empty.className = 'nico-m-res-it';
            empty.innerHTML = '<span class="nico-m-res-name">未找到可播音源</span>';
            resDom.appendChild(empty); resDom.classList.add('show');
            setTimeout(function(){ loadP(); }, 1500);

            nicoApiProbe('music', function(ok, txt){
                if(myTicket !== muSearchTicket || ok) return;
                empty.innerHTML = '<span class="nico-m-res-name">接口连不上（' + (txt || '网络错误') + '）</span>'
                    + '<span class="nico-m-res-name" style="font-weight:400;opacity:.62;font-size:11px;line-height:1.45">多半是 VPN / 代理挡住了公共接口：先关掉 VPN 重试；仍不行就在「接口」卡填自己的 NeteaseCloudMusicApi 地址</span>';
            });
        }
    });
}
sBtn.onclick = function(){ nicoNeSearchRun(); };
try{
    if(sIn) sIn.addEventListener('keydown', function(e){
        var k = e.key || '';
        if(k === 'Enter' || k === 'Go' || k === 'Search' || e.keyCode === 13){
            e.preventDefault();
            try{ sIn.blur(); }catch(err){}
            try{ nicoNeSearchRun(); }catch(err){}
        }
    });
    var artIn = panel.querySelector('#nico-mu-artist-in');
    if(artIn) artIn.addEventListener('keydown', function(e){
        var k = e.key || '';
        if(k === 'Enter' || k === 'Go' || k === 'Search' || e.keyCode === 13){
            e.preventDefault();
            try{ artIn.blur(); }catch(err){}
            try{ nicoNeSearchRun(); }catch(err){}
        }
    });
}catch(e){}
sIn.addEventListener('keydown', function(e){ if(e.key==='Enter'){ nicoNeSearchRun(); } });
if(aIn) aIn.addEventListener('keydown', function(e){ if(e.key==='Enter'){ nicoNeSearchRun(); } });

var nicoSrchTab = 'song';
var nicoNeSongs = [];
var nicoNePls = [];
var nicoNePlTracks = {};
var nicoNePlOpen = {};
var nicoNeAdded = {};
var nicoNeBusy = {};
var nicoNeUrlMemo = {};

function nicoNeEsc(t){
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function nicoNeTime(sec){
    sec = Math.max(0, Math.round(Number(sec) || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
}

function nicoNeCnt(n){
    n = Number(n) || 0;
    if(n >= 100000000) return (n / 100000000).toFixed(1) + '亿';
    if(n >= 10000) return Math.round(n / 10000) + '万';
    return String(n);
}

function nicoNePic(u, size){
    u = String(u || '').replace(/^http:\/\//, 'https://');
    if(!u) return '';
    if(u.indexOf('?') < 0) u += '?param=' + size;
    return u;
}

function nicoNeJson(path, timeout){
    return muNcmJson(path, timeout).catch(function(){
        return new Promise(function(res){ setTimeout(res, 200); }).then(function(){ return muNcmJson(path, timeout); });
    });
}

function nicoNeSongOf(s){
    s = s || {};
    var ar = s.ar || s.artists || [];
    var names = [], i;
    for(i = 0; i < ar.length && i < 3; i++){ if(ar[i] && ar[i].name) names.push(ar[i].name); }
    var pic = (s.al && s.al.picUrl) || (s.album && s.album.picUrl) || '';
    if(pic){
        pic = String(pic).replace(/^http:\/\//, 'https://');
        if(pic.indexOf('?') < 0) pic += '?param=96y96';
    }
    return {
        id: s.id,
        src: (s.src || 'netease'),
        name: s.name || '',
        artist: names.join(' / '),
        album: (s.al && s.al.name) || (s.album && s.album.name) || '',
        dur: Math.round((s.dt || s.duration || 0) / 1000) || 0,
        pic: pic,
        vip: (typeof s.fee === 'number' && s.fee !== 0 && s.fee !== 8) ? 1 : 0,
        pop: (typeof s.pop === 'number' ? s.pop : 0),
        cov: (typeof s.originCoverType === 'number' ? s.originCoverType : 0)
    };
}

function nicoNeMapSongs(list){
    var out = [], i;
    for(i = 0; i < (list || []).length; i++) out.push(nicoNeSongOf(list[i]));
    return out;
}

function nicoNePlOf(p){
    p = p || {};
    return {
        id: p.id,
        name: p.name || '',
        coverImgUrl: p.coverImgUrl || '',
        trackCount: p.trackCount || 0,
        playCount: p.playCount || 0,
        creator: (p.creator && p.creator.nickname) || ''
    };
}

/* 行级快照：渲染那一刻就把「这一行是哪首歌」钉在行上（token -> 歌曲对象）。
   不靠下标、不靠裸 id、不靠全局快照——只要这一行还是当初画出来的那一行，点它就一定是那首歌。 */
var nicoNeTokGen = 0, nicoNeTokSeq = 0, nicoNeTokMap = Object.create(null);
function nicoNeTokPut(s){
    if(!s) return '';
    var t = 'n' + nicoNeTokGen + '_' + (++nicoNeTokSeq);
    nicoNeTokMap[t] = s;
    if(nicoNeTokSeq > 6000){ nicoNeTokGen++; nicoNeTokSeq = 0; nicoNeTokMap = Object.create(null); }
    return t;
}
function nicoNeTokGet(t){ return (t && nicoNeTokMap[t]) ? nicoNeTokMap[t] : null; }

function nicoNeRowSong(row){
    if(!row) return null;
    var tk = row.getAttribute('data-tok');
    if(tk){ var ts = nicoNeTokGet(tk); if(ts) return ts; }
    var sid = row.getAttribute('data-sid') || '';
    var src = row.getAttribute('data-src') || '';
    var pool = (nicoNeRenderSnap && nicoNeRenderSnap.length) ? nicoNeRenderSnap : nicoNeSongs;
    var i, s;
    if(sid){
        /* 先按平台 + id 精确命中：不同平台的数字 id 会撞车，只按 id 认就会「点 A 播 B」 */
        if(src){
            for(i = 0; i < pool.length; i++){
                s = pool[i];
                if(s && String(s.id) === sid && String(s.src || '') === src) return s;
            }
        }
        for(i = 0; i < pool.length; i++){
            s = pool[i];
            if(s && String(s.id) === sid && (!src || !s.src || String(s.src) === src)) return s;
        }
        return null;
    }
    var k = parseInt(row.getAttribute('data-k'), 10);
    if(!isFinite(k)) k = parseInt(row.getAttribute('data-i'), 10);
    s = (isFinite(k) && pool[k]) ? pool[k] : null;
    return s || null;
}
function nicoNeTrackSong(arr, row, ti){
    if(row){
        var tk0 = row.getAttribute('data-tk');
        if(tk0){ var t0 = nicoNeTokGet(tk0); if(t0) return t0; }
    }
    if(!arr) return null;
    var sid = row ? row.getAttribute('data-tsid') : '';
    if(sid){
        for(var i = 0; i < arr.length; i++){
            if(arr[i] && String(arr[i].id) === sid) return arr[i];
        }
    }
    return arr[ti] || null;
}
var nicoNeRenderSnap = [];
function nicoNeRenderSongs(){
    var h = [], i, s, sub, badge;
    nicoNeRenderSnap = nicoNeSongs.slice();
    for(i = 0; i < nicoNeSongs.length; i++){
        s = nicoNeSongs[i];
        sub = nicoNeEsc(s.artist);
        if(s.album) sub += ' · ' + nicoNeEsc(s.album);
        badge = (s.vip ? '<span class="nico-ne-vip">VIP</span>' : '')
            + ((s.cov === 2 || nicoNeBadName(s.name)) ? '<span class="nico-ne-alt">翻唱</span>' : '');
        h.push('<div class="nico-ne-row" data-i="' + i + '" data-k="' + i + '" data-tok="' + nicoNeTokPut(s) + '" data-src="' + nicoNeEsc(String(s.src || '')) + '" data-sid="' + nicoNeEsc(String(s.id || '')) + '">'
            + (s.pic ? '<img class="nico-ne-cv" src="' + nicoNeEsc(s.pic) + '" loading="lazy" alt="">' : '<div class="nico-ne-cv ph">♪</div>')
            + '<div class="nico-ne-main"><div class="nico-ne-t1"><span class="nico-ne-nm">' + nicoNeEsc(s.name) + '</span>' + badge + '</div>'
            + '<div class="nico-ne-t2"><svg class="nico-ne-mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"></path><circle cx="6.5" cy="18" r="2.2"></circle><circle cx="16.5" cy="16" r="2.2"></circle></svg><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + sub + '</span></div></div>'
            + '<div class="nico-ne-act">'
            + '<button class="nico-ne-rl" type="button" data-rl="' + i + '" title="重新读取这首歌的全曲音源">↻</button>'
            + '<button class="nico-ne-fav' + (nicoFavHas(s) >= 0 ? ' on' : '') + '" type="button" data-fav="' + i + '" title="' + (nicoFavHas(s) >= 0 ? '取消收藏' : '收藏这首歌') + '">' + (nicoFavHas(s) >= 0 ? '♥' : '♡') + '</button>'
            + '<button class="nico-ne-add' + (nicoNeAdded[s.id] ? ' added' : '') + '" type="button" data-add="' + i + '" title="' + (nicoNeAdded[s.id] ? '已在歌单里' : '播放并加入歌单') + '">' + (nicoNeAdded[s.id] ? '✓' : '＋') + '</button>'
            + '</div>'
            + (s.dur ? '<span class="nico-ne-dur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5v4.8l3 1.7"></path></svg>' + nicoNeTime(s.dur) + '</span>' : '')
            + '</div>');
    }
    return h.join('');
}

function nicoNePlBodyHtml(pid){
    var arr = nicoNePlTracks[pid];
    if(arr === undefined || arr === 'loading') return '<div class="nico-ne-more">读取中…</div>';
    if(!arr.length) return '<div class="nico-ne-more">这个歌单没有可读取的曲目</div>';
    var h = ['<div class="nico-ne-pl-act">'
        + '<button type="button" data-plact="play" data-pid="' + pid + '">播放前 10 首</button>'
        + '<button type="button" data-plact="add" data-pid="' + pid + '">加入前 10 首</button>'
        + '</div>'];
    var i, s;
    for(i = 0; i < arr.length; i++){
        s = arr[i];
        h.push('<div class="nico-ne-tr' + (nicoNeAdded[s.id] ? ' done' : '') + '" data-pid="' + pid + '" data-ti="' + i + '" data-tk="' + nicoNeTokPut(s) + '" data-tsid="' + nicoNeEsc(String(s.id || '')) + '">'
            + '<span class="idx">' + (i + 1) + '</span>'
            + '<span class="nm">' + nicoNeEsc(s.name) + (s.vip ? '<span class="nico-ne-vip">VIP</span>' : '') + '</span>'
            + (s.artist ? '<span class="ar">' + nicoNeEsc(s.artist) + '</span>' : '')
            + '<span class="ar" style="max-width:44px;text-align:right;">' + (s.dur ? nicoNeTime(s.dur) : '') + '</span>'
            + '<span class="nico-ne-rl" data-trl="' + pid + '|' + i + '" title="重新读取全曲">↻</span>'
            + '</div>');
    }
    if(arr.length >= 200) h.push('<div class="nico-ne-more">已显示前 200 首</div>');
    return h.join('');
}

function nicoNeRenderPls(){
    var h = [], i, p, pid, open, sub;
    for(i = 0; i < nicoNePls.length; i++){
        p = nicoNePls[i];
        pid = String(p.id);
        open = !!nicoNePlOpen[pid];
        sub = nicoNeEsc(p.creator || '网易云');
        sub += ' · ' + (p.trackCount || 0) + ' 首';
        if(p.playCount) sub += ' · ' + nicoNeCnt(p.playCount) + ' 播放';
        h.push('<div class="nico-ne-row nico-ne-pl-hd" data-pl="' + i + '">'
            + (p.coverImgUrl ? '<img class="nico-ne-cv" src="' + nicoNeEsc(nicoNePic(p.coverImgUrl, '96y96')) + '" loading="lazy" alt="">' : '<div class="nico-ne-cv ph">♫</div>')
            + '<div class="nico-ne-main"><div class="nico-ne-t1">' + nicoNeEsc(p.name) + '</div>'
            + '<div class="nico-ne-t2">' + sub + '</div></div>'
            + '<span class="nico-ne-t2" style="flex-shrink:0;">' + (open ? '收起' : '展开') + '</span>'
            + '</div>');
        if(open) h.push('<div class="nico-ne-pl-body">' + nicoNePlBodyHtml(pid) + '</div>');
    }
    return h.join('');
}

function nicoNeRepaintPls(){
    var foot = (nicoSrchTab === 'pl' && nicoNePls.length) ? nicoNeFootHtml('pl') : '';
    nicoNePaint(nicoNeRenderPls() + foot, true);
}

function nicoNeLoadTracks(pid){
    if(nicoNePlTracks[pid] !== undefined) return;
    nicoNePlTracks[pid] = 'loading';
    nicoNeJson('playlist/track/all?id=' + pid + '&limit=200&offset=0', 8000).then(function(j){
        var songs = (j && j.songs) || null;
        if(songs && songs.length){
            nicoNePlTracks[pid] = nicoNeMapSongs(songs).slice(0, 200);
            return true;
        }
        return nicoNeJson('playlist/detail?id=' + pid, 8000).then(function(d){
            var tr = (d && d.playlist && d.playlist.tracks) || [];
            nicoNePlTracks[pid] = nicoNeMapSongs(tr).slice(0, 200);
            return true;
        });
    }).catch(function(){
        nicoNePlTracks[pid] = [];
    }).then(function(){
        if(nicoNePlTracks[pid] === 'loading') nicoNePlTracks[pid] = [];
        if(nicoSrchTab === 'pl' && resDom.classList.contains('show')) nicoNeRepaintPls();
    });
}

function nicoNeTogglePl(pi){
    var p = nicoNePls[pi];
    if(!p) return;
    var pid = String(p.id);
    if(nicoNePlOpen[pid]){
        nicoNePlOpen[pid] = 0;
        nicoNeRepaintPls();
        return;
    }
    nicoNePlOpen[pid] = 1;
    nicoNeRepaintPls();
    if(nicoNePlTracks[pid] === undefined) nicoNeLoadTracks(pid);
}

function nicoNeUrl(id){
    var k = String(id);
    var m = nicoNeUrlMemo[k];
    if(m && (Date.now() - m.t) < 90000) return m.p;
    var p = nicoResolveByNeteaseId(id).then(function(u){
        if(u) nicoNeUrlMemo[k] = { t: Date.now(), p: Promise.resolve(u) };
        return u || '';
    }).catch(function(){ return ''; });
    return p;
}

/* v1.88.11：兜底按歌名搜时必须过强匹配，歌名/歌手对不上就返回空。
   以前这里直接取 hits[0]，一旦 id 直链失败就会把搜索里排第一的别的歌的音源拿来顶，
   于是「点 A 显示 A 的封面、放的却是 B」。 */
function nicoUrlPickSame(hits, name, artist){
    if(!hits || !hits.length) return null;
    var pick = null;
    try{ pick = muPickBestMatch(hits, name, artist || ''); }catch(e){ pick = null; }
    if(!pick || !pick.url) return null;
    try{ if(!muStrongMatch(pick, name, artist || '')) return null; }catch(e){}
    return pick;
}
function nicoUrlByName(s){
    if(!s || !s.name) return Promise.resolve('');
    return muResolveMulti(s.name, s.artist || '').then(function(hits){
        var pick = nicoUrlPickSame(hits, s.name, s.artist || '');
        return pick ? pick.url : '';
    }).catch(function(){ return ''; });
}
/* 重搜成功后必须丢掉这首歌的旧音频缓存，否则换了 url 还是播上一份（可能是别人的）音频 */
function nicoAuDrop(sid){
    sid = String(sid || '');
    if(!sid) return;
    try{ nicoAuMemFree(sid); }catch(e){}
    try{ delete nicoAuKnown[sid]; }catch(e){}
    try{ delete nicoAuIndex[sid]; }catch(e){}
    try{ nicoAuSaveIndex(); }catch(e){}
    try{ var i = nicoAuQ.indexOf(sid); if(i >= 0) nicoAuQ.splice(i, 1); }catch(e){}
    try{ delete nicoAuQueued[sid]; }catch(e){}
    try{ nicoIdbDel('audio', sid).catch(function(){}); }catch(e){}
}
function nicoNeUrlDeep(s){
    if(s && s.src === 'joox' && s.jid){
        /* 原唱源：现取 320k 整首直链（vkey 有寿命，所以不做长时间缓存） */
        return nicoJxUrl(s.jid, 6000).then(function(u){
            if(u) return u;
            return nicoUrlByName(s);
        }).catch(function(){ return ''; });
    }
    var _src = String((s && s.src) || '');
    var _rid = (s && (s.id !== undefined ? s.id : s.sid)) || '';
    var _neLike = (!_src || _src === 'netease' || _src === 'qijieya' || _src === 'meting');
    if(!_neLike){
        /* 非网易云源的 id 属于那家平台，绝不能拿去查网易云（会撞号命中另一首） */
        if(!_rid) return Promise.resolve(nicoUrlByName(s));
        return muFetch(MUSIC_API + '?types=url&source=' + encodeURIComponent(_src) + '&id=' + encodeURIComponent(String(_rid)) + '&br=320', 6000)
            .then(function(r){ return r.json(); })
            .then(function(j){
                var u = (j && j.url) || '';
                if(u) return u;
                return nicoUrlByName(s);
            })
            .catch(function(){ return nicoUrlByName(s); })
            .then(function(u){ return u || ''; });
    }
    return nicoNeUrl(_rid).then(function(u){
        if(u) return u;
        return nicoUrlByName(s);
    }).catch(function(){ return ''; });
}

function nicoNeFindDup(id, src){
    /* 同一首「歌」判定必须同时看平台：不同平台的 id 数字可能撞车，
       只按 id 匹配会把 A 当成 B 的旧项，直接沿用 B 的音源 —— 这是「点A播B」的元凶之一 */
    var wantSrc = String(src || 'netease');
    for(var i = 0; i < playlist.length; i++){
        var s = playlist[i];
        if(!s || !s.sid) continue;
        if(String(s.sid) !== String(id)) continue;
        if(String(s.src || 'netease') !== wantSrc) continue;
        return i;
    }
    return -1;
}

function nicoNeMarkAdded(id){
    if(!id) return;
    nicoNeAdded[id] = 1;
    if(!resDom) return;
    var nodes = resDom.querySelectorAll('[data-add]'), i, d, s;
    for(i = 0; i < nodes.length; i++){
        d = nodes[i].getAttribute('data-add');
        var tokA = nodes[i].getAttribute('data-tok');
        var pool = (nicoNeRenderSnap && nicoNeRenderSnap.length) ? nicoNeRenderSnap : nicoNeSongs;
        s = tokA ? nicoNeTokGet(tokA) : pool[parseInt(d, 10)];
        if(s && String(s.id) === String(id)){
            nodes[i].className = 'nico-ne-add added';
            nodes[i].textContent = '✓';
            nodes[i].title = '已在歌单里';
        }
    }
    var trs = resDom.querySelectorAll('.nico-ne-tr');
    for(i = 0; i < trs.length; i++){
        var pid = trs[i].getAttribute('data-pid');
        var ti = parseInt(trs[i].getAttribute('data-ti'), 10);
        var arr = nicoNePlTracks[pid];
        var tokT = trs[i].getAttribute('data-tk');
        var sT = tokT ? nicoNeTokGet(tokT) : (arr && arr[ti]);
        if(sT && String(sT.id) === String(id)) trs[i].className = 'nico-ne-tr done';
    }
}

var nicoNeCurSid = '';
/* 正在播放的那一行：不画深色边框，只轻微放大来区分（重渲染后靠 sid 重新认领） */
function nicoNeMarkCur(){
    try{
        var sid = String(nicoNeCurSid || (playlist[cIdx] && playlist[cIdx].sid) || '');
        var rows = panel.querySelectorAll('.nico-ne-row[data-sid]');
        for(var i = 0; i < rows.length; i++){
            var hit = !!sid && rows[i].getAttribute('data-sid') === sid;
            if(hit) rows[i].classList.add('nico-ne-cur');
            else rows[i].classList.remove('nico-ne-cur');
        }
    }catch(e){}
}
function nicoNePlayItem(s, rowEl, wantCache, ctxList){
    if(!s || !s.id) return;
    if(nicoNeBusy[s.id]) return;
    var nicoSeq = ++nicoPlaySeq;
    nicoNeBusy[s.id] = 1;
    var oldOp = rowEl ? rowEl.style.opacity : '';
    if(rowEl) rowEl.style.opacity = '.5';
    nicoNeUrlDeep(s).then(function(u){
        nicoNeBusy[s.id] = 0;
        if(rowEl) rowEl.style.opacity = oldOp;
        if(nicoSeq !== nicoPlaySeq) return;
        if(!u){
            nicoShowToast('这个音源拿不到，换一首试试');
            return;
        }
        var idx = nicoNeFindDup(s.id, s.src || 'netease');
        if(idx < 0){
            playlist.unshift({ name: s.name, artist: s.artist, url: u, sid: s.id, src: (s.src || 'netease'), jid: s.jid || '', dur: s.dur || 0, pic: s.pic || '' });
            idx = 0;
        }else{
            if(playlist[idx].url && playlist[idx].url !== u){ try{ nicoAuDrop(s.id); }catch(e){} }
            playlist[idx].url = u;
            playlist[idx].name = s.name;
            playlist[idx].artist = s.artist;
            if(!playlist[idx].dur && s.dur) playlist[idx].dur = s.dur;
            if(!playlist[idx].pic && s.pic) playlist[idx].pic = s.pic;
        }
        nicoCtx = 'res';
        nicoCtxList = null;
        if(ctxList && ctxList.length){ nicoCtx = 'pls'; nicoCtxList = ctxList; }
        nicoCtxSid = String(s.id || '');
        cIdx = idx;
        buildList();
        nicoSavePlaylist();
        loadP();
        try{ pPlay(); }catch(e){}
        nicoNeMarkAdded(s.id);
        nicoNeCurSid = String(s.id || '');
        nicoNeMarkCur();
        if(wantCache) nicoAuQueue(s.id, u, s.dur || 0, s.name);
    });
}

function nicoNeReloadItem(s, btn){
    if(!s || !s.id) return;
    if(nicoNeBusy[s.id]){ nicoShowToast('这首正在解析，稍等一下'); return; }
    var nicoSeq = ++nicoPlaySeq;
    nicoNeBusy[s.id] = 1;
    var oldCls = btn ? btn.className : '';
    if(btn){ btn.textContent = '…'; btn.className = oldCls + ' on'; }
    var t0 = Date.now();
    var idx = nicoNeFindDup(s.id, s.src || 'netease');
    var work = (s.src === 'joox' && s.jid)
        ? nicoJxUrl(s.jid, 6000).then(function(u){ return u ? { url: u, dur: 0 } : null; })
        : nicoForceResolveById(s);
    work.then(function(o){
        nicoNeBusy[s.id] = 0;
        if(btn){ btn.textContent = '↻'; btn.className = oldCls; }
        if(nicoSeq !== nicoPlaySeq) return;
        if(!o || !o.url){ nicoShowToast('重新读取没拿到「' + (s.name || '') + '」的音源，稍后再点一次'); return; }
        try{ nicoAuDrop(s.id); }catch(e){}
        var d = (o.dur && isFinite(o.dur)) ? Math.round(o.dur) : 0;
        if(idx < 0){
            playlist.unshift({ name: s.name, artist: s.artist || '', url: o.url, sid: s.id, src: (s.src || 'netease'), jid: s.jid || '', dur: d || s.dur || 0, pic: s.pic || '' });
            idx = 0;
        }else{
            playlist[idx].url = o.url;
            playlist[idx].name = s.name;
            playlist[idx].artist = s.artist || '';
            if(d) playlist[idx].dur = d;
            if(!playlist[idx].pic && s.pic) playlist[idx].pic = s.pic;
        }
        if(nicoCtx !== 'pls'){ nicoCtx = 'res'; nicoCtxList = null; }
        nicoCtxSid = String(s.id || '');
        cIdx = idx;
        buildList();
        nicoSavePlaylist();
        loadP();
        try{ pPlay(); }catch(e){}
        nicoNeMarkAdded(s.id);
        if(d && d < 60 && (s.dur || 0) > 90) nicoShowToast('只拿到约 ' + d + 's 的试听，已是当前可用的最长音源；稍后再点 ↻ 试试');
        else{
            nicoShowToast('已重新读取全曲（' + Math.round((Date.now() - t0) / 100) / 10 + 's）');
            nicoAuQueue(s.id, o.url, d || s.dur || 0, s.name);
        }
    }).catch(function(){
        nicoNeBusy[s.id] = 0;
        if(btn){ btn.textContent = '↻'; btn.className = oldCls; }
        nicoShowToast('重新读取失败，稍后再试');
    });
}

function nicoNeBatch(pid, autoplay){
    var arr = nicoNePlTracks[pid];
    if(!arr || !arr.length){ nicoShowToast('歌单还在读取，稍等一下'); return; }
    var list = arr.slice(0, 10);
    var batch = [], done = 0, fail = 0, i = 0;
    nicoShowToast('解析中 0/' + list.length);
    function worker(){
        if(i >= list.length) return Promise.resolve();
        var s = list[i++];
        return nicoNeUrlDeep(s).then(function(u){
            done++;
            if(u) batch.push({ name: s.name, artist: s.artist, url: u, sid: s.id, src: (s.src || 'netease'), jid: s.jid || '', dur: s.dur || 0, pic: s.pic || '' });
            else fail++;
            nicoShowToast('解析中 ' + done + '/' + list.length);
            return worker();
        });
    }
    var ps = [], k;
    for(k = 0; k < 3; k++) ps.push(worker());
    Promise.all(ps).then(function(){
        if(!batch.length){ nicoShowToast('这几首个音源都拿不到'); return; }
        var order = {};
        list.forEach(function(s, ix){ order[String(s.id)] = ix; });
        batch.sort(function(a, b){ return (order[String(a.sid)] || 0) - (order[String(b.sid)] || 0); });
        var base = playlist.length;
        batch.forEach(function(it){
            playlist.push(it);
            nicoNeMarkAdded(it.sid);
            nicoAuQueue(it.sid, it.url, it.dur || 0, it.name);
        });
        if(autoplay) cIdx = base;
        buildList();
        nicoSavePlaylist();
        if(autoplay){
            loadP();
            try{ pPlay(); }catch(e){}
        }
        nicoShowToast('已加入 ' + batch.length + ' 首' + (fail ? '（' + fail + ' 首无源）' : ''));
    });
}

var NICO_NE_PAGE = 30;
var nicoNePage = { kw: '', tab: 'song', offset: 0, raw: 0, total: 0, more: false, busy: false };
var nicoNeMemo = {}, nicoNeMemoN = 0;
function nicoNeMemoGet(k){
    var m = nicoNeMemo[k];
    if(m && (Date.now() - m.t) < 120000) return m;
    if(m) delete nicoNeMemo[k];
    return null;
}
function nicoNeMemoSet(k, raw, total){
    if(nicoNeMemoN > 40){ nicoNeMemo = {}; nicoNeMemoN = 0; }
    nicoNeMemo[k] = { t: Date.now(), list: raw, total: total || 0 };
    nicoNeMemoN++;
}
function nicoNeSearch(keyword, tab, offset, limit){
    offset = offset || 0;
    var lim = limit || NICO_NE_PAGE;
    var pg = nicoNePage;
    var path = 'cloudsearch?keywords=' + encodeURIComponent(keyword)
        + '&type=' + (tab === 'pl' ? 1000 : 1)
        + '&limit=' + lim + '&offset=' + offset;
    return nicoNeJson(path, 8000).then(function(j){
        if(!j) return null;
        var r = j.result || {};
        var total = tab === 'pl' ? (Number(r.playlistCount) || 0) : (Number(r.songCount) || 0);
        if(offset === 0) pg.total = total;
        var list = tab === 'pl' ? (r.playlists || []) : (r.songs || []);
        pg.raw = offset + list.length;
        if(list.length < lim) pg.more = false;
        return list;
    });
}
function nicoNeFootHtml(tab){
    var got = (tab === 'pl') ? nicoNePls.length : nicoNeSongs.length;
    var tot = nicoNePage.total || 0;
    var cnt = '<span>已显示 ' + got + (tot ? ' / 共 ' + tot : '') + (tab === 'pl' ? ' 个歌单' : ' 首') + '</span>';
    if(nicoNePage.more) return '<div class="nico-ne-more nico-ne-more-btn" data-more="1">加载更多</div><div class="nico-ne-more">' + cnt + '</div>';
    return '<div class="nico-ne-more">' + cnt + '（已全部）</div>';
}

function nicoNeKwNow(){
    var kw = "";
    try{ kw = (sIn && sIn.value) ? sIn.value : ""; }catch(e){}
    kw = String(kw || "").trim();
    if(!kw){ try{ kw = (nicoNePage && nicoNePage.kw) || ""; }catch(e){} }
    return kw;
}
function nicoFavPaint(){
    if(!resDom) return;
    nicoFavView = true;
    nicoPg = 'fav';
    try{ nicoPgTabs(); }catch(e){}
    nicoNeSongs = nicoFavs.slice();
    nicoNePls = [];
    nicoNePaint(nicoFavs.length ? nicoNeRenderSongs() : '<div class="nico-ne-empty">还没有收藏，点列表里的 ♡ 收起来</div>');
    resDom.classList.add('show');
    nicoNeHint('收藏 ' + nicoFavs.length + ' 首');
    try{ nicoLstHdPaint(); }catch(e){}
}
function nicoFavExit(){
    nicoFavView = false;
    nicoPg = 'song';
    try{ nicoPgTabs(); }catch(e){}
    nicoNeSongs = nicoFavBackup ? nicoFavBackup.slice() : [];
    nicoFavBackup = null;
    if(nicoNeSongs.length) nicoNePaint(nicoNeRenderSongs());
    else nicoNeCollapse(true);
    nicoNeHint(nicoSrchTab === 'pl' ? '搜歌单' : '网易云搜索');
    try{ nicoLstHdPaint(); }catch(e){}
}
function nicoNeHeadHtml(){
    return "";
    var pg = {};
    try{ pg = nicoNePage || {}; }catch(e){}
    var tab = (typeof nicoSrchTab === "string") ? nicoSrchTab : "song";
    var n = (tab === "pl") ? ((nicoNePls && nicoNePls.length) || 0) : ((nicoNeSongs && nicoNeSongs.length) || 0);
    var tot = Number(pg.total) || 0;
    if(!n && !tot && !nicoFavView) return "";
    if(nicoFavView) n = nicoFavs.length;
    var kwTxt = nicoFavView ? '我的收藏' : (nicoNeKwNow() || '搜索结果');
    var icoS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.6-3.6"/></svg>';
    var icoH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.4c-.3 0-.6-.1-.8-.3C6.8 16.5 3.5 13.2 3.5 9.4A4.6 4.6 0 0 1 8.1 4.8c1.5 0 2.9.7 3.9 1.9 1-1.2 2.4-1.9 3.9-1.9a4.6 4.6 0 0 1 4.6 4.6c0 3.8-3.3 7.1-7.7 10.7-.2.2-.5.3-.8.3Z"></path></svg>';
    var icoL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16"></path><path d="M4 12h11"></path><path d="M4 17h7"></path></svg>';
    return "<div class=\"nico-ne-top\">"
        + "<span class=\"nico-ne-top-pill\">" + (nicoFavView ? icoH : icoS) + "<span class=\"nico-ne-top-kw\">" + nicoNeEsc(kwTxt) + "</span></span>"
        + "<button class=\"nico-ne-top-ico" + (nicoFavView ? " on" : "") + "\" type=\"button\" data-favview=\"1\" title=\"我的收藏（" + nicoFavs.length + " 首）\">" + icoH + "</button>"
        + "<button class=\"nico-ne-top-ico\" type=\"button\" data-neclose=\"1\" title=\"收起搜索结果\">" + icoL + "</button>"
        + "</div>";
}

/* ===== v1.61.0 歌曲 / 歌单 / 收藏 三页滑页 ===== */
var nicoPg = 'song';
var nicoPgStore = { song: null, pl: null };
var nicoPgKw = '';
var nicoPgBusyPl = false;
var nicoPgOrder = ['song', 'pl'];

function nicoPgClone(o){ try{ return JSON.parse(JSON.stringify(o)); }catch(e){ return o; } }
function nicoPgReady(pg){ return !!nicoPgStore[pg]; }

function nicoPgStash(tab){
    try{
        if(tab === 'pl') nicoPgStore.pl = { pls: (nicoNePls || []).slice(), page: nicoPgClone(nicoNePage) };
        else nicoPgStore.song = { songs: (nicoNeSongs || []).slice(), page: nicoPgClone(nicoNePage) };
    }catch(e){}
}

function nicoPgReset(kw){
    nicoPgKw = kw || '';
    nicoPgStore = { song: null, pl: null };
    nicoPgBusyPl = false;
    nicoPg = 'song';
    nicoSrchTab = 'song';
    try{ nicoPgTabs(); }catch(e){}
}

function nicoPgSync(pg){
    var st = nicoPgStore[pg];
    if(pg === 'pl'){
        nicoSrchTab = 'pl';
        nicoNePls = st ? st.pls.slice() : [];
        nicoNePage = st ? nicoPgClone(st.page) : { kw: nicoPgKw, tab: 'pl', offset: 0, raw: 0, total: 0, more: false, busy: false };
    }else{
        nicoSrchTab = 'song';
        nicoNeSongs = st ? st.songs.slice() : [];
        nicoNePage = st ? nicoPgClone(st.page) : { kw: nicoPgKw, tab: 'song', offset: 0, raw: 0, total: 0, more: false, busy: false };
    }
}

function nicoPgPaint(){
    if(!resDom) return;
    if(nicoPg === 'fav'){
        nicoNeSongs = (nicoFavs || []).slice();
        nicoNePaint(nicoFavs.length ? nicoNeRenderSongs() : '<div class="nico-ne-empty">还没有收藏，点列表里的 ♡ 收起来</div>');
    }else if(nicoPg === 'pl'){
        nicoPgSync('pl');
        nicoNePaint(nicoNePls.length ? (nicoNeRenderPls() + nicoNeFootHtml('pl')) : '<div class="nico-ne-empty">还没有歌单结果</div>');
    }else{
        nicoPgSync('song');
        nicoNePaint(nicoNeSongs.length ? (nicoNeRenderSongs() + nicoNeFootHtml('song')) : '<div class="nico-ne-empty">还没有搜索结果</div>');
    }
    resDom.classList.add('show');
    nicoPgTabs();
}

function nicoPgTabs(){
    var all = document.querySelectorAll('#nico-mu-tabs .nico-m-tab'), i;
    for(i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i].getAttribute('data-tab') === nicoPg);
    try{
        var dw = document.getElementById('nico-pg-dots');
        if(dw){
            var ds = dw.children, idx = nicoPgOrder.indexOf(nicoPg);
            if(idx < 0) idx = 0;
            for(i = 0; i < ds.length; i++) ds[i].classList.toggle('on', i === idx);
        }
    }catch(e){}
}

function nicoPgAnim(dir){
    if(!resDom || !dir) return;
    resDom.classList.remove('nico-pg-l', 'nico-pg-r');
    void resDom.offsetWidth;
    resDom.classList.add(dir > 0 ? 'nico-pg-l' : 'nico-pg-r');
    setTimeout(function(){ try{ resDom.classList.remove('nico-pg-l', 'nico-pg-r'); }catch(e){} }, 280);
}

function nicoPgGo(pg, dir){
    if(!pg) return;
    if(pg !== nicoPg){
        nicoPg = pg;
        nicoFavView = (pg === 'fav');
        nicoPgPaint();
        nicoPgAnim(typeof dir === 'number' ? dir : 0);
        if(resDom) resDom.scrollTop = 0;
        nicoNeHint(pg === 'pl' ? '歌单' : (pg === 'fav' ? '我的收藏' : '歌曲'));
    }
    if(pg !== 'fav' && nicoPgKw && !nicoPgReady(pg)){
        if(pg === 'pl') nicoPgSearchPl(nicoPgKw);
    }
    try{ nicoLstHdPaint(); }catch(e){}
}

function nicoPgSearchPl(kw){
    if(!kw || nicoPgBusyPl || nicoPgStore.pl) return;
    nicoPgBusyPl = true;
    nicoNeSearch(kw, 'pl', 0, NICO_NE_PAGE).then(function(list){
        nicoPgBusyPl = false;
        if(!list || !list.length){
            nicoPgStore.pl = { pls: [], page: { kw: kw, tab: 'pl', offset: 0, raw: 0, total: 0, more: false, busy: false } };
        }else{
            nicoPgStore.pl = { pls: list.map(nicoNePlOf), page: { kw: kw, tab: 'pl', offset: list.length, raw: list.length, total: 0, more: list.length >= NICO_NE_PAGE, busy: false } };
        }
        if(nicoPg === 'pl') nicoPgPaint();
    }).catch(function(){ nicoPgBusyPl = false; });
}

function nicoPgStep(d){
    var i = nicoPgOrder.indexOf(nicoPg);
    if(i < 0) i = 0;
    var j = i + d;
    if(j < 0 || j >= nicoPgOrder.length) return;
    nicoPgGo(nicoPgOrder[j], d);
}

function nicoPgBindSwipe(){
    if(!resDom || resDom.__nicoSwipe) return;
    resDom.__nicoSwipe = 1;
    var sx = 0, sy = 0;
    resDom.addEventListener('touchstart', function(e){
        if(e.touches.length !== 1) return;
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    resDom.addEventListener('touchend', function(e){
        var t = e.changedTouches && e.changedTouches[0];
        if(!t) return;
        var dx = t.clientX - sx, dy = t.clientY - sy;
        if(Math.abs(dx) < 54) return;
        if(Math.abs(dx) < Math.abs(dy) * 1.5) return;
        nicoPgStep(dx < 0 ? 1 : -1);
    }, { passive: true });
}
try{ nicoPgBindSwipe(); }catch(e){}

function nicoPgToggleFav(){
    try{ nicoLstGo('fav'); }catch(e){}
}

function nicoNePaint(body, keepScroll){
    if(!resDom) return;
    var st = keepScroll ? resDom.scrollTop : 0;
    resDom.innerHTML = nicoNeHeadHtml() + (body || "");
    resDom.scrollTop = st;
    resDom.classList.add("show");
    try{ nicoNeMarkCur(); }catch(e){}
}
function nicoNeBadName(x){
    return /翻唱|翻自|cover|伴奏|纯音乐|instrumental|karaoke|remix|现场|片段|剪辑|加速|降调|铃声|盗版|ai翻|钢琴|吉他|演奏|女声|男声|童声|dj|原唱|游戏|关卡|8bit|电音|翻奏|改编|串烧|合集/i.test(String(x || ''));
}
function nicoNeDedup(arr){
    var seen = {}, out = [], i, s, k;
    for(i = 0; i < (arr || []).length; i++){
        s = arr[i];
        if(!s || !s.id) continue;
        k = String(s.id);
        if(seen[k]) continue;
        seen[k] = 1;
        out.push(s);
    }
    return out;
}
/* 版本标记判定：歌名/专辑里写了翻唱、伴奏、纯音乐、钢琴版这些，就不是原唱，
   排序时要明确压到原唱后面。括号里的内容单独看，避免《钢琴课》这类正经歌名被误伤。 */
function nicoNeBrText(x){
    var out = [], re = /[（(\[【]([^）)\]】]*)[）)\]】]/g, m, v = String(x || '');
    while((m = re.exec(v))){ if(m[1]) out.push(m[1]); }
    return out.join(' ');
}
function nicoNeIsCover(name, artist, album, cov){
    if(cov === 2) return true;
    if(cov === 1) return false;
    var nm = String(name || ''), al = String(album || ''), ar = String(artist || '');
    var br = (nicoNeBrText(nm) + ' ' + nicoNeBrText(al)).toLowerCase();
    var soft = (nm + ' ' + al).toLowerCase() + ' ' + br;
    var hard = (nm + ' ' + al + ' ' + ar).toLowerCase();
    if(/翻唱|翻自|cover|karaoke|instrumental|纯音乐|伴奏|翻奏|ai翻|盗版|铃声|串烧|合集|清唱|哼唱|remix|acoustic/.test(hard)) return true;
    if(/(女声|男声|童声|钢琴|吉他|演奏|dj|加速|降调|升调|片段|剪辑|改编|电音|8bit)[^，,]{0,4}版/.test(soft)) return true;
    if(/(女声|男声|童声|钢琴|吉他|演奏|dj|加速|降调|升调|片段|剪辑|改编|电音|8bit)/.test(br)) return true;
    return false;
}
function nicoNeIsAltTake(name, album){
    var t = (String(name || '') + ' ' + String(album || '') + ' ' + nicoNeBrText(name) + ' ' + nicoNeBrText(album)).toLowerCase();
    return /live|现场|试听|演唱会/.test(t);
}
function nicoNeScore(s, nk){
    var nn = nicoJxKey(s.name), an = nicoNormTitle(s.artist), sc = 0;
    var nmRaw = String(s.name || '');
    var dirty = nicoJxDirty(nmRaw);
    /* 翻唱版即使与歌名一字不差，也不能和原唱同分——这是之前搜索结果全是翻唱的根因：
       nicoJxKey 会把「（翻唱）」这类括号整段删掉，于是翻唱拿到和原唱一样的 exact 命中分。 */
    var cover = nicoNeIsCover(s.name, s.artist, s.album, s.cov);
    var alt = nicoNeIsAltTake(s.name, s.album);
    var exact = !!(nk && nn && nn === nk);
    var like = !!(nk && !exact && nicoJxLike(nn, nk));
    if(exact) sc += (cover ? 360 : 1000);
    else if(like) sc += (cover ? 120 : 320);
    if(nk && an && an.indexOf(nk) >= 0) sc += 80;
    var pop = Number(s.pop) || 0;
    sc += (pop > 100 ? 100 : pop) * 2;
    if(s.cov === 1) sc += 140;
    if(cover) sc -= 430;
    if(alt) sc -= 110;
    if(dirty) sc -= 100;
    /* 原唱源：曲库里排第一且不带任何版本标记的那条就是原唱，压过各平台翻唱 */
    if(s.src === 'joox'){
        var jx = (typeof s.jxIdx === 'number') ? s.jxIdx : 0;
        sc += 300;
        if(jx === 0 && !dirty) sc += 300;
        if(cover) sc -= 200;
    }
    if(nk && !exact && !like && an.indexOf(nk) < 0) sc -= 520;
    return sc;
}
function nicoNeRank(arr, kw){
    var out = nicoNeDedup(arr), nk = nicoJxKey(kw), i, scored = [], res = [];
    if(!nk) return out;
    for(i = 0; i < out.length; i++) scored.push({ it: out[i], sc: nicoNeScore(out[i], nk), i: i });
    scored.sort(function(a, b){ return (b.sc - a.sc) || (a.i - b.i); });
    for(i = 0; i < scored.length; i++) res.push(scored[i].it);
    return res;
}
function nicoNeCollapse(silent){
    try{
        if(resDom){
            resDom.innerHTML = "";
            resDom.classList.remove("show");
            resDom.scrollTop = 0;
        }
        nicoNeSongs = []; nicoNePls = [];
        nicoFavView = false; nicoFavBackup = null;
        nicoPg = 'song'; nicoPgStore = { song: null, pl: null };
        try{ nicoPgTabs(); }catch(e){}
        nicoNePlTracks = {}; nicoNePlOpen = {};
        nicoNePage = { kw: "", tab: (typeof nicoSrchTab === "string" ? nicoSrchTab : "song"), offset: 0, raw: 0, total: 0, more: false, busy: false };
        try{ muAbortAll(); }catch(e){}
        var cur = (typeof playlist !== "undefined" && playlist[cIdx]) ? playlist[cIdx] : null;
        if(titD) titD.textContent = cur ? (cur.name + (cur.artist ? " - " + cur.artist : "")) : "歌单为空";
        nicoNeHint(nicoSrchTab === "pl" ? "搜歌单" : "网易云搜索");
    }catch(e){}
    if(!silent){ try{ nicoShowToast("已收起搜索结果"); }catch(e){} }
}

function nicoNeHint(txt){
    var el = document.getElementById('nico-mu-hint');
    if(el) el.textContent = txt;
}

function nicoNeFallback(q, art, why){
    nicoNeHint('多引擎模式');
    nicoShowToast(why + '，已切回多引擎搜索');
    doSearchLegacy(q, art || (aIn ? (aIn.value || '').trim() : ''));
}

function nicoNeSearchRun(){
    var q = (sIn.value || '').trim();
    nicoFavView = false; nicoFavBackup = null;
    if(!q) return;
    try{ nicoPgReset(q); }catch(e){}
    setTimeout(function(){ try{ if(nicoPgKw && !nicoPgReady('pl')) nicoPgSearchPl(nicoPgKw); }catch(e){} }, 80);
    var tab = nicoSrchTab;
    var art = '';
    var kw = q;
    muAbortAll();
    var myTicket = ++muSearchTicket;
    muLastQuery = { name: q, artist: art };
    nicoNePage = { kw: kw, tab: tab, offset: 0, raw: 0, total: 0, more: true, busy: false };
    nicoNeSongs = []; nicoNePls = []; nicoNePlTracks = {}; nicoNePlOpen = {};
    if(resDom){
        resDom.innerHTML = '<div class="nico-ne-skel">正在搜索「' + nicoNeEsc(kw) + '」…</div>';
        resDom.classList.add('show');
        resDom.scrollTop = 0;
    }
    sBtn.disabled = true; sBtn.textContent = '…';
    var mk = tab + '|' + kw;
    var hit = nicoNeMemoGet(mk);
    if(hit){
        nicoNePage.total = hit.total || 0;
        nicoNePage.more = hit.total ? hit.list.length < hit.total : hit.list.length >= NICO_NE_PAGE;
        nicoNeRenderList(hit.list, tab, kw);
        sBtn.disabled = false; sBtn.textContent = '搜索';
        /* 缓存命中也补一次原唱源，否则同一关键词搜第二次会"丢掉"原唱 */
        if(tab === 'song') nicoNeJxMerge(kw, myTicket, !hit.list.length);
        return;
    }
    nicoNeSearch(kw, tab, 0, NICO_NE_PAGE).then(function(list){
        if(myTicket !== muSearchTicket) return;
        sBtn.disabled = false; sBtn.textContent = '搜索';
        if(list === null){ nicoNeFallback(q, art, '网易云接口无响应'); return; }
        if(!list.length){
            if(tab === 'song'){
                /* v1.49.0：网易云查不到（版权缺失）时先问原唱源，别急着报"没搜到" */
                nicoNePage.total = 0; nicoNePage.raw = 0; nicoNePage.more = false;
                nicoNeJxMerge(kw, myTicket, true);
                return;
            }
            resDom.innerHTML = '<div class="nico-m-res-it"><span class="nico-m-res-name">没搜到「' + nicoNeEsc(kw) + '」</span></div>';
            resDom.classList.add('show');
            return;
        }
        nicoNeMemoSet(mk, list, nicoNePage.total);
        nicoNeRenderList(list, tab, kw);
        if(tab === 'song') nicoNeJxMerge(kw, myTicket, false);
    }).catch(function(){
        if(myTicket !== muSearchTicket) return;
        sBtn.disabled = false; sBtn.textContent = '搜索';
        nicoNeFallback(q, art, '网易云接口连不上');
    });
}
/* v1.49.0：把原唱源的条目并进当前列表并重排（原唱在 nicoNeScore 里已加权）
   emptyOnly=true 表示网易云一条都没给，这次合并决定"搜不到"还是"有结果" */
function nicoNeJxMerge(kw, ticket, emptyOnly){
    nicoJxSearch(kw).then(function(jx){
        if(ticket !== undefined && ticket !== muSearchTicket) return;
        var add = nicoJxTop(nicoJxFilter(jx, kw), 3);
        if(!add.length){
            if(!nicoNeSongs.length){
                if(resDom){
                    resDom.innerHTML = '<div class="nico-m-res-it"><span class="nico-m-res-name">没搜到「' + nicoNeEsc(kw) + '」</span></div>';
                    resDom.classList.add('show');
                }
            }
            return;
        }
        var allCover = true, ci;
        for(ci = 0; ci < (nicoNeSongs || []).length; ci++){
            if(!nicoNeIsCover(nicoNeSongs[ci].name, nicoNeSongs[ci].artist, nicoNeSongs[ci].album, nicoNeSongs[ci].cov)){ allCover = false; break; }
        }
        nicoNeSongs = nicoNeRank(nicoNeSongs.concat(add), kw);
        /* 网易云整页都是翻唱时，不能只靠分数——直接把外站原唱提到列表最前 */
        if(allCover && nicoNeSongs.length){
            var jxHead = [], jxRest = [], ji;
            for(ji = 0; ji < nicoNeSongs.length; ji++) (nicoNeSongs[ji].src === 'joox' ? jxHead : jxRest).push(nicoNeSongs[ji]);
            if(jxHead.length) nicoNeSongs = jxHead.concat(jxRest);
        }
        if(emptyOnly){ nicoNePage.total = 0; nicoNePage.more = false; }
        nicoNePaint(nicoNeRenderSongs() + nicoNeFootHtml('song'), true);
        nicoNeHint('网易云 + 原唱源');
    });
}
function nicoNeRenderList(list, tab, kw){
    if(tab === 'pl'){
        nicoNePls = list.map(nicoNePlOf);
        if(!nicoNePage.raw) nicoNePage.raw = list.length;
        nicoNePage.offset = nicoNePage.raw;
        if(nicoNePage.total && nicoNePls.length >= nicoNePage.total) nicoNePage.more = false;
        nicoNePaint(nicoNeRenderPls() + nicoNeFootHtml('pl'));
        nicoPgStash('pl');
    }else{
        nicoNeSongs = nicoNeRank(list.map(nicoNeSongOf), kw);
        if(!nicoNePage.raw) nicoNePage.raw = list.length;
        nicoNePage.offset = nicoNePage.raw;
        if(nicoNePage.total && nicoNeSongs.length >= nicoNePage.total) nicoNePage.more = false;
        nicoNePaint(nicoNeRenderSongs() + nicoNeFootHtml('song'));
        nicoPgStash('song');
    }
    if(nicoNePage.offset <= NICO_NE_PAGE){ try{ resDom.scrollTop = 0; }catch(e){} }
    nicoNeHint(tab === 'pl' ? '网易云歌单' : '网易云单曲');
}
function nicoNeLoadMore(){
    if(nicoNePage.busy || !nicoNePage.more) return;
    var tab = nicoNePage.tab, kw = nicoNePage.kw;
    if(!kw) return;
    nicoNePage.busy = true;
    var got = nicoNePage.raw || ((tab === 'pl') ? nicoNePls.length : nicoNeSongs.length);
    var btn = resDom.querySelector('[data-more]');
    if(btn){ btn.classList.add('on'); btn.textContent = '加载中…'; }
    var myTicket = muSearchTicket;
    nicoNeSearch(kw, tab, got, NICO_NE_PAGE).then(function(list){
        nicoNePage.busy = false;
        if(myTicket !== muSearchTicket) return;
        if(!list){ nicoShowToast('加载更多失败，稍后再点一次'); if(btn){ btn.classList.remove('on'); btn.textContent = '加载更多'; } return; }
        if(list.length < NICO_NE_PAGE) nicoNePage.more = false;
        nicoNePage.raw = got + list.length;
        if(tab === 'pl'){
            nicoNePls = nicoNePls.concat(list.map(nicoNePlOf));
            nicoNePage.offset = nicoNePage.raw;
            if(nicoNePage.total && nicoNePls.length >= nicoNePage.total) nicoNePage.more = false;
            nicoNePaint(nicoNeRenderPls() + nicoNeFootHtml('pl'), true);
            nicoPgStash('pl');
        }else{
            nicoNeSongs = nicoNeDedup(nicoNeSongs.concat(list.map(nicoNeSongOf)));
            nicoNePage.offset = nicoNePage.raw;
            if(nicoNePage.total && nicoNeSongs.length >= nicoNePage.total) nicoNePage.more = false;
            nicoNePaint(nicoNeRenderSongs() + nicoNeFootHtml('song'), true);
            nicoPgStash('song');
        }
    }).catch(function(){
        nicoNePage.busy = false;
        nicoShowToast('加载更多失败，稍后再点一次');
        if(btn){ btn.classList.remove('on'); btn.textContent = '加载更多'; }
    });
}

var nicoNeTabs = document.getElementById('nico-mu-tabs');
if(nicoNeTabs) nicoNeTabs.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('.nico-m-tab') : null;
    if(!b) return;
    var tab = b.getAttribute('data-tab');
    if(!tab || tab === nicoPg) return;
    nicoPgGo(tab);
    return;
    var all = nicoNeTabs.querySelectorAll('.nico-m-tab'), i;
    for(i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i] === b);
    nicoNeHint(tab === 'pl' ? '搜歌单' : '网易云搜索');
    if((sIn.value || '').trim()) nicoNeSearchRun();
});

if(resDom) resDom.addEventListener('click', function(e){
    var t = e.target;
    if(!t || !t.closest) return;
    var fvBtn = t.closest('[data-favview]');
    if(fvBtn){
        e.stopPropagation();
        e.preventDefault();
        if(nicoFavView){ nicoFavExit(); }
        else{ nicoFavBackup = (nicoNeSongs || []).slice(); nicoFavPaint(); }
        return;
    }
    var closeBtn = t.closest('[data-neclose]');
    if(closeBtn){ e.stopPropagation(); e.preventDefault(); nicoNeCollapse(); return; }
    var moreBtn = t.closest('[data-more]');
    if(moreBtn){
        e.stopPropagation();
        e.preventDefault();
        nicoNeLoadMore();
        return;
    }
    var plAct = t.closest('[data-plact]');
    if(plAct){
        e.stopPropagation();
        nicoNeBatch(plAct.getAttribute('data-pid'), plAct.getAttribute('data-plact') === 'play');
        return;
    }
    var rlBtn = t.closest('.nico-ne-rl');
    if(rlBtn){
        e.stopPropagation();
        var rAttr = rlBtn.getAttribute('data-rl');
        var sRl = null;
        if(rAttr !== null){ sRl = nicoNeRowSong(rlBtn.closest('.nico-ne-row')); }
        else{
            var trl = rlBtn.getAttribute('data-trl') || '';
            var pp = trl.split('|');
            var arrRl = nicoNePlTracks[pp[0]] || [];
            sRl = nicoNeTrackSong(arrRl, rlBtn.closest('.nico-ne-tr'), parseInt(pp[1], 10));
        }
        if(sRl) nicoNeReloadItem(sRl, rlBtn);
        return;
    }
    var favBtn = t.closest('.nico-ne-fav');
    if(favBtn){
        e.stopPropagation();
        var fSong = nicoNeRowSong(favBtn.closest('.nico-ne-row'));
        if(fSong){
            nicoFavToggle(fSong);
            var fOn = nicoFavHas(fSong) >= 0;
            favBtn.className = 'nico-ne-fav' + (fOn ? ' on' : '');
            favBtn.textContent = fOn ? '♥' : '♡';
            favBtn.title = fOn ? '取消收藏' : '收藏这首歌';
            if(nicoFavView){
                nicoFavPaint();
            }
        }
        return;
    }
    var addBtn = t.closest('.nico-ne-add');
    if(addBtn){
        e.stopPropagation();
        var s = addBtn.getAttribute('data-add') === null ? null : nicoNeRowSong(addBtn.closest('.nico-ne-row'));
        if(s) nicoNePlayItem(s, addBtn.closest('.nico-ne-row'), true);
        return;
    }
    var plHd = t.closest('.nico-ne-pl-hd');
    if(plHd){
        nicoNeTogglePl(parseInt(plHd.getAttribute('data-pl'), 10));
        return;
    }
    var tr = t.closest('.nico-ne-tr');
    if(tr){
        var pid = tr.getAttribute('data-pid');
        var ti = parseInt(tr.getAttribute('data-ti'), 10);
        var arr = nicoNePlTracks[pid] || [];
        var ts = nicoNeTrackSong(arr, tr, ti);
        if(ts) nicoNePlayItem(ts, tr, false, arr);
        return;
    }
    var row = t.closest('.nico-ne-row');
    if(row && row.getAttribute('data-i') !== null){
        var song = nicoNeRowSong(row);
        if(song) nicoNePlayItem(song, row);
    }
});

var NICO_ID_API=NICO_NCM_API;

var NICO_NCM_API_DEFAULT = NICO_NCM_API;
var NICO_ID_API_DEFAULT  = NICO_ID_API;
function nicoApiNorm(u){
    u = String(u || '').trim();
    if(!u) return '';
    if(!/^https?:\/\//i.test(u)) u = 'https://' + u;
    if(u.charAt(u.length - 1) !== '/') u += '/';
    return u;
}
function nicoApiSaved(k){ try{ return nicoApiNorm(localStorage.getItem(k) || ''); }catch(e){ return ''; } }
function nicoApiApply(){
    var m = nicoApiSaved('nico-api-music');
    var i = nicoApiSaved('nico-api-id');
    NICO_NCM_API = m || NICO_NCM_API_DEFAULT;
    NICO_ID_API  = i || (m || NICO_ID_API_DEFAULT);
    try{ muNcmUrlMemo = {}; }catch(e){}
}
nicoApiApply();

function nicoApiProbe(kind, cb){
    var base = (kind === 'id') ? NICO_ID_API : NICO_NCM_API;
    var url = (kind === 'id') ? (base + NICO_ID_MATCH_API) : (base + 'search?keywords=nico&limit=1&type=1');
    var ac = new AbortController();
    var tm = setTimeout(function(){ try{ ac.abort(); }catch(e){} }, 6500);
    var opt = (kind === 'id') ? {method:'OPTIONS', signal:ac.signal} : {signal:ac.signal};
    fetch(url, opt).then(function(r){
        clearTimeout(tm);
        if(kind === 'id') return cb(r.ok || r.status === 405 || r.status === 204, '识曲接口 ' + (r.ok ? '可连' : 'HTTP ' + r.status));
        if(!r.ok) return cb(false, '音乐接口 HTTP ' + r.status);
        return r.json().then(function(j){
            cb(true, (j && (j.code === 200 || j.result)) ? '音乐接口可连' : '音乐接口有响应');
        }).catch(function(){ cb(true, '音乐接口有响应（非 JSON）'); });
    }).catch(function(e){
        clearTimeout(tm);
        cb(false, '接口连不上（' + ((e && e.name) || '网络错误') + '）');
    });
}
var NICO_ID_SECS=12;
var NICO_ID_MATCH_API='audio/match';
var nicoIdBusy=false, nicoIdMode='player';
var nicoIdTicket=0, nicoIdCanceled=false, nicoIdCtl=null;
var NICO_ID_CANCELED={canceled:true};
var nicoIdRecTimer=null, nicoIdStream=null, nicoIdRec=null, nicoIdCtx=null;
var nicoIdWatchdog=null;
var idBtn=panel.querySelector('#nico-mu-id-btn');
var idSrcBtn=panel.querySelector('#nico-mu-id-src');
var idSt=document.getElementById('nico-mu-id-status');
if(idSt) idSt.textContent='';

function nicoIdArmWatchdog(){
    if(nicoIdWatchdog){ clearTimeout(nicoIdWatchdog); nicoIdWatchdog=null; }
    nicoIdWatchdog=setTimeout(function(){
        nicoIdWatchdog=null;
        if(!nicoIdBusy) return;
        try{ muAbortAll(); }catch(e){}
        try{ nicoIdCleanup(); }catch(e){}
        nicoIdSetBusy(false,'听歌识曲');
        nicoIdStatus('识别超时，请重新点击');
        try{ nicoShowToast('识别超时，请重试'); }catch(e){}
    },40000);
}
function nicoIdSetBusy(b, txt){
    nicoIdBusy=b;
    if(b){ nicoIdArmWatchdog(); }
    else if(nicoIdWatchdog){ clearTimeout(nicoIdWatchdog); nicoIdWatchdog=null; }
    /* 识别期间按钮不禁用，直接变成「取消」——再点一下就能中止这次识别 */
    if(idBtn){
        idBtn.disabled=false;
        idBtn.textContent = b ? '取消' : (txt || '听歌识曲');
        idBtn.title = b ? '取消这次识别' : '识别当前正在播放的歌曲，识别后自动搜索并播放原唱';
        try{ idBtn.classList.toggle('nico-id-cancel', !!b); }catch(e){}
    }
    if(idSrcBtn) idSrcBtn.disabled=b;
}
function nicoIdStatus(t){ if(idSt) idSt.textContent=t; }
function nicoIdCleanup(){
    if(nicoIdRecTimer){ clearTimeout(nicoIdRecTimer); nicoIdRecTimer=null; }
    if(nicoIdRec){ try{ if(nicoIdRec.state!=='inactive') nicoIdRec.stop(); }catch(e){} nicoIdRec=null; }
    if(nicoIdStream){ try{ nicoIdStream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){} nicoIdStream=null; }
    if(nicoIdCtx){ try{ nicoIdCtx.close(); }catch(e){} nicoIdCtx=null; }
}
/* 取消这次识别：停录音、掐掉在飞的识别与搜歌请求、按钮复原。
   ticket 一变，链上所有还没回来的 then 全部作废，不会等会儿又自己播起来 */
function nicoIdCancel(silent){
    if(!nicoIdBusy) return false;
    nicoIdCanceled=true;
    nicoIdTicket++;
    try{ if(nicoIdCtl) nicoIdCtl.abort(); }catch(e){}
    nicoIdCtl=null;
    try{ muAbortAll(); }catch(e){}
    try{ muSearchTicket++; }catch(e){}
    try{ nicoIdCleanup(); }catch(e){}
    nicoIdSetBusy(false,'听歌识曲');
    if(!silent){
        nicoIdStatus('已取消识别');
        try{ nicoShowToast('已取消'); }catch(e){}
    }
    return true;
}

function nicoIdPlayerStream(){
    var el=au;
    if(!el || el.paused || !el.src) return null;
    try{
        if(el.captureStream) return el.captureStream();
        if(el.mozCaptureStream) return el.mozCaptureStream();
    }catch(e){}
    return null;
}

function nicoIdCapturePcm(stream, secs){
    return new Promise(function(res, rej){
        var AC=window.AudioContext||window.webkitAudioContext;
        var ctx=new AC();
        nicoIdCtx=ctx;
        if(ctx.state==='suspended'){ try{ ctx.resume(); }catch(e){} }
        var rate=ctx.sampleRate||48000;
        var src=null, proc=null;
        try{
            src=ctx.createMediaStreamSource(stream);
            proc=ctx.createScriptProcessor(4096, 2, 1);
        }catch(e){ rej(e); return; }
        var raw=[], total=0;
        proc.onaudioprocess=function(ev){
            var inb=ev.inputBuffer;
            var ch0=inb.getChannelData(0), n=ch0.length;
            var mono;
            if(inb.numberOfChannels>1){
                var ch1=inb.getChannelData(1);
                mono=new Float32Array(n);
                for(var i=0;i<n;i++){ mono[i]=(ch0[i]+ch1[i])*0.5; }
            }else{ mono=ch0; }
            raw.push(mono); total+=n;
        };
        src.connect(proc);

        proc.connect(ctx.destination);
        nicoIdRecTimer=setTimeout(function(){
            nicoIdRecTimer=null;
            proc.onaudioprocess=null;
            try{ src.disconnect(); }catch(e){}
            try{ proc.disconnect(); }catch(e){}
            nicoIdCtx=null;
            try{ ctx.close(); }catch(e){}
            var all=new Float32Array(total), off=0;
            for(var k=0;k<raw.length;k++){ all.set(raw[k], off); off+=raw[k].length; }
            res(nicoIdTo8k(all, rate));
        }, secs*1000);
    });
}

function nicoIdTo8k(mono, inRate){
    var n=Math.floor(mono.length*8000/inRate);
    if(n<=0) return new Float32Array(0);
    var out=new Float32Array(n);
    var ratio=mono.length/n;
    for(var i=0;i<n;i++){
        var p=i*ratio, i0=Math.floor(p), i1=Math.min(i0+1, mono.length-1), f=p-i0;
        out[i]=mono[i0]*(1-f)+mono[i1]*f;
    }
    return out;
}

function nicoIdRms(pcm){
    if(!pcm || !pcm.length) return 0;
    var s=0;
    for(var i=0;i<pcm.length;i++){ s+=pcm[i]*pcm[i]; }
    return Math.sqrt(s/pcm.length);
}

function nicoIdTryMatch(pcm, secs, signal){
    if(!pcm || !pcm.length) return Promise.resolve(null);
    var rms=nicoIdRms(pcm);
    if(rms<0.01){
        nicoIdStatus('几乎没有捕捉到声音（音量 '+rms.toFixed(4)+'），请调大音量或检查麦克风');
        return Promise.resolve(null);
    }
    nicoIdStatus('正在识别…');
    return nicoIdMatch(pcm, secs, signal).then(function(list){
        if(signal && signal.aborted) throw NICO_ID_CANCELED;
        if(list && list.length) return list;
        var skip=Math.round(pcm.length*0.4);
        if(skip>=pcm.length-4*8000) return null;
        var win=pcm.subarray(skip);
        var winSecs=Math.round(win.length/8000);
        if(winSecs<4) return null;
        nicoIdStatus('首次未命中，换片段重试…');
        return nicoIdMatch(win, winSecs, signal);
    });
}

function nicoIdMatch(pcm, secs, signal){
    return nicoNcmAFP.GenerateFP(pcm).then(function(fp){
        if(signal && signal.aborted) throw NICO_ID_CANCELED;
        var qs=new URLSearchParams();
        qs.set('duration', String(secs));
        qs.set('audioFP', fp);
        try{ console.info('[nico-id] 指纹生成完成: len='+fp.length+' dur='+secs+'s'); }catch(e){}
        return fetch(NICO_ID_API + NICO_ID_MATCH_API + '?' + qs.toString(), {method:'POST', signal: signal || undefined});
    }).then(function(r){
        try{ console.info('[nico-id] 识别接口 HTTP '+r.status); }catch(e){}
        if(!r.ok) throw new Error('HTTP '+r.status+(r.statusText?' '+r.statusText:''));
        return r.json();
    }).then(function(j){
        if(!j || j.code!==200) throw new Error('API code '+(j&&j.code!==undefined?j.code:'?'));
        if(!j.data || !j.data.result || !j.data.result.length){
            try{ console.info('[nico-id] 接口无匹配结果'); }catch(e){}
            return null;
        }
        var list=j.data.result.map(function(r){
            var s=r.song||{};
            var ar=Array.isArray(s.artists)?s.artists.map(function(a){ return a.name||''; }).filter(Boolean):[];
            return { name:s.name||'', artist:ar.join(' / '), id:s.id||'', startTime:r.startTime||0 };
        });
        try{ console.info('[nico-id] 命中 '+list.length+' 条: '+list.slice(0,3).map(function(h){ return h.name+' - '+h.artist; }).join(' | ')); }catch(e){}
        return list;
    });
}

function nicoIdCoreTitle(name){
    return String(name||'').replace(/[（(][^（）()]*[)）]\s*$/g,'').trim();
}
function nicoIdIsCover(name){
    return /翻唱|Cover|cover|深情|女声|男声|伴奏|钢琴|Live|现场|[Rr]emix|串烧|合唱|英文版|日文版|版/.test(String(name||''));
}

function nicoIdPickOriginal(list){
    var top=list && list[0];
    if(!top || list.length<2) return top;

    var cnt={}, order=[], i;
    for(i=0;i<list.length;i++){
        var c=nicoIdCoreTitle(list[i] && list[i].name);
        if(!c) continue;
        if(cnt[c]===undefined){ cnt[c]=1; order.push(c); }
        else cnt[c]++;
    }
    var core=order[0]||'', max=0;
    for(i=0;i<order.length;i++){ if(cnt[order[i]]>max){ max=cnt[order[i]]; core=order[i]; } }
    if(!core) return top;
    var best=null;
    for(i=0;i<list.length;i++){
        var r=list[i];
        if(!r || nicoIdCoreTitle(r.name)!==core) continue;
        if(!best){ best=r; continue; }
        var bCover=nicoIdIsCover(best.name), rCover=nicoIdIsCover(r.name);
        if(bCover && !rCover){ best=r; continue; }
        if(bCover===rCover && !best.artist && r.artist){ best=r; }
    }
    return best || top;
}

function nicoIdSearchAndPlay(name, artist, id){
    var q=name||'', art=artist||'', sid=id||'';
    sIn.value=q;
    if(aIn) aIn.value='';
    muAbortAll();
    var myTicket=++muSearchTicket;
    nicoIdSetBusy(true,'识别中');
    nicoIdStatus('已识别：「'+q+(art?' - '+art:'')+'」，正在解析原唱音源…');
    resDom.innerHTML=''; resDom.classList.add('show');
    var firstArrived=false, totalShown=0;
    function nicoIdPlayHit(hit, hsid, hsrc){
        var hArt=Array.isArray(hit.artist)?hit.artist.join(' / '):(hit.artist||'');
        playlist.unshift({name:hit.name, artist:hArt, url:hit.url, sid:hsid||'', src:hsrc||''});
        buildList(); cIdx=0; nicoSavePlaylist();
        loadP(); try{ pPlay(); }catch(e){}
        nicoIdStatus('已播放原唱：「'+hit.name+(hArt?' - '+hArt:'')+'」');
        nicoShowToast('已识别并播放原唱');
    }

    function startSearch(){
        if(myTicket!==muSearchTicket) return;
        nicoIdStatus('直链解析失败，正在搜索音源…');
        muResolveMulti(q, art, function(hit, count, total, done, isFinal){
            if(myTicket!==muSearchTicket) return;
            if(!firstArrived){ firstArrived=true; resDom.innerHTML=''; }
            if(hit) appendSearchResult(hit);
            totalShown=count||0;
        }).then(function(hits){
            nicoIdSetBusy(false,'听歌识曲');
            if(myTicket!==muSearchTicket) return;
            var maxTry=Math.min(hits ? hits.length : 0, 6);
            var probeNext=function(i){
                if(i>=maxTry) return Promise.resolve(null);
                return muCheckUrlFast(hits[i].url, 2500).then(function(ok){
                    if(ok) return hits[i];
                    return probeNext(i+1);
                });
            };
            probeNext(0).then(function(best){
                if(myTicket!==muSearchTicket) return;
                try{ console.info('[nico-id] 搜索候选'+maxTry+'个，自动播放: '+(best ? best.name+' - '+(best.artist||'') : '无可用音源')); }catch(e){}
                if(!best){
                    nicoIdStatus('识别成功，但未找到可播放音源，可点击结果手动添加');
                    var empty=document.createElement('div'); empty.className='nico-m-res-it';
                    empty.innerHTML='<span class="nico-m-res-name">未找到可播音源</span>';
                    resDom.appendChild(empty);
                    return;
                }
                nicoIdPlayHit(best, best.id, best.source);
            });
        }).catch(function(){
            nicoIdSetBusy(false,'听歌识曲');
            if(myTicket!==muSearchTicket) return;
            nicoIdStatus('搜索失败，请重试');
        });
    }
    if(!sid){ startSearch(); return; }

    Promise.resolve().then(function(){
        return muGdItemUrl('netease', {id:sid, name:q, artist:art});
    }).then(function(g){
        if(!g || !g.url) return null;
        return muCheckUrlFast(g.url, 3000).then(function(ok){ return ok ? g : null; });
    }).then(function(g){
        if(!g){ startSearch(); return; }
        if(myTicket!==muSearchTicket) return;
        nicoIdSetBusy(false,'听歌识曲');
        try{ console.info('[nico-id] ID直解成功: '+q+' | '+(g.url||'').slice(0,60)); }catch(e){}
        var gi=g.item||{};
        nicoIdPlayHit({name:gi.name||q, artist:(gi.artist||art), url:g.url}, sid, 'netease-id');
    }).catch(function(){
        startSearch();
    });
}

function nicoIdRun(){
    if(nicoIdBusy){ nicoIdCancel(); return; }
    nicoIdCleanup();
    var myTicket=++nicoIdTicket;
    nicoIdCanceled=false;
    nicoIdCtl=null;
    function guard(){ if(myTicket!==nicoIdTicket || nicoIdCanceled) throw NICO_ID_CANCELED; }
    var ps=null;
    if(nicoIdMode==='player'){
        ps=nicoIdPlayerStream();
        if(!ps){
            nicoIdStatus('当前未在播放，请先播放歌曲，或切换到麦克风识曲');
            nicoShowToast('请先播放歌曲或改用麦克风');
            return;
        }
    }else{
        if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
            nicoIdStatus('当前浏览器不支持麦克风识曲');
            return;
        }
        nicoIdStatus('正在请求麦克风权限…');
    }
    nicoIdSetBusy(true,'识别中');
    var p=nicoIdMode==='player'
        ? Promise.resolve(ps)
        : navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, autoGainControl:false, noiseSuppression:false, latency:0}});
    p.then(function(s){
        if(myTicket!==nicoIdTicket || nicoIdCanceled){
            try{ s.getTracks().forEach(function(t){ t.stop(); }); }catch(e){}
            throw NICO_ID_CANCELED;
        }
        nicoIdStream=s;
        nicoIdStatus(nicoIdMode==='mic' ? '正在听…（'+NICO_ID_SECS+'s）' : '正在从播放器录音…（'+NICO_ID_SECS+'s）');
        return nicoIdCapturePcm(s, NICO_ID_SECS);
    }).then(function(pcm){
        guard();
        nicoIdStatus('正在识别…');
        nicoIdCtl=(typeof AbortController!=='undefined') ? new AbortController() : null;
        return nicoIdTryMatch(pcm, NICO_ID_SECS, nicoIdCtl ? nicoIdCtl.signal : undefined);
    }).then(function(list){
        guard();
        if(!list || !list.length){
            nicoIdSetBusy(false,'听歌识曲');
            nicoIdStatus('未识别出歌曲，请靠近声源或调大音量后重试');
            nicoShowToast('识别失败，请重试');
            return;
        }
        var orig=nicoIdPickOriginal(list);
        nicoIdSearchAndPlay(orig.name, orig.artist, orig.id);
    }).catch(function(e){
        if(e===NICO_ID_CANCELED || nicoIdCanceled){ try{ nicoIdCleanup(); }catch(_e){} return; }
        nicoIdSetBusy(false,'听歌识曲');
        try{ console.error('[nico-id] 识别流程异常', e); }catch(_e){}
        var why=(e && e.name==='NotAllowedError') ? '麦克风权限被拒绝'
            : (e && e.name) ? (e.name + (e.message ? ': '+e.message : ''))
            : '请检查网络后重试';
        var netHint = (e && (e.name === 'TypeError' || /fetch|network|failed/i.test(String((e && e.message) || '')))
            ? '（多半是 VPN / 代理挡住了识别接口：关掉 VPN 或到「接口」卡换成自己的地址）' : '');
        nicoIdStatus('识别失败：' + why + netHint);
        nicoShowToast('听歌识曲失败');
    }).finally(function(){ nicoIdCleanup(); nicoIdCtl=null; });
}
if(idBtn){ idBtn.onclick=function(){ if(nicoIdBusy){ nicoIdCancel(); return; } nicoIdRun(); }; }
if(idSrcBtn){
    idSrcBtn.onclick=function(){
        if(nicoIdBusy) return;
        nicoIdMode=(nicoIdMode==='player')?'mic':'player';
        idSrcBtn.textContent=(nicoIdMode==='player')?'播放器':'麦克风';
        idSrcBtn.title=(nicoIdMode==='player')?'识别当前播放器的声音':'识别麦克风听到的声音';
        nicoIdStatus(nicoIdMode==='player'?'识别源：播放器（识别当前正在播放的歌）':'识别源：麦克风（识别周围环境的声音）');
    };
}

function nicoExtractPlaylistId(input){
    var s = String(input || '').trim();
    if(!s) return '';
    var m = s.match(/^(\d{6,15})$/);
    if(m) return m[1];

    m = s.match(/playlist[\/?=&#]{0,2}(?:id=)?(\d{6,15})/i);
    if(m) return m[1];
    m = s.match(/[?&]id=(\d{6,15})/) || s.match(/\/(\d{6,15})(?:[?#]|$)/);
    if(m) return m[1];
    return '';
}

function nicoResolveRedirect(input){
    return new Promise(function(res){
        if(!/163cn\.tv/i.test(String(input||''))){ res(input); return; }
        var c = new AbortController();
        var tm = setTimeout(function(){ try{c.abort();}catch(e){} res(input); }, 7000);
        fetch(input, {mode:'no-cors', redirect:'follow', signal:c.signal}).then(function(r){
            clearTimeout(tm);
            var u = r && r.url;
            res((u && u.indexOf('http') === 0) ? u : input);
        }).catch(function(){ clearTimeout(tm); res(input); });
    });
}

function nicoPickTracks(res){
    if(!res) return [];
    if(Array.isArray(res)) return res;
    if(res.playlist && Array.isArray(res.playlist.tracks)) return res.playlist.tracks;
    if(Array.isArray(res.tracks)) return res.tracks;
    if(res.playlist && Array.isArray(res.playlist)) return res.playlist;
    if(Array.isArray(res.result)) return res.result;
    if(res.songs && Array.isArray(res.songs)) return res.songs;
    return [];
}
function nicoNormTrack(t){
    var name = t.name || t.title || '';
    var artist = '';
    if(Array.isArray(t.ar)) artist = t.ar.map(function(a){ return a.name || ''; }).join(' / ');
    else if(Array.isArray(t.artists)) artist = t.artists.map(function(a){ return a.name || ''; }).join(' / ');
    else if(Array.isArray(t.artist)) artist = t.artist.map(function(a){ return (typeof a === 'string') ? a : (a.name || ''); }).join(' / ');
    else if(typeof t.artist === 'string') artist = t.artist;
    else if(typeof t.singer === 'string') artist = t.singer;
    var sid = t.id !== undefined && t.id !== null ? String(t.id) : (t.songmid || '');

    if(!sid && t.url){ var m2 = String(t.url).match(/[?&]id=(\d+)/); if(m2) sid = m2[1]; }
    return { name: name, artist: artist, sid: sid, url: t.url || '' };
}

async function nicoFetchPlaylistData(pid){
    try{
        var songs = await muNcmJson('playlist/track/all?id=' + encodeURIComponent(pid) + '&limit=500&offset=0', 12000)
            .then(function(j){ return (j && j.songs) || []; });
        if(songs && songs.length) return songs.map(nicoNormTrack);
    }catch(e){}
    try{
        var res = await muFetch(MUSIC_API + '?types=playlist&source=netease&id=' + encodeURIComponent(pid), 12000).then(function(r){ return r.json(); });
        var tr = nicoPickTracks(res);
        if(tr && tr.length) return tr.map(nicoNormTrack);
    }catch(e){}
    var metingUrls = [
        'https://api.injahow.cn/meting/?server=netease&type=playlist&id=',
        'https://api.qijieya.cn/meting/?server=netease&type=playlist&id='
    ];
    for(var i=0; i<metingUrls.length; i++){
        try{
            var arr = await muFetch(metingUrls[i] + encodeURIComponent(pid), 12000).then(function(r){ return r.json(); });
            var tr2 = nicoPickTracks(arr);
            if(tr2 && tr2.length) return tr2.map(nicoNormTrack);
        }catch(e){}
    }
    return [];
}

async function nicoResolveByNeteaseId(id){
    if(!id) return '';
    var lu = '';
    try{ lu = await nicoLocalUrl(id); }catch(e){}
    if(lu) return lu;
    var enc = encodeURIComponent(id);
    function batch(){
        return muResolveBest([
            {name:'iarc',    pri:0, get:function(){ return muIarcUrl(id); }},
            {name:'iarc-ep', pri:1, get:function(){ return Promise.resolve(muIarcEndpoint(id)); }},
            {name:'qijieya', pri:2, get:function(){ return muQijieyaById(id); }},
            {name:'injahow', pri:3, get:function(){ return muInjahowById(id); }},
            {name:'gdstudio',pri:4, get:function(){ return muFetch(MUSIC_API + '?types=url&source=netease&id=' + enc + '&br=320', 5200).then(function(r){ return r.json(); }).then(function(j){ return (j && j.url) || ''; }).catch(function(){ return ''; }); }},
            {name:'ncm',     pri:5, get:function(){ return muNcmUrlById(id, 5200, true); }}
        ], 3600);
    }
    var hit = await batch();
    if(hit) return hit;

    hit = await batch();
    if(hit) return hit;
    return '';
}

function nicoForceResolveById(s){
    var id = s && s.id;
    if(!id) return Promise.resolve(null);
    nicoLocalState = 0; nicoLocalProbeP = null;
    return nicoLocalUrl(id).then(function(lu){
        if(lu) return { url: lu, dur: s.dur || 0 };
        return nicoForceByIdCore(s);
    });
}
function nicoForceByIdCore(s){
    var id = s && s.id;
    if(!id) return Promise.resolve(null);
    var enc = encodeURIComponent(String(id));
    return muResolveBest([
        {name:'iarc',    pri:0, get:function(){ return muIarcUrl(id); }},
        {name:'iarc-ep', pri:1, get:function(){ return Promise.resolve(muIarcEndpoint(id)); }},
        {name:'qijieya', pri:2, get:function(){ return muQijieyaById(id); }},
        {name:'injahow', pri:3, get:function(){ return muInjahowById(id); }},
        {name:'gdstudio',pri:4, get:function(){ return muFetch(MUSIC_API + '?types=url&source=netease&id=' + enc + '&br=320', 5200).then(function(r){ return r.json(); }).then(function(j){ return (j && j.url) || ''; }).catch(function(){ return ''; }); }},
        {name:'ncm',     pri:5, get:function(){ return muNcmUrlByIdReal(id, 5200, true); }}
    ], 4200, true).then(function(o){
        if(o && o.url) return o;
        var wantArt = (s.artist || '').trim();
        var cq = muCleanQuery(s.name) || s.name;
        try{ muCacheDel((cq + '|' + wantArt).toLowerCase()); }catch(e){}
        return muResolveMultiFresh(cq, wantArt).then(function(hits){
            return nicoPickOriginal(hits, {name:s.name, artist:s.artist, sid:id, src:'netease', dur:s.dur || 0}, s.dur || 0, wantArt);
        }).then(function(r){
            return r ? {url:r.url, dur:r.dur || 0} : null;
        }).catch(function(){ return null; });
    });
}

/* 判断某个网易云 id 到底是不是这首歌：按 id 拉歌曲详情，歌名/歌手强匹配才算数。
   不同平台的 id 数字撞车时，sid 会指向完全另一首歌 —— 以前重搜无条件信任 sid，
   所以怎么点 ↻ 拿回来的都是同一首别人的音源，看起来像「重搜失效」。 */
var nicoSidOwners = {};
async function nicoSidIsMine(sid, name, artist){
    sid = String(sid || ''); name = String(name || '');
    if(!sid || !name) return true;
    if(Object.prototype.hasOwnProperty.call(nicoSidOwners, sid)) return nicoSidOwners[sid];
    var verdict = true;
    try{
        var j = await muNcmJson('song/detail?ids=' + encodeURIComponent(sid), 6000);
        var arr = (j && j.songs) || [];
        if(arr.length){
            var t = arr[0] || {}, art = '';
            try{
                if(t.ar && t.ar.length) art = t.ar.map(function(a){ return a.name || ''; }).join(' / ');
                else if(t.artists && t.artists.length) art = t.artists.map(function(a){ return a.name || ''; }).join(' / ');
            }catch(e2){}
            verdict = !!muStrongMatch({ name: t.name || '', artist: art }, name, artist || '');
        }
    }catch(e){ return true; }
    nicoSidOwners[sid] = verdict;
    return verdict;
}

async function nicoReResolve(s){
    if(!s || !s.name) return null;
    if(s.src === 'joox' && s.jid){
        /* v1.49.0：原唱源的 vkey 有时效，重新按 jid 取一次直链 */
        var uj0 = await nicoJxUrl(s.jid, 6000);
        if(uj0) return { name: s.name, artist: s.artist, url: uj0, sid: s.sid, src: 'joox', jid: s.jid };
        return null;
    }
    if(s.sid && (s.src === 'netease' || s.src === 'qijieya')){
        var mineSid = await nicoSidIsMine(s.sid, s.name, s.artist);
        if(!mineSid){
            s._sidBad = 1;
            try{ console.log('[Nico-Draw-Panel] ' + s.name + ' 的 sid ' + s.sid + ' 指向的是别的歌，改按歌名+歌手重新搜'); }catch(_e){}
        }else{
            var u1 = await nicoResolveByNeteaseId(s.sid);
            if(u1) return { name: s.name, artist: s.artist, url: u1, sid: s.sid, src: 'netease' };
        }
        var uj = await nicoJooxFull(s.name, s.artist || '', 35);
        if(uj) return { name: s.name, artist: s.artist, url: uj, sid: mineSid ? s.sid : '', src: 'netease' };
        if(!mineSid) return null;
        return null;
    }
    if(s.sid && s.src === 'tencent'){
        var u2 = muQQUrl(s.sid);
        var okT = await muCheckUrlFast(u2, 5000);
        if(okT) return { name: s.name, artist: s.artist, url: u2, sid: s.sid, src: 'tencent' };
        return null;
    }
    if(s.sid && s.src){
        try{
            var ur = await muFetch(MUSIC_API + '?types=url&source=' + encodeURIComponent(s.src) + '&id=' + encodeURIComponent(s.sid) + '&br=320', 6500).then(function(r){ return r.json(); });
            if(ur && ur.url){ var okU = await muCheckUrlFast(ur.url, 5000); if(okU) return { name: s.name, artist: s.artist, url: ur.url, sid: s.sid, src: s.src }; }
        }catch(e){}
        return null;
    }

    var hits = await muResolveMulti(s.name, s.artist || '');
    var pick2 = nicoUrlPickSame(hits, s.name, s.artist);
    if(pick2) return { url: pick2.url, src: pick2.source || '' };
    return null;
}

async function nicoResolveTrack(t){
    if(t.sid){
        var u = await nicoResolveByNeteaseId(t.sid);
        if(u) return { name: t.name, artist: t.artist, url: u, sid: t.sid, src: 'netease' };
    }
    if(t.url){
        var ok = await muCheckUrlFast(t.url, 3000);
        if(ok) return { name: t.name, artist: t.artist, url: t.url, sid: t.sid || '', src: 'netease' };
    }
    if(!t.name) return null;
    try{

        var got = await muSearchNeteaseV2(t.name, t.artist, 'meting');
        if(!got) got = await muSearchGD('netease', t.name, t.artist);

        if(got && muStrongMatch(got, t.name, t.artist)) return { name: got.name, artist: got.artist || t.artist, url: got.url, sid: got.id || '', src: got.source || 'netease' };
    }catch(e){}
    try{
        var uj2 = await nicoJooxFull(t.name, t.artist || '', 35);
        if(uj2) return { name: t.name, artist: t.artist, url: uj2, sid: '', src: 'joox' };
    }catch(e){}
    return null;
}
function nicoIsDup(t){
    for(var i=0; i<playlist.length; i++){
        var p = playlist[i];
        if(t.sid && p.sid && String(p.sid) === String(t.sid)) return true;
        if(p.name === t.name && (p.artist || '') === (t.artist || '')) return true;
    }
    return false;
}
async function nicoImportPlaylist(){
    var input = prompt('输入网易云歌单链接或歌单ID：\n例如 https://music.163.com/#/playlist?id=3778678\n或直接 3778678');
    if(input === null || input === '') return;
    var resolved = await nicoResolveRedirect(input);
    var pid = nicoExtractPlaylistId(resolved);
    if(!pid){ nicoShowToast('无法识别歌单ID'); return; }
    var plBtn = panel.querySelector('#nico-pl-import');
    if(plBtn){ plBtn.disabled = true; plBtn.textContent = '…'; }
    try{
        var tracks = await nicoFetchPlaylistData(pid);
        if(!tracks.length){ nicoShowToast('歌单为空或读取失败'); return; }

        var seenK = {}, fresh = [], refresh = [];
        for(var i=0; i<tracks.length; i++){
            var t = tracks[i];
            var k = t.sid ? ('s:' + t.sid) : ('n:' + t.name + '|' + t.artist);
            if(seenK[k]) continue;
            seenK[k] = 1;
            if(t.sid){
                var dupIdx = -1;
                for(var di=0; di<playlist.length; di++){
                    if(playlist[di].sid && String(playlist[di].sid) === String(t.sid)){ dupIdx = di; break; }
                }
                if(dupIdx >= 0){ refresh.push({t:t, idx:dupIdx}); continue; }
            }
            if(nicoIsDup(t)) continue;
            fresh.push(t);
        }
        if(!fresh.length && !refresh.length){ nicoShowToast('歌单歌曲都已在列表中'); return; }
        nicoShowToast('歌单共 ' + tracks.length + ' 首，新增 ' + fresh.length + ' 首' + (refresh.length ? '，刷新 ' + refresh.length + ' 首' : '') + '，开始解析音源...');
        var jobs = fresh.map(function(t){ return {t:t, refresh:false, idx:-1}; })
            .concat(refresh.map(function(r){ return {t:r.t, refresh:true, idx:r.idx}; }));
        var added = 0, refreshed = 0, failed = 0, done = 0, curRefreshed = false;
        var CONC = 8;
        for(var i2=0; i2<jobs.length; i2+=CONC){
            var slice = jobs.slice(i2, i2 + CONC);
            var results = await Promise.all(slice.map(function(j){ return nicoResolveTrack(j.t).catch(function(){ return null; }); }));
            for(var r=0; r<slice.length; r++){
                var got = results[r];
                if(got){
                    if(slice[r].refresh){

                        var old = playlist[slice[r].idx];
                        if(old){
                            old.url = got.url;
                            if(got.sid) old.sid = got.sid;
                            if(got.src) old.src = got.src;
                            if(got.name) old.name = got.name;
                            if(got.artist) old.artist = got.artist;
                            if(slice[r].idx === cIdx) curRefreshed = true;
                            refreshed++;
                        }
                    } else {
                        playlist.push(got); added++;
                    }
                } else { failed++; }
            }
            done += slice.length;
            nicoShowToast('解析中 ' + Math.min(done, jobs.length) + '/' + jobs.length + '（新增' + added + '，刷新' + refreshed + '，失败' + failed + '）');
        }
        nicoSavePlaylist();
        buildList();
        if(added){ cIdx = Math.max(0, playlist.length - added); loadP(); }
        else if(curRefreshed){ loadP(); if(!au.paused){ try{ pPlay(); }catch(e){} } }
        nicoShowToast('导入完成：新增 ' + added + ' 首' + (refreshed ? '，刷新 ' + refreshed + ' 首' : '') + (failed ? '，失败 ' + failed + ' 首（未混入错版本，可重导重试）' : ''));
    }catch(e){
        nicoShowToast('歌单导入失败');
    }finally{
        if(plBtn){ plBtn.disabled = false; plBtn.textContent = '导入'; }
    }
}

var trId = null;
var trBtn = panel.querySelector('#nico-mu-btn');
var trIn = panel.querySelector('#nico-mu-in');
trBtn.onclick = function(){
    if(trId) {
      clearTimeout(trId); trId = null;
      trBtn.className = ''; trBtn.textContent = 'SET';
    } else {
      var m = parseFloat(trIn.value);
      if(m > 0) {
        trBtn.className = 'on'; trBtn.textContent = 'ON';
        trId = setTimeout(function(){
          au.pause(); uIcon(false);
          trId = null; trBtn.className = ''; trBtn.textContent = 'SET';
        }, m * 60000);
      }
    }
};

var DANMU_API = 'https://music-api.gdstudio.xyz/api.php';
var danmuEnabled = (localStorage.getItem('nico-danmu-on') || '1') === '1';
var danmuSettings = {
    colorR: parseInt(localStorage.getItem('nico-danmu-r') || '255', 10),
    colorG: parseInt(localStorage.getItem('nico-danmu-g') || '255', 10),
    colorB: parseInt(localStorage.getItem('nico-danmu-b') || '255', 10),
    size: parseInt(localStorage.getItem('nico-danmu-size') || '20', 10),
    opacity: parseFloat(localStorage.getItem('nico-danmu-op') || '1'),
    rainbow: (localStorage.getItem('nico-danmu-rb') || '0') === '1',
    tr: (localStorage.getItem('nico-danmu-tr') || '1') === '1',
    off: parseFloat(localStorage.getItem('nico-danmu-off') || '0'),

    manualColor: (localStorage.getItem('nico-danmu-color-manual') || '0') === '1'
        || parseInt(localStorage.getItem('nico-danmu-r') || '255', 10) !== 255
        || parseInt(localStorage.getItem('nico-danmu-g') || '255', 10) !== 255
        || parseInt(localStorage.getItem('nico-danmu-b') || '255', 10) !== 255
};
var nicoLyrics = [], nicoLyricKey = '';

var LBl = { band:null, vp:null, list:null, holder:null, els:[], onEl:null, size:20, barH:0, idx:-99, key:'', float:false, suspended:false, suspendUntil:0, marq:null, marqEl:null, rafBeat:0, softTimer:0 };
function parseLRC(lrcText){
    if(!lrcText) return [];
    var res = [];
    var lines = String(lrcText).split('\n');

    var TAG = /^\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/;
    for(var i=0;i<lines.length;i++){
        var s = String(lines[i]).replace(/\r/g, '');
        var tags = [], m;
        while((m = s.match(TAG))){
            var ms = m[3] ? parseInt(m[3].length === 1 ? m[3] + '00' : (m[3].length === 2 ? m[3] + '0' : m[3]), 10) : 0;
            tags.push(parseInt(m[1],10)*60 + parseInt(m[2],10) + ms/1000);
            s = s.slice(m[0].length);
        }
        if(!tags.length) continue;
        var c = s.replace(/\[[0-9]{1,3}:[0-9]{1,2}(?:[.:][0-9]{1,3})?\]/g, '').trim();
        if(!c) continue;
        for(var k=0;k<tags.length;k++) res.push({time:tags[k], text:c});
    }
    return res.sort(function(a,b){ return a.time - b.time; });
}

var nicoTl = [], nicoTlKey = '', nicoTrBusy = 0, nicoTrCache = {}, nicoTrTried = {};
var nicoLsSong = '', nicoLsArtist = '';

function nicoLooksForeign(){
    var s = '', n = Math.min(nicoLyrics.length, 14);
    for(var i=0;i<n;i++){
        var t = nicoLyrics[i].text || '';
        if(t.length < 20 && /作词|作曲|编曲|制作|监制|出品|混音|录音/.test(t)) continue;
        s += t + ' ';
    }
    if(!s) return false;
    var kana = (s.match(/[\u3040-\u30ff]/g) || []).length;
    var cjk  = (s.match(/[\u4e00-\u9fa5]/g) || []).length;
    var latin = (s.match(/[A-Za-z\u00c0-\u024f]/g) || []).length;
    if(kana >= 4) return true;
    if(latin > cjk * 2 + 6) return true;
    return false;
}

function nicoLyrLead(){ return 0.16 + (isNaN(danmuSettings.off) ? 0 : danmuSettings.off); }

/* v1.88.41 音画同步：按时间二分找「当前该显示第几行」。
   以前是每帧从头 for 一遍整首歌词（几千行 x 60fps，翻译行还要再来一遍），
   主线程一忙就更掉帧，掉帧又会让人感觉歌词跟声音对不上。 */
function nicoLyrSeekAt(arr, t){
    var lo = 0, hi = arr.length - 1, res = -1;
    while(lo <= hi){
        var mid = (lo + hi) >> 1;
        if((Number(arr[mid].time) || 0) <= t){ res = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return res;
}

/* 播放位置：只用 audio.currentTime，它是真正出声的时间轴。
   不再自己拿 performance.now 推算，避免长播后越跑越偏。 */
function nicoAudioNow(){
    try{
        var t = Number(au && au.currentTime);
        return isFinite(t) && t >= 0 ? t : 0;
    }catch(e){ return 0; }
}

function nicoCurTrText(){
    if(!danmuSettings.tr || !nicoTl.length) return '';
    var i = nicoLyrSeekAt(nicoTl, nicoAudioNow() + nicoLyrLead());
    return i < 0 ? '' : (nicoTl[i].text || '');
}

function nicoApplyTr(i, noKick){
    if(!LBl.els.length) return false;
    i = Math.min(Math.max(i || 0, 0), LBl.els.length - 1);
    var el = LBl.els[i];
    if(!el) return false;
    var trEl = el.__nicoTrEl;
    if(!trEl || !trEl.parentNode){
        trEl = el.querySelector('.nico-lyr-tb-tr');
        el.__nicoTrEl = trEl || null;
    }
    if(!trEl) return false;
    var tr = nicoCurTrText();
    var was = LBl.trText || '';
    var hadTwo = el.classList.contains('two');
    if(tr === was && hadTwo === !!tr) return false;
    LBl.trText = tr;
    if(tr){ trEl.textContent = tr; el.classList.add('two'); }
    else { trEl.textContent = ''; el.classList.remove('two'); }

    if(!noKick && (hadTwo !== !!tr)) nicoKickScroll();
    return true;
}

var nicoKickRaf = 0;
function nicoKickScroll(){
    if(nicoKickRaf) return;
    nicoKickRaf = window.requestAnimationFrame(function(){
        nicoKickRaf = 0;
        try{ scrollToLine(LBl.idx); }catch(e){}
    });
}

function nicoEnsureTr(){
    if(!danmuSettings.tr || nicoTl.length || nicoTrBusy) return;
    if(!nicoLyrics.length || !nicoLooksForeign()) return;
    var key = nicoLyricKey;
    if(nicoTrCache[key]){
        nicoTl = nicoTrCache[key]; LBl.trText = null;
        try{ nicoQueueStyle(); }catch(e){}
        try{ nicoApplyTr(LBl.idx, true); scrollToLine(LBl.idx); }catch(e){}
        return;
    }
    if(!nicoLsSong || nicoTrTried[key]) return;
    nicoTrTried[key] = 1;
    nicoTrBusy = 1;
    var q = nicoLsSong + (nicoLsArtist ? ' ' + nicoLsArtist : '');
    var srcCount = nicoLyrics.length;
    muFetch(DANMU_API + '?types=search&count=4&source=netease&name=' + encodeURIComponent(q), 6000)
    .then(function(r){ return r.json(); })
    .then(function(sr){
        if(!sr || sr.length === 0) return [];

        var expArt = (nicoLsArtist || '').trim() || nicoArtistFromPlaylist(nicoLsSong);
        var ids = [];
        for(var i=0;i<sr.length && ids.length<2;i++){
            var h = sr[i];
            if(!h || !h.id) continue;
            if(expArt && muHitRank(h, nicoLsSong, expArt) !== 0) continue;
            ids.push(h.id);
        }
        if(!ids.length) return [];
        return Promise.all(ids.map(function(id){
            return muFetch(DANMU_API + '?types=lyric&id=' + id + '&source=netease', 6000)
            .then(function(r){ return r.json(); })
            .then(function(lr){
                if(!lr || !lr.tlyric) return [];
                var tl = parseLRC(lr.tlyric);
                if(!tl.length) return [];

                var own = parseLRC(lr.lyric || '').length;
                if(own && Math.abs(own - srcCount) > Math.max(5, Math.round(srcCount * 0.35))) return [];
                return tl;
            })
            .catch(function(){ return []; });
        }));
    })
    .then(function(rs){
        var got = [];
        for(var j=0;j<(rs||[]).length;j++){ if(rs[j] && rs[j].length){ got = rs[j]; break; } }
        nicoTrBusy = 0;
        if(!got.length) return;
        if(nicoLyricKey !== key) return;
        nicoTl = got; nicoTlKey = key; nicoTrCache[key] = got;
        LBl.trText = null;
        try{ nicoQueueStyle(); }catch(e){}
        try{ nicoApplyTr(LBl.idx, true); scrollToLine(LBl.idx); }catch(e){}
    })
    .catch(function(){ nicoTrBusy = 0; });
}
var nicoLyrLastKey = '', nicoLyrLastAt = 0;
function nicoLyrIsPlaceholder(){
    try{ return !!(nicoLyrics && nicoLyrics.length === 1 && nicoLyrics[0] && nicoLyrics[0]._fb); }catch(e){ return false; }
}
function fetchDanmuLyrics(song, artist, sid, src){
    if(!song) return;
    var key = song + '_' + (artist||'') + '_' + (sid||'');
    /* 只有歌名的那种占位行不算「已经拿到歌词」：以前它会让同一首歌以后再点也不重试，
       于是网络抖过一次，这首歌的弹幕就永远是歌名 */
    if(key === nicoLyricKey && nicoLyrics.length && !nicoLyrIsPlaceholder()) return;
    var nowMs = Date.now();
    if(key === nicoLyrLastKey && nowMs - nicoLyrLastAt < 30000) return;
    nicoLyrLastKey = key; nicoLyrLastAt = nowMs;
    nicoLyricKey = key; nicoLyrics = [];
    nicoTl = []; nicoTlKey = ''; nicoLsSong = song; nicoLsArtist = artist || '';
    var q = song + (artist ? ' ' + artist : '');
    var found = false;

    function accept(text, tl){
        if(found || !text || nicoLyricKey !== key) return false;
        var lines = [];
        try{ lines = parseLRC(text); }catch(e){ lines = []; }
        if(!lines.length) return false;
        found = true; nicoLyrics = lines;
        if(tl && tl.length && !nicoTl.length){ nicoTl = tl; nicoTlKey = key; }
        return true;
    }
    function applyNcm(lr, origOk){
        if(!lr || !lr.lyric) return false;
        var tl = [];
        if(origOk && lr.tl){ try{ tl = parseLRC(lr.tl); }catch(e){ tl = []; } }
        return accept(lr.lyric, tl);
    }
    function pickFrom(list){
        var pick = null;
        for(var i=0;i<list.length;i++){ if(muHitRank(list[i], song, artist||'') === 0){ pick = list[i]; break; } }
        if(!pick){ for(var j=0;j<list.length;j++){ if(muHitRank(list[j], song, artist||'') <= 1){ pick = list[j]; break; } } }
        return pick || list[0] || null;
    }
    var searchOnce = null;
    function bySearchOnce(){
        if(searchOnce) return searchOnce;
        searchOnce = muNcmSearchList(q, 5000).then(function(list){
            var pick = (list && list.length) ? pickFrom(list) : null;
            if(!pick) return false;
            return nicoNcmLyricById(pick.id, 5000).then(function(lr){ return applyNcm(lr, true); });
        }).catch(function(){ return false; });
        return searchOnce;
    }
    function tryBySid(sidVal, srcVal){
        if(!sidVal) return Promise.resolve(false);
        var srcForGd = (srcVal === 'qijieya' || srcVal === 'netease') ? 'netease' : (srcVal || 'netease');
        var tlHere = [];
        /* 顺序就是优先级：网易云代理最稳（自带 ncm 直链代理），qijieya 次之，
           gdstudio 放最后（它 2026-12 起整站 521，留着只是等它自己恢复） */
        var jNcm = nicoNcmLyricById(sidVal, 5000).then(function(lr){
            if(lr && lr.tl){ try{ tlHere = parseLRC(lr.tl); }catch(e){ tlHere = []; } }
            return (lr && lr.lyric) ? lr.lyric : '';
        }).catch(function(){ return ''; });

        var jQijieya = muFetch('https://api.qijieya.cn/meting/?server=netease&type=lrc&id=' + encodeURIComponent(sidVal), 6000)
            .then(function(r){ return r.json(); })
            .then(function(lr){ return (lr && lr.lrc) ? lr.lrc : ''; })
            .catch(function(){ return ''; });

        var jGd = muFetch(DANMU_API + '?types=lyric&id=' + encodeURIComponent(sidVal) + '&source=' + srcForGd, 6000)
            .then(function(r){ return r.json(); })
            .then(function(lr){
                if(lr && lr.tlyric){ try{ tlHere = parseLRC(lr.tlyric); }catch(e){ tlHere = []; } }
                return (lr && lr.lyric) ? lr.lyric : '';
            })
            .catch(function(){ return ''; });

        return Promise.all([jNcm, jQijieya, jGd]).then(function(rs){
            for(var i=0; i<rs.length; i++){
                if(rs[i]){ return accept(rs[i], tlHere); }
            }
            return false;
        });
    }

    /* 两路一起上：sid 要是网易云 id 就走约 1 路，不是（多源解析后常见）就靠按歌名搜 */
    tryBySid(sid, src).then(function(ok){ if(ok) return; return bySearchOnce(); }).catch(function(){});

    setTimeout(function(){
        if(nicoLyricKey !== key) return;
        if(nicoLyrics.length && !nicoLyrIsPlaceholder()) return;
        if(nicoLyrics.length === 0){
            nicoLyrics = [{ time:0, text: song + (artist ? ' - ' + artist : ''), _fb:1 }];
        }
    }, 8000);

}
function nicoLyrSrcTest(){
    var sid = '';
    try{ var c = playlist[cIdx]; sid = c ? String(c.sid || '') : ''; }catch(e){}
    var name = '';
    try{ var c2 = playlist[cIdx]; name = c2 ? (String(c2.name||'') + ' ' + String(c2.artist||'')).trim() : ''; }catch(e){}
    var jobs = [
        { k: 'gdstudio', u: DANMU_API + '?types=lyric&id=' + encodeURIComponent(sid || '186016') + '&source=netease' },
        { k: 'qijieya', u: 'https://api.qijieya.cn/meting/?server=netease&type=lrc&id=' + encodeURIComponent(sid || '186016') },
        { k: 'ncm代理-lyric', u: NICO_NCM_API + 'lyric?id=' + encodeURIComponent(sid || '186016') },
        { k: 'ncm代理-搜索', u: NICO_NCM_API + 'cloudsearch?type=1&limit=1&keywords=' + encodeURIComponent(name || '晴天') }
    ];
    var out = [];
    return Promise.all(jobs.map(function(j){
        var t0 = Date.now();
        return muFetch(j.u, 6000).then(function(r){
            return r.text().then(function(txt){
                var has = false;
                try{ var jj = JSON.parse(txt); has = !!(jj.lyric || jj.lrc || jj.result || jj.songs || jj.code); }catch(e){}
                out.push({ 源: j.k, 状态: r.status, 拿到数据: has, 耗时ms: Date.now() - t0, 预览: String(txt || '').slice(0, 60) });
            });
        }).catch(function(e){
            out.push({ 源: j.k, 状态: '请求失败', 拿到数据: false, 耗时ms: Date.now() - t0, 预览: String((e && e.message) || e).slice(0, 60) });
        });
    })).then(function(){
        try{ console.table(out); console.log('[Nico-Draw-Panel] 歌词源自测', out); }catch(e){}
        return out;
    });
}
function nicoTbHolder(){
    try{ return document.getElementById('top-settings-holder'); }catch(e){ return null; }
}

function nicoLyricMetrics(){
    var barH = (LBl.holder && LBl.holder.clientHeight) ? LBl.holder.clientHeight : 44;
    var size = Math.max(10, Math.min(40, parseInt(danmuSettings.size, 10) || 20));

    var two = !!(danmuSettings.tr && nicoTl.length);

    size = Math.min(size, Math.max(10, two ? Math.floor((barH - 2) / 1.8) : (barH - 6)));
    return { size:size, barH:barH };
}

function nicoPinBand(){
    if(!LBl.band || LBl.float) return;
    var h = (LBl.holder && LBl.holder.clientHeight) || 0;
    if(!h) return;
    try{
        LBl.band.style.height = h + 'px';
        LBl.band.style.maxHeight = h + 'px';
    }catch(e){}
}

function nicoPageGuard(){
    try{
        var chat = document.getElementById('chat') || document.getElementById('sheld');
        var oy = chat ? getComputedStyle(chat).overflowY : '';
        if(!(oy === 'auto' || oy === 'scroll')) return;
        var de = document.documentElement, bd = document.body;
        var ih = window.innerHeight || 0;
        var over = Math.max(de.scrollHeight, bd.scrollHeight) - ih;
        if(over > 1){
            de.style.overflowY = 'hidden';
            bd.style.overflowY = 'hidden';
            bd.style.overscrollBehaviorY = 'none';
            window.__nicoPageClamp = true;
        }else if(window.__nicoPageClamp){
            de.style.removeProperty('overflow-y');
            bd.style.removeProperty('overflow-y');
            bd.style.removeProperty('overscroll-behavior-y');
            window.__nicoPageClamp = false;
        }
    }catch(e){}
}

function nicoOverflowAudit(){
    var res = { x:0, y:0, who:'' };
    try{
        var iw = window.innerWidth || 0, ih = window.innerHeight || 0;
        var de = document.documentElement, bd = document.body;
        res.x = Math.max(de.scrollWidth, bd.scrollWidth) - iw;
        res.y = Math.max(de.scrollHeight, bd.scrollHeight) - ih;
        if(res.x <= 1 && res.y <= 1) return res;

        var kids = bd.children, worst = null, worstArea = 0;
        for(var i = 0; i < kids.length; i++){
            var el = kids[i];
            if(!el || !el.getBoundingClientRect) continue;
            if(el.id === PANEL_ID) continue;
            var r = el.getBoundingClientRect();
            if(r.width <= 0 && r.height <= 0) continue;
            var ox = Math.max(0, r.right - iw, -r.left);
            var oy = Math.max(0, r.bottom - ih, -r.top);
            if(ox <= 1 && oy <= 1) continue;
            var area = ox * (r.height || 1) + oy * (r.width || 1);
            if(area > worstArea){ worstArea = area; worst = el; }
        }
        if(!worst){

            var chat = document.getElementById('chat');
            if(chat && chat.scrollWidth > chat.clientWidth + 1){
                res.who = '聊天区内容可横滚（长链接/长英文），不是扩展';
            }
            return res;
        }
        var tag = worst.tagName ? worst.tagName.toLowerCase() : '?';
        var id = worst.id ? ('#' + worst.id) : '';
        var cls = (typeof worst.className === 'string' && worst.className)
            ? ('.' + worst.className.trim().split(/\s+/).slice(0, 2).join('.')) : '';
        res.who = tag + id + cls;
    }catch(e){}
    return res;
}
function nicoAuditOnce(){
    var r = nicoOverflowAudit();
    if(r.x <= 1 && r.y <= 1){ return; }
    try{
        console.warn('[Nico-Draw-Panel] 页面溢出：宽 +' + Math.round(r.x) + 'px / 高 +' + Math.round(r.y) + 'px' + (r.who ? '，最大越界：' + r.who : ''));
    }catch(e){}
    if(!sessionStorage.getItem('nico-ovf')) {
        sessionStorage.setItem('nico-ovf', '1');
        try{ nicoShowToast('页面溢出：宽+' + Math.round(r.x) + ' 高+' + Math.round(r.y) + (r.who ? ' · ' + r.who : '')); }catch(e){}
    }
}
try{ window.__nicoLayoutAudit = nicoOverflowAudit; }catch(e){}
var nicoGuardT = 0;
function nicoQueueGuard(){
    if(nicoGuardT) return;
    nicoGuardT = setTimeout(function(){ nicoGuardT = 0; nicoPageGuard(); }, 150);
}

function nicoRelLum(r, g, b){
    var s = [r, g, b].map(function(v){ v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}
function nicoContrast(l1, l2){
    var a = Math.max(l1, l2), b = Math.min(l1, l2);
    return (a + 0.05) / (b + 0.05);
}

function nicoParseCssColor(str){
    if(!str) return null;
    var m = String(str).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?/);
    if(!m) return null;
    return { r:parseFloat(m[1]), g:parseFloat(m[2]), b:parseFloat(m[3]), a:(m[4] === undefined ? 1 : parseFloat(m[4])) };
}
function nicoBlend(top, base){
    var a = top.a + base.a * (1 - top.a);
    if(a <= 0) return { r:255, g:255, b:255, a:1 };
    return {
        r:(top.r * top.a + base.r * base.a * (1 - top.a)) / a,
        g:(top.g * top.a + base.g * base.a * (1 - top.a)) / a,
        b:(top.b * top.a + base.b * base.a * (1 - top.a)) / a,
        a:a
    };
}

function nicoBandBgLum(){
    try{
        var el = LBl.float ? LBl.band : (document.getElementById('top-bar') || document.body);
        var top = nicoParseCssColor(getComputedStyle(el).backgroundColor);
        var body = nicoParseCssColor(getComputedStyle(document.body).backgroundColor);
        var base = (body && body.a > 0) ? nicoBlend(body, { r:255, g:255, b:255, a:1 }) : { r:255, g:255, b:255, a:1 };
        var res = (top && top.a > 0) ? nicoBlend(top, base) : base;
        return nicoRelLum(res.r, res.g, res.b);
    }catch(e){ return 1; }
}

function nicoLyricPaint(){
    var r = danmuSettings.colorR || 0, g = danmuSettings.colorG || 0, b = danmuSettings.colorB || 0;
    var bg = nicoBandBgLum();
    var lum = nicoRelLum(r, g, b);
    var color = 'rgb(' + r + ',' + g + ',' + b + ')';
    var halo = '0 1px 2px rgba(0,0,0,.15)';
    if(nicoContrast(lum, bg) < 2.45){
        if(danmuSettings.manualColor){

            halo = (bg > 0.5)
                ? '0 0 1px rgba(0,0,0,.8),0 1px 0 rgba(0,0,0,.6),0 -1px 0 rgba(0,0,0,.6),1px 0 0 rgba(0,0,0,.6),-1px 0 0 rgba(0,0,0,.6),0 0 6px rgba(0,0,0,.38)'
                : '0 0 1px rgba(255,255,255,.9),0 1px 0 rgba(255,255,255,.85),0 -1px 0 rgba(255,255,255,.85),1px 0 0 rgba(255,255,255,.85),-1px 0 0 rgba(255,255,255,.85),0 0 6px rgba(255,255,255,.5)';
        }else{
            var dk = nicoRelLum(17, 17, 17), lt = nicoRelLum(250, 250, 250);
            color = (nicoContrast(dk, bg) >= nicoContrast(lt, bg)) ? 'rgb(17,17,17)' : 'rgb(250,250,250)';
            halo = (color === 'rgb(17,17,17)') ? '0 1px 2px rgba(255,255,255,.35)' : '0 1px 2px rgba(0,0,0,.2)';
        }
    }
    return { color: color, shadow: halo };
}

function applyLyricStyle(){
    if(!LBl.band) return;
    var m = nicoLyricMetrics();
    LBl.size = m.size; LBl.barH = m.barH;
    try{
        LBl.band.style.setProperty('--nico-lyr-size', m.size + 'px');
        var paint = nicoLyricPaint();
        LBl.band.style.setProperty('--nico-lyr-color', paint.color);
        LBl.band.style.setProperty('--nico-lyr-shadow', paint.shadow);
        LBl.band.style.setProperty('--nico-lyr-op', String(danmuSettings.opacity));
        LBl.band.style.removeProperty('height');
    }catch(e){}
    nicoPinBand();
    if(LBl.onEl){
        if(danmuSettings.rainbow) LBl.onEl.classList.add('gradient');
        else LBl.onEl.classList.remove('gradient');
    }
    LBl.trText = null;
    try{ if(LBl.els.length) nicoApplyTr(LBl.idx, true); }catch(e){}
    scrollToLine(LBl.idx);
}

var nicoStyleRaf = 0, nicoStyleTimer = 0;
function nicoFlushStyle(){
    if(nicoStyleRaf){ try{ window.cancelAnimationFrame(nicoStyleRaf); }catch(e){} nicoStyleRaf = 0; }
    if(nicoStyleTimer){ try{ clearTimeout(nicoStyleTimer); }catch(e){} nicoStyleTimer = 0; }
    try{ applyLyricStyle(); }catch(e){}
}
function nicoQueueStyle(){
    if(nicoStyleRaf || nicoStyleTimer) return;
    nicoStyleRaf = window.requestAnimationFrame(nicoFlushStyle);
    nicoStyleTimer = setTimeout(nicoFlushStyle, 80);
}

function nicoStopMarq(){
    if(LBl.marq){ try{ LBl.marq.cancel(); }catch(e){} LBl.marq = null; }
    if(LBl.marqEl){ try{ LBl.marqEl.style.transform = ''; }catch(e){} LBl.marqEl = null; }
}

function scrollToLine(i){
    if(!LBl.list || !LBl.vp) return;
    var n = LBl.els.length;
    if(!n) return;
    i = Math.min(Math.max(i, 0), n - 1);
    var el = LBl.els[i];
    if(!el) return;
    var vw = LBl.vp.clientWidth || 0;
    var ew = el.offsetWidth || 0;
    if(!vw || !ew) return;
    var list = LBl.list;
    try{
        if(ew > vw - 12){
            var x1 = el.offsetLeft - 8;
            var move = ew + 16 - vw;
            var dur = Math.min(16, Math.max(3.5, move / 60));
            nicoStopMarq();
            list.style.transition = '';
            list.style.transform = 'translate3d(' + (-Math.round(x1)) + 'px,0,0)';
            if(el.animate){
                try{
                    LBl.marqEl = el;
                    LBl.marq = el.animate(
                        [{ transform:'translate3d(0,0,0)' },
                         { transform:'translate3d(' + (-Math.round(move)) + 'px,0,0)' }],
                        { duration: Math.round(dur * 1000), easing:'linear', fill:'forwards', delay: 420 }
                    );
                }catch(e){ LBl.marq = null; LBl.marqEl = null; }
            }
        } else {
            nicoStopMarq();
            list.style.transition = '';
            var x = el.offsetLeft + ew / 2 - vw / 2;
            list.style.transform = 'translate3d(' + (-Math.round(x)) + 'px,0,0)';
        }
    }catch(e){}
}
function setActiveLine(i){
    var n = LBl.els.length;
    if(!n) return;
    i = Math.min(Math.max(i, 0), n - 1);
    var el = LBl.els[i];
    if(!el) return;
    if(LBl.onEl && LBl.onEl !== el){
        LBl.onEl.classList.remove('on');
        LBl.onEl.classList.remove('gradient');
    }
    LBl.onEl = el;
    if(!el.classList.contains('on')) el.classList.add('on');
    if(danmuSettings.rainbow) el.classList.add('gradient');
    LBl.idx = i;
    try{ nicoApplyTr(i, true); }catch(e){}
    scrollToLine(i);
}

function renderLyricList(){
    if(!LBl.list) return;
    var list = LBl.list, arr = nicoLyrics;
    nicoStopMarq();
    try{ list.innerHTML = ''; }catch(e){ return; }
    LBl.els = []; LBl.onEl = null; LBl.idx = 0; LBl.trText = null;
    if(!arr.length){
        var d0 = document.createElement('div');
        d0.className = 'nico-lyr-tb-line';
        d0.textContent = '未在播放';
        list.appendChild(d0);
        LBl.els.push(d0);
    } else {
        for(var i=0;i<arr.length;i++){

            var d = document.createElement('div');
            d.className = 'nico-lyr-tb-line';
            var tx = document.createElement('span');
            tx.className = 'nico-lyr-tb-tx';
            tx.textContent = arr[i].text;
            var tr = document.createElement('span');
            tr.className = 'nico-lyr-tb-tr';
            d.appendChild(tx); d.appendChild(tr);
            list.appendChild(d);
            LBl.els.push(d);
        }
    }

    var init = 0;
    if(arr.length){
        var ct = nicoAudioNow();
        var hit = nicoLyrSeekAt(arr, ct + nicoLyrLead());
        init = hit < 0 ? 0 : hit;
    }
    setActiveLine(init);
    try{ nicoEnsureTr(); }catch(e){}
    try{ nicoApplyTr(init, true); }catch(e){}
    try{ nicoQueueStyle(); }catch(e){}
    try{ void list.offsetHeight; }catch(e){}
    nicoSyncIconHide();
}
function updLyric(force){
    if(!danmuEnabled || !LBl.band) return;
    var key = nicoLyricKey + '|' + nicoLyrics.length;
    if(key !== LBl.key){ LBl.key = key; renderLyricList(); }
    if(!nicoLyrics.length || !LBl.els.length) return;
    var idx = nicoLyrSeekAt(nicoLyrics, nicoAudioNow() + nicoLyrLead());
    if(idx < 0) idx = 0;
    if(idx !== LBl.idx){
        setActiveLine(idx);
        LBl.trTick = 0;
        return;
    }
    // 译文按 100ms 节流，不再每帧查一次 DOM
    if(danmuSettings.tr){
        var now = (window.performance && window.performance.now) ? window.performance.now() : Date.now();
        if(force || now - (LBl.trTick || 0) > 100){
            LBl.trTick = now;
            try{ nicoApplyTr(idx); }catch(e){}
        }
    }
}

function nicoHasOpenDrawer(){

    var h = LBl.holder;
    if(!h) return false;
    try{ return h.querySelectorAll('.drawer-content.openDrawer').length > 0; }catch(e){ return false; }
}
function setSuspend(v){
    v = !!v;
    LBl.suspended = v;
    if(LBl.band){ try{ LBl.band.classList.toggle('suspend', v); }catch(e){} }
    nicoSyncIconHide();
    // 挂起结束要立刻重新接上逐帧循环，否则drawer 关掉后要等下一个 1.2s 兜底才动
    if(!v){ try{ nicoLyrRafKick(); }catch(e){} }
}

function nicoSyncIconHide(){
    var h = LBl.holder;
    if(!h) return;
    var off = !!danmuEnabled && !!LBl.band && LBl.band.style.display !== 'none' &&
              nicoLyrics.length > 0 && !LBl.suspended;
    try{ h.classList.toggle('nico-lyr-tb-icons-off', off); }catch(e){}
}
function nicoSyncSuspend(){
    if(!LBl.band || !danmuEnabled) return;
    var should = nicoHasOpenDrawer() || Date.now() < (LBl.suspendUntil || 0);
    if(should !== LBl.suspended) setSuspend(should);
    nicoSyncIconHide();
}

var nicoGenBusy = false, nicoGenWatch = 0;
function nicoSetBusy(v){
    v = !!v;
    if(v === nicoGenBusy) return;
    nicoGenBusy = v;
    try{ nicoGenKeepAlive(v); }catch(e){}
    try{ if(LBl.band) LBl.band.classList.toggle('quiet', v); }catch(e){}
    if(v){
        nicoStopMarq();
        if(nicoGenWatch){ try{ clearTimeout(nicoGenWatch); }catch(e){} }

        nicoGenWatch = setTimeout(function(){ nicoGenWatch = 0; nicoSetBusy(false); }, 180000);
    }else{
        if(nicoGenWatch){ try{ clearTimeout(nicoGenWatch); }catch(e){} nicoGenWatch = 0; }
        try{ updLyric(); }catch(e){}
    }
}
function nicoBindTopBar(){
    var h = nicoTbHolder();
    if(!h || h.__nicoLyrBound) return;
    h.__nicoLyrBound = true;
    var onHit = function(e){
        try{
            var t = e.target;
            if(t && t.closest && t.closest('.drawer-toggle')){
                LBl.suspendUntil = Date.now() + 900;
                setSuspend(true);
            }
        }catch(_e){}
    };
    try{
        h.addEventListener('mousedown', onHit, true);
        h.addEventListener('touchstart', onHit, true);
        h.addEventListener('click', onHit, true);
    }catch(e){}
}

function createLyricBand(){
    if(LBl.band) return;
    var holder = nicoTbHolder();
    var band = document.createElement('div');
    band.id = 'nico-lyr-tb';
    band.className = 'nico-lyr-tb' + (holder ? '' : ' is-float');
    band.innerHTML = '<div class="nico-lyr-tb-vp"><div class="nico-lyr-tb-list"></div></div>';
    (holder || document.body).appendChild(band);
    LBl.band = band;
    LBl.vp = band.querySelector('.nico-lyr-tb-vp');
    LBl.list = band.querySelector('.nico-lyr-tb-list');
    LBl.holder = holder;
    LBl.float = !holder;
    LBl.els = []; LBl.onEl = null; LBl.idx = -99; LBl.key = ''; LBl.suspended = false;
    band.style.display = danmuEnabled ? 'flex' : 'none';
    nicoBindTopBar();
    if(!window.__nicoLyrDocClick){
        window.__nicoLyrDocClick = true;

        document.addEventListener('click', function(e){
            try{
                if(!(e.target && e.target.closest && e.target.closest('#top-settings-holder'))) LBl.suspendUntil = 0;
            }catch(_e){}
            setTimeout(nicoSyncSuspend, 80);
        }, true);
        document.addEventListener('keydown', function(){
            LBl.suspendUntil = 0;
            setTimeout(nicoSyncSuspend, 80);
        }, true);
    }
    if(!window.__nicoLyrResize){
        window.__nicoLyrResize = true;
        window.addEventListener('resize', function(){
            if(!LBl.band || !danmuEnabled) return;
            applyLyricStyle();
            updLyric();
            nicoQueueGuard();
        });
    }
    applyLyricStyle();
    if(danmuEnabled) updLyric();
}

function applyLyricMode(on){
    if(!LBl.band) createLyricBand();
    if(!LBl.band) return;
    var holder = nicoTbHolder();
    if(holder && !LBl.holder){
        try{
            holder.appendChild(LBl.band);
            LBl.band.classList.remove('is-float');
            LBl.holder = holder; LBl.float = false;
        }catch(e){}
    }
    on = !!on && !!LBl.band;
    LBl.band.style.display = on ? 'flex' : 'none';
    if(LBl.holder){
        LBl.holder.classList.toggle('nico-lyr-tb-on', on);
        if(!on){ try{ LBl.holder.classList.remove('nico-lyr-tb-icons-off'); }catch(e){} }
    }
    if(!on) nicoStopMarq();
    if(on){
        setSuspend(false);
        applyLyricStyle();
        updLyric(true);
        try{ nicoLyrRafKick(); }catch(e){}
        nicoBindTopBar();
        nicoSyncSuspend();
    }
    nicoSyncIconHide();
    nicoQueueGuard();
}

var dmSet = panel.querySelector('.nico-danmu-set');
var dmToggle = panel.querySelector('#nico-danmu-toggle');
var dmBody = panel.querySelector('#nico-danmu-body');
var dmInd = panel.querySelector('#nico-danmu-ind');
function updDanmuUI(){
    dmInd.textContent = danmuEnabled ? '开' : '关';
    dmInd.className = 'nico-danmu-ind' + (danmuEnabled ? '' : ' off');
    panel.querySelector('#nico-danmu-sw').className = 'nico-danmu-sw' + (danmuEnabled ? ' on' : '');
    panel.querySelector('#nico-danmu-rb').className = 'nico-danmu-sw' + (danmuSettings.rainbow ? ' on' : '');
    var trBtn = panel.querySelector('#nico-danmu-tr');
    if(trBtn) trBtn.className = 'nico-danmu-sw' + (danmuSettings.tr ? ' on' : '');
    var ci = panel.querySelector('#nico-danmu-color'); if(ci) ci.value = nicoHexOf();
    var sw0 = panel.querySelector('#nico-danmu-swatch'); if(sw0) sw0.style.background = nicoHexOf();
    var si = panel.querySelector('#nico-danmu-size'); if(si) si.value = danmuSettings.size;
    var sv = panel.querySelector('#nico-danmu-size-v'); if(sv) sv.textContent = danmuSettings.size;
    var oi = panel.querySelector('#nico-danmu-op'); if(oi) oi.value = Math.round(danmuSettings.opacity * 100);
    var ov = panel.querySelector('#nico-danmu-op-v'); if(ov) ov.textContent = Math.round(danmuSettings.opacity * 100) + '%';
    var fi = panel.querySelector('#nico-danmu-off');
    if(fi) fi.value = String(Math.round((danmuSettings.off || 0) * 10));
    var fv = panel.querySelector('#nico-danmu-off-v');
    if(fv) fv.textContent = ((danmuSettings.off || 0) > 0 ? '+' : '') + (danmuSettings.off || 0).toFixed(1) + 's';
}
dmToggle.addEventListener('click', function(){ dmBody.classList.toggle('open'); });
panel.querySelector('#nico-danmu-sw').addEventListener('click', function(){
    danmuEnabled = !danmuEnabled;
    localStorage.setItem('nico-danmu-on', danmuEnabled ? '1' : '0');
    applyLyricMode(danmuEnabled);
    updDanmuUI();
});
panel.querySelector('#nico-danmu-rb').addEventListener('click', function(){
    danmuSettings.rainbow = !danmuSettings.rainbow;
    localStorage.setItem('nico-danmu-rb', danmuSettings.rainbow ? '1' : '0');
    updDanmuUI();
    nicoQueueStyle();
});

panel.querySelector('#nico-danmu-tr').addEventListener('click', function(){
    danmuSettings.tr = !danmuSettings.tr;
    localStorage.setItem('nico-danmu-tr', danmuSettings.tr ? '1' : '0');
    updDanmuUI();
    LBl.trText = null;
    try{ if(danmuSettings.tr) nicoEnsureTr(); }catch(e){}
    try{ if(LBl.els.length) nicoApplyTr(LBl.idx); }catch(e){}
    nicoQueueStyle();
});

function nicoParseHexColor(v){

    var t = String(v == null ? '' : v).trim().replace(/^[#＃]/, '')
        .replace(/[ＯOo０]/g, '0')
        .replace(/[ＩIiｌl１]/g, '1')
        .replace(/[\s\u3000]/g, '');
    if(/^[0-9a-fA-F]{3}$/.test(t)) t = t.charAt(0)+t.charAt(0)+t.charAt(1)+t.charAt(1)+t.charAt(2)+t.charAt(2);
    if(!/^[0-9a-fA-F]{6}$/.test(t)) return null;
    return [parseInt(t.substring(0,2),16), parseInt(t.substring(2,4),16), parseInt(t.substring(4,6),16)];
}
function nicoHexOf(){
    return '#' + [danmuSettings.colorR, danmuSettings.colorG, danmuSettings.colorB].map(function(v){ return (v||0).toString(16).padStart(2,'0'); }).join('').toUpperCase();
}
function nicoApplyHexInput(el){
    var rgb = nicoParseHexColor(el.value);
    if(!rgb) return false;
    danmuSettings.colorR = rgb[0]; danmuSettings.colorG = rgb[1]; danmuSettings.colorB = rgb[2];
    danmuSettings.manualColor = true;
    try{
        localStorage.setItem('nico-danmu-r', String(rgb[0]));
        localStorage.setItem('nico-danmu-g', String(rgb[1]));
        localStorage.setItem('nico-danmu-b', String(rgb[2]));
        localStorage.setItem('nico-danmu-color-manual', '1');
    }catch(e){}
    var swx = panel.querySelector('#nico-danmu-swatch'); if(swx) swx.style.background = nicoHexOf();
    nicoQueueStyle();
    return true;
}
(function(){
    var input = panel.querySelector('#nico-danmu-color');
    if(!input) return;
    var timer = null;
    input.addEventListener('input', function(){
        var el = this;
        if(timer) clearTimeout(timer);
        timer = setTimeout(function(){ timer = null; nicoApplyHexInput(el); }, 120);
    });
    input.addEventListener('change', function(){
        if(timer){ clearTimeout(timer); timer = null; }
        var raw = String(this.value || '').trim();
        if(!raw){ this.value = nicoHexOf(); return; }

        if(!nicoApplyHexInput(this)){
            nicoShowToast('这个色值看不懂：' + raw + '，试试 #648EC0 或 648 这种写法');
        }
    });
})();
panel.querySelector('#nico-danmu-size').addEventListener('input', function(){
    danmuSettings.size = parseInt(this.value, 10);
    localStorage.setItem('nico-danmu-size', String(danmuSettings.size));
    panel.querySelector('#nico-danmu-size-v').textContent = danmuSettings.size;
    nicoQueueStyle();
});
panel.querySelector('#nico-danmu-off').addEventListener('input', function(){
    danmuSettings.off = parseInt(this.value, 10) / 10;
    localStorage.setItem('nico-danmu-off', String(danmuSettings.off));
    panel.querySelector('#nico-danmu-off-v').textContent = (danmuSettings.off > 0 ? '+' : '') + danmuSettings.off.toFixed(1) + 's';
    try{ updLyric(); }catch(e){}
});
panel.querySelector('#nico-danmu-op').addEventListener('input', function(){
    danmuSettings.opacity = parseInt(this.value, 10) / 100;
    localStorage.setItem('nico-danmu-op', String(danmuSettings.opacity));
    panel.querySelector('#nico-danmu-op-v').textContent = this.value + '%';
    nicoQueueStyle();
});
panel.querySelector('#nico-danmu-reset').addEventListener('click', function(){
    danmuSettings = { colorR:255, colorG:255, colorB:255, size:20, opacity:1, rainbow:false, tr:true, manualColor:false, off:0 };
    ['nico-danmu-r','nico-danmu-g','nico-danmu-b','nico-danmu-size','nico-danmu-op','nico-danmu-rb','nico-danmu-tr','nico-danmu-color-manual','nico-danmu-off'].forEach(function(k){ try{localStorage.removeItem(k);}catch(e){} });
    updDanmuUI();
    applyLyricStyle();
});
updDanmuUI();
try{ createLyricBand(); }catch(e){}
try{ applyLyricMode(danmuEnabled); }catch(e){}

/* ===== 弹幕自愈 =====
   主题改顶栏、酒馆换版本重绘顶栏、抽屉结构变化，都可能把歌词条挤掉；
   抽屉判定卡在「开」上也会让整条一直透明。这里定期 + 回到前台时校一次，
   发现不在位就原地重挂，不刷新页面、不动播放。 */
function nicoLyrDiag(){
    var o = { at: new Date().toLocaleTimeString() };
    try{
        o.enabled = !!danmuEnabled;
        o.bandExists = !!LBl.band;
        o.bandConnected = !!(LBl.band && LBl.band.isConnected);
        o.display = LBl.band ? (LBl.band.style.display || getComputedStyle(LBl.band).display) : '';
        o.opacity = LBl.band ? getComputedStyle(LBl.band).opacity : '';
        o.suspendClass = !!(LBl.band && LBl.band.classList.contains('suspend'));
        o.suspended = !!LBl.suspended;
        o.float = !!LBl.float;
        o.holderFound = !!nicoTbHolder();
        o.holderConnected = !!(LBl.holder && LBl.holder.isConnected);
        o.openDrawer = nicoHasOpenDrawer();
        o.bandHeight = LBl.band ? Math.round(LBl.band.getBoundingClientRect().height) : 0;
        o.lines = (LBl.els || []).length;
        o.lyricLines = (typeof nicoLyrics !== 'undefined' && nicoLyrics) ? nicoLyrics.length : -1;
        o.curIdx = LBl.idx;
        o.text = LBl.onEl ? String(LBl.onEl.textContent || '').slice(0, 40) : '';
        o.rafOn = (typeof nicoLyrRafOn !== 'undefined') ? !!nicoLyrRafOn : null;
    }catch(e){ o.err = String((e && e.message) || e); }
    try{ console.log('[Nico-Draw-Panel] 弹幕诊断', o); }catch(e){}
    return o;
}
function nicoLyrSelfHeal(){
    try{
        if(document.visibilityState === 'hidden') return false;
        if(!danmuEnabled) return false;
        /* 只允许存在一条歌词条：以前出现过两条叠在一起 */
        try{
            var all = document.querySelectorAll('#nico-lyr-tb');
            for(var bi = 0; bi < all.length; bi++){
                if(all[bi] !== LBl.band){ try{ all[bi].remove(); }catch(eR){} }
            }
            if(!LBl.band && all.length){ LBl.band = all[0]; LBl.vp = LBl.band.querySelector('.nico-lyr-tb-vp'); LBl.list = LBl.band.querySelector('.nico-lyr-tb-list'); }
        }catch(eQ){}
        if(!LBl.band || !LBl.band.isConnected){
            LBl.band = null; LBl.vp = null; LBl.list = null; LBl.holder = null;
            LBl.els = []; LBl.onEl = null; LBl.idx = -99; LBl.key = '';
            try{ createLyricBand(); }catch(e){}
            try{ applyLyricMode(true); }catch(e){}
            return true;
        }
        var h = nicoTbHolder();
        if(h && LBl.holder !== h){
            try{ h.appendChild(LBl.band); }catch(e){}
            try{ LBl.band.classList.remove('is-float'); }catch(e){}
            LBl.holder = h; LBl.float = false;
            try{ applyLyricMode(true); }catch(e){}
            return true;
        }
        if(LBl.holder && !LBl.holder.isConnected && h){
            try{ h.appendChild(LBl.band); }catch(e){}
            LBl.holder = h;
            try{ applyLyricMode(true); }catch(e){}
            return true;
        }
        if(LBl.suspended && !nicoHasOpenDrawer() && Date.now() >= (LBl.suspendUntil || 0)){
            setSuspend(false);
            return true;
        }
        if(LBl.band.style.display === 'none'){
            LBl.band.style.display = 'flex';
            try{ updLyric(true); }catch(e){}
            try{ nicoLyrRafKick(); }catch(e){}
            return true;
        }
    }catch(e){}
    return false;
}
try{
    window.nicoLyrFix = function(){ var r = nicoLyrSelfHeal(); try{ console.log('[Nico-Draw-Panel] 弹幕自愈', r ? '已重挂' : '当前正常，无需处理'); }catch(e){} return nicoLyrDiag(); };
    window.nicoLyrDiag = nicoLyrDiag;
    window.nicoLyrSrcTest = nicoLyrSrcTest;
}catch(e){}
/* 只在「切回前台」和手动 nicoLyrFix() 时校一次。
   定时轮询会把歌词行反复重建、把横向滚动打断，看起来就是重叠又不动，还白耗帧。 */
try{
    if(window.__nicoLyrHealT){ clearInterval(window.__nicoLyrHealT); window.__nicoLyrHealT = 0; }
}catch(e){}
try{
    document.addEventListener('visibilitychange', function(){
        if(document.visibilityState === 'visible'){ try{ nicoLyrSelfHeal(); }catch(e){} }
    });
}catch(e){}

var nicoLyrRafOn = false;
var nicoLyrRafTok = 0;
try{ window.__nicoLyrSyncV = '1.88.68'; }catch(e){}
/* 只要「在放歌 + 弹幕开着 + 歌词条真的可见」就逐帧跟时间轴，而且只在行变了才碰 DOM。
   以前这里还要求面板处于打开状态，手机端收起面板后就只剩 900ms 的兜底轮询，
   歌词最多晚将近一秒才换行，听起来就是音画不同频。 */
function nicoLyrRafNeed(){
    try{
        if(!(au && !au.paused && !au.ended)) return false;
        if(danmuEnabled !== true) return false;
        if(document.visibilityState === 'hidden') return false;
        if(!LBl || !LBl.band || !LBl.els || !LBl.els.length) return false;
        if(LBl.suspended) return false;
        if(!nicoLyrics.length) return false;
        if(LBl.band.style && LBl.band.style.display === 'none') return false;
        return true;
    }catch(e){ return false; }
}
function nicoLyrRafLoop(tok){
    if(tok !== nicoLyrRafTok) return;
    var need = false;
    try{
        LBl.rafBeat = Date.now();
        need = nicoLyrRafNeed();
        if(need) updLyric();
    }catch(e){}
    if(need){
        try{ requestAnimationFrame(function(){ nicoLyrRafLoop(tok); }); }
        catch(e){ if(tok === nicoLyrRafTok) nicoLyrRafOn = false; }
    }else{
        if(tok === nicoLyrRafTok) nicoLyrRafOn = false;
    }
}
/* 逐帧循环到底还在不在跑：手机锁屏、切 App、浏览器后台标签都会把 rAF 直接冻住，
   这时 nicoLyrRafOn 还是 true 却再也不回调，只靠「它开着」判断就会永远不再更新歌词。
   用一帧心跳（rafBeat）超时来识别「假活」，交给 1.2s 兜底定时器强制重启。 */
function nicoLyrRafAlive(){
    return !!nicoLyrRafOn && (Date.now() - (LBl.rafBeat || 0) < 600);
}
function nicoLyrRafKick(force){
    if(!force && nicoLyrRafAlive()) return;
    if(!nicoLyrRafNeed()){
        // 暂停/隐藏时不空转，但把当前行对齐一次，恢复播放时不会停在上一句
        nicoLyrRafOn = false;
        nicoLyrRafTok++;                        // 让可能还挂着的旧帧回调作废，避免两套循环并存
        try{ if(au && au.paused && danmuEnabled && LBl && LBl.els && LBl.els.length) updLyric(true); }catch(e){}
        return;
    }
    nicoLyrRafTok++;                            // 重启：旧 token 的帧回调会在下一帧自己退出
    var tok = nicoLyrRafTok;
    nicoLyrRafOn = true;
    // 这里故意不刷 rafBeat：心跳只由真帧回调写，否则「排了帧但一帧都没跑」会被误判成活着
    try{ requestAnimationFrame(function(){ nicoLyrRafLoop(tok); }); }
    catch(e){ if(tok === nicoLyrRafTok) nicoLyrRafOn = false; }
}
/* 逐帧循环被浏览器冻住（锁屏、切 App、后台标签、省电模式）时的低速兜底：
   每 250ms 对齐一次，rAF 一恢复就自己退出，不留第二套常驻循环。 */
function nicoLyrSoftStop(){
    if(LBl.softTimer){ try{ clearTimeout(LBl.softTimer); }catch(e){} LBl.softTimer = 0; }
}
function nicoLyrSoftLoop(){
    LBl.softTimer = 0;
    if(nicoLyrRafAlive()) return;                            // 真帧回来了，兜底退出
    if(!nicoLyrRafNeed()) return;                            // 暂停/隐藏/挂起，不空转
    try{ updLyric(); }catch(e){}
    LBl.softTimer = setTimeout(nicoLyrSoftLoop, 250);
}
function nicoLyrTickOnce(){
    window.__nicoLyrTick = setTimeout(nicoLyrTickOnce, nicoGenBusy ? 2000 : 1200);
    // 先按「上一帧的心跳」判断循环是不是真的还活着，再决定是否强制重启
    var alive = false;
    try{ alive = nicoLyrRafAlive(); }catch(e){}
    try{ if(typeof nicoLyrRafKick === 'function') nicoLyrRafKick(alive ? false : true); }catch(e){}
    if(nicoGenBusy) return;
    try{ if(document.visibilityState === 'hidden'){ nicoLyrSoftStop(); return; } }catch(e){}
    // 循环没在正常跑：先当场对齐一次，再拉一个 250ms 的低速兜底，避免整段歌词不动
    if(!alive){
        try{ updLyric(true); }catch(e){}
        if(!LBl.softTimer){ try{ nicoLyrSoftLoop(); }catch(e){} }
    }else{
        nicoLyrSoftStop();
    }
    try{ nicoSyncSuspend(); }catch(e){}
}
try{ if(window.__nicoLyrTick) clearInterval(window.__nicoLyrTick); }catch(e){}
nicoLyrTickOnce();

/* 播放状态一变就当场对齐一次再交给逐帧循环，拖动进度条、暂停、切歌都不会停在上一句 */
(function(){
    if(!au || !au.addEventListener) return;
    var evts = ['play','playing','pause','seeking','seeked','ratechange','ended','emptied','waiting'];
    var onEvt = function(){
        try{ if(danmuEnabled && LBl && LBl.els && LBl.els.length) updLyric(true); }catch(e){}
        try{ nicoLyrRafKick(); }catch(e){}
    };
    for(var i = 0; i < evts.length; i++){
        try{ au.addEventListener(evts[i], onEvt); }catch(e){}
    }
    window.addEventListener('pageshow', onEvt);
    document.addEventListener('visibilitychange', function(){
        if(document.visibilityState !== 'hidden'){
            LBl.rafBeat = 0;         // 回前台：先把心跳标记成「停过」，onEvt 会强制重启逐帧循环
            onEvt();
        }
    });
})();

var _origLoadP = loadP;
loadP = function(){
    _origLoadP();
    var s = playlist[cIdx];
    LBl.key = '';
    if(s) fetchDanmuLyrics(s.name, s.artist || '', s.sid || '', s.src || '');
    try{ updLyric(); }catch(e){}
};

try{ var _cs = playlist[cIdx]; if(_cs) fetchDanmuLyrics(_cs.name, _cs.artist || '', _cs.sid || '', _cs.src || ''); }catch(e){}

var nicoToast = document.createElement('div');
nicoToast.className = 'nico-toast';
document.body.appendChild(nicoToast);
var nicoToastT = null;

function nicoShowToast(msg, actText, actFn, dur){
    nicoToast.textContent = msg;
    nicoToast.style.pointerEvents = 'none';
    if(actText){
        var act = document.createElement('span');
        act.className = 'nico-toast-act';
        act.textContent = actText;
        act.addEventListener('click', function(ev){
            try{ ev.stopPropagation(); ev.preventDefault(); }catch(e){}
            try{ if(actFn) actFn(); }catch(e){}
            nicoToast.classList.remove('show');
            nicoToast.style.pointerEvents = 'none';
        });
        nicoToast.appendChild(act);
        nicoToast.style.pointerEvents = 'auto';
    }
    nicoToast.classList.add('show');
    clearTimeout(nicoToastT);
    nicoToastT = setTimeout(function(){
        nicoToast.classList.remove('show');
        nicoToast.style.pointerEvents = 'none';
    }, dur || (actText ? 5000 : 1400));
}

function nicoDB(){
    return new Promise(function(res, rej){
        try{
            var req = window.indexedDB.open('nicoDrawPanel', 5);
            req.onupgradeneeded = function(){
                try{
                    var db = req.result;
                    if(!db.objectStoreNames.contains('images')) db.createObjectStore('images');
                    if(!db.objectStoreNames.contains('gallery')) db.createObjectStore('gallery');
                    if(!db.objectStoreNames.contains('profile')) db.createObjectStore('profile');
                    if(!db.objectStoreNames.contains('playlists')) db.createObjectStore('playlists');
                    if(!db.objectStoreNames.contains('audio')) db.createObjectStore('audio');
                }catch(e){}
            };
            req.onsuccess = function(){ res(req.result); };
            req.onerror = function(){ rej(req.error); };
        }catch(e){ rej(e); }
    });
}
function nicoIdbSet(store, key, dataURL){
    var p = nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction(store, 'readwrite');
                tx.objectStore(store).put(dataURL, key);
                tx.oncomplete = res; tx.onerror = function(){ rej(tx.error); };
            }catch(e){ rej(e); }
        });
    });
    if(store !== 'audio'){ try{ p.then(function(){ nicoCloudTouch(); }, function(){}); }catch(e){} }
    return p;
}
function nicoIdbGet(store, key){
    return nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction(store, 'readonly');
                var rq = tx.objectStore(store).get(key);
                rq.onsuccess = function(){ res(rq.result); };
                rq.onerror = function(){ rej(rq.error); };
            }catch(e){ rej(e); }
        });
    });
}
function nicoIdbDel(store, key){
    var p = nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction(store, 'readwrite');
                tx.objectStore(store).delete(key);
                tx.oncomplete = res; tx.onerror = function(){ rej(tx.error); };
            }catch(e){ rej(e); }
        });
    });
    if(store !== 'audio'){ try{ p.then(function(){ nicoCloudTouch(); }, function(){}); }catch(e){} }
    return p;
}
function nicoIdbAll(store){
    return nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction(store, 'readonly');
                var cur = tx.objectStore(store).openCursor();
                var out = [];
                cur.onsuccess = function(){
                    var c = cur.result;
                    if(c){ out.push({key: c.key, value: c.value}); c.continue(); }
                    else res(out);
                };
                cur.onerror = function(){ rej(cur.error); };
            }catch(e){ rej(e); }
        });
    });
}

/* ===== 全曲本地缓存：IndexedDB(store: audio) + LRU + 单队列低优先级下载 ===== */
var NICO_AU_IDX_KEY = 'nico-au-index';
var NICO_AU_MAX_ITEMS = 80;
var NICO_AU_MAX_BYTES = 900 * 1024 * 1024;
var NICO_AU_MAX_FILE = 60 * 1024 * 1024;
var nicoAuIndex = {};
var nicoAuKnown = {};
var nicoAuMem = {};
var nicoAuMemQ = [];
var nicoAuBytes = 0;
var nicoAuQ = [];
var nicoAuQueued = {};
var nicoAuRun = false;

(function nicoAuLoadIndex(){
    try{
        var raw = localStorage.getItem(NICO_AU_IDX_KEY);
        if(!raw) return;
        var o = JSON.parse(raw) || {};
        for(var k in o){
            if(!o.hasOwnProperty(k)) continue;
            nicoAuIndex[k] = o[k] || {};
            nicoAuKnown[k] = 1;
            nicoAuBytes += (o[k] && o[k].size) || 0;
        }
    }catch(e){}
})();
function nicoAuSaveIndex(){
    try{
        var o = {};
        for(var k in nicoAuIndex){ if(nicoAuIndex.hasOwnProperty(k)) o[k] = nicoAuIndex[k]; }
        localStorage.setItem(NICO_AU_IDX_KEY, JSON.stringify(o));
    }catch(e){}
}
function nicoAuMemFree(sid){
    var u = nicoAuMem[sid];
    if(u){ try{ URL.revokeObjectURL(u); }catch(e){} delete nicoAuMem[sid]; }
    var i = nicoAuMemQ.indexOf(sid);
    if(i >= 0) nicoAuMemQ.splice(i, 1);
}
function nicoAuMemTouch(sid, url){
    nicoAuMemFree(sid);
    nicoAuMem[sid] = url;
    nicoAuMemQ.push(sid);
    while(nicoAuMemQ.length > 6) nicoAuMemFree(nicoAuMemQ[0]);
}
function nicoAuGet(sid){
    sid = String(sid || '');
    if(!sid) return Promise.resolve('');
    if(nicoAuMem[sid]){
        var i = nicoAuMemQ.indexOf(sid);
        if(i >= 0){ nicoAuMemQ.splice(i, 1); nicoAuMemQ.push(sid); }
        return Promise.resolve(nicoAuMem[sid]);
    }
    if(!nicoAuKnown[sid]) return Promise.resolve('');
    return nicoIdbGet('audio', sid).then(function(rec){
        if(!rec || !rec.blob){ delete nicoAuKnown[sid]; delete nicoAuIndex[sid]; nicoAuSaveIndex(); return ''; }
        var u = '';
        try{ u = URL.createObjectURL(rec.blob); }catch(e){ return ''; }
        if(!u) return '';
        nicoAuMemTouch(sid, u);
        return u;
    }).catch(function(){ return ''; });
}
function nicoAuBlobDur(blob){
    return new Promise(function(res){
        var u = '', el = null, done = false;
        function fin(d){
            if(done) return;
            done = true;
            try{ if(el){ el.onloadedmetadata = el.onerror = null; try{ el.removeAttribute('src'); }catch(e){} try{ el.load(); }catch(e){} } }catch(e){}
            try{ if(u) URL.revokeObjectURL(u); }catch(e){}
            res(d || 0);
        }
        try{
            u = URL.createObjectURL(blob);
            el = document.createElement('audio');
            el.preload = 'metadata';
            el.onloadedmetadata = function(){ fin(isFinite(el.duration) ? el.duration : 0); };
            el.onerror = function(){ fin(0); };
            el.src = u;
            setTimeout(function(){ fin(0); }, 6000);
        }catch(e){ fin(0); }
    });
}
function nicoAuFetchBlob(url, maxBytes){
    var cap = maxBytes || NICO_AU_MAX_FILE;
    var ctl = null, tm = null;
    try{ ctl = new AbortController(); }catch(e){}
    tm = setTimeout(function(){ try{ if(ctl) ctl.abort(); }catch(e){} }, 120000);
    var opt = { cache: 'no-store' };
    if(ctl) opt.signal = ctl.signal;
    return fetch(url, opt).then(function(r){
        if(!r || !r.ok) throw new Error('http ' + (r ? r.status : '0'));
        var ct = String((r.headers && r.headers.get && r.headers.get('content-type')) || '').toLowerCase();
        if(ct.indexOf('text/html') >= 0 || ct.indexOf('json') >= 0) throw new Error('not audio');
        var len = parseInt((r.headers && r.headers.get && r.headers.get('content-length')) || '0', 10);
        if(len && len > cap) throw new Error('too big');
        if(r.body && r.body.getReader && len > 0){
            var reader = r.body.getReader(), chunks = [], got = 0;
            return (function pump(){
                return reader.read().then(function(step){
                    if(step.done) return new Blob(chunks, { type: ct || 'audio/mpeg' });
                    got += step.value.length;
                    if(got > cap){ try{ reader.cancel(); }catch(e){} throw new Error('too big'); }
                    chunks.push(step.value);
                    return pump();
                });
            })();
        }
        return r.blob();
    }).finally(function(){ clearTimeout(tm); });
}
function nicoAuTrim(){
    var keys = Object.keys(nicoAuIndex);
    if(keys.length <= NICO_AU_MAX_ITEMS && nicoAuBytes <= NICO_AU_MAX_BYTES) return;
    keys.sort(function(a, b){ return ((nicoAuIndex[a] && nicoAuIndex[a].ts) || 0) - ((nicoAuIndex[b] && nicoAuIndex[b].ts) || 0); });
    var i = 0;
    while(i < keys.length && (Object.keys(nicoAuIndex).length > NICO_AU_MAX_ITEMS || nicoAuBytes > NICO_AU_MAX_BYTES)){
        var sid = keys[i++];
        var rec = nicoAuIndex[sid];
        if(!rec) continue;
        nicoAuBytes -= (rec.size || 0);
        delete nicoAuIndex[sid];
        delete nicoAuKnown[sid];
        nicoAuMemFree(sid);
        nicoIdbDel('audio', sid).catch(function(){});
    }
    if(nicoAuBytes < 0) nicoAuBytes = 0;
    nicoAuSaveIndex();
}
function nicoAuStore(sid, blob, meta){
    sid = String(sid || '');
    if(!sid || !blob || !blob.size) return Promise.resolve(false);
    var rec = { blob: blob, size: blob.size, ts: Date.now(), dur: (meta && meta.dur) || 0, name: (meta && meta.name) || '' };
    function ok(){
        var old = nicoAuIndex[sid];
        if(old) nicoAuBytes -= (old.size || 0);
        nicoAuIndex[sid] = { size: rec.size, ts: rec.ts, dur: rec.dur, name: rec.name };
        nicoAuKnown[sid] = 1;
        nicoAuBytes += rec.size;
        nicoAuSaveIndex();
        nicoAuTrim();
        return true;
    }
    return nicoIdbSet('audio', sid, rec).then(ok).catch(function(){
        var keys = Object.keys(nicoAuIndex).sort(function(a, b){ return ((nicoAuIndex[a] && nicoAuIndex[a].ts) || 0) - ((nicoAuIndex[b] && nicoAuIndex[b].ts) || 0); });
        var kill = keys.slice(0, Math.max(1, Math.ceil(keys.length / 2)));
        for(var i = 0; i < kill.length; i++){
            var k = kill[i], r = nicoAuIndex[k];
            if(r) nicoAuBytes -= (r.size || 0);
            delete nicoAuIndex[k];
            delete nicoAuKnown[k];
            nicoAuMemFree(k);
            nicoIdbDel('audio', k).catch(function(){});
        }
        if(nicoAuBytes < 0) nicoAuBytes = 0;
        nicoAuSaveIndex();
        return nicoIdbSet('audio', sid, rec).then(ok).catch(function(){ return false; });
    });
}
function nicoAuNotify(sid, job, dur){
    try{
        var cur = playlist[cIdx];
        if(!cur || String(cur.sid || '') !== String(sid)) return;
        var nm = (job && job.name) || cur.name || '这首';
        nicoShowToast('「' + nm + '」已全曲缓存到本地' + (dur ? '（' + Math.round(dur) + 's）' : ''), null, null, 1500);
    }catch(e){}
}
function nicoAuDo(sid, job){
    if(!job || !job.url) return Promise.resolve();
    if(nicoAuKnown[sid]) return Promise.resolve();
    return nicoAuFetchBlob(job.url, NICO_AU_MAX_FILE).then(function(blob){
        return nicoAuBlobDur(blob).then(function(d){
            var expect = job.dur || 0;
            if(d && d < 45 && expect > 90) return false;
            if(!d && expect > 90 && blob.size < expect * 3000) return false;
            return nicoAuStore(sid, blob, { dur: Math.round(d || expect || 0), name: job.name }).then(function(ok){
                if(ok) nicoAuNotify(sid, job, d || expect);
                return ok;
            });
        });
    }).catch(function(){ return false; });
}
function nicoAuKick(){
    if(nicoAuRun || !nicoAuQ.length) return;
    try{
        var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if(c && (c.saveData || /(^|-)2g$/i.test(String(c.effectiveType || '')))){ nicoAuQueued = {}; nicoAuQ.length = 0; return; }
    }catch(e){}
    try{
        if(au && !au.paused && !(au.currentTime > 15)){
            setTimeout(function(){ try{ nicoAuKick(); }catch(e){} }, 8000);
            return;
        }
    }catch(e){}
    nicoAuRun = true;
    var sid = nicoAuQ.shift();
    var job = nicoAuQueued[sid];
    delete nicoAuQueued[sid];
    setTimeout(function(){
        var p;
        try{ p = nicoAuDo(sid, job); }catch(e){ p = Promise.resolve(); }
        p.then(function(){}, function(){}).then(function(){ nicoAuRun = false; nicoAuKick(); });
    }, 1200);
}
function nicoAuQueue(sid, url, dur, name){
    sid = String(sid || '');
    url = String(url || '');
    if(!sid || !url) return;
    if(/^blob:/i.test(url)) return;
    if(nicoAuKnown[sid] || nicoAuQueued[sid]) return;
    nicoAuQueued[sid] = { url: url, dur: dur || 0, name: name || '' };
    nicoAuQ.push(sid);
    nicoAuKick();
}
var nicoAuSwapping = false;
var nicoSwapGuardUntil = 0;
/* ===== v1.88.52 导出：整首原曲 / 铃声片段 =====
   浏览器无权把音频写进系统铃声，这里只负责「截好片段、导出成文件」，
   安卓放 Ringtones 目录、iPhone 走库乐队即可。 */
var nicoDlUI = null, nicoDlBuf = null, nicoDlBufKey = '', nicoDlBusy = false;
function nicoDlSongNow(){
    try{
        if(typeof playlist !== 'undefined' && playlist && playlist.length){
            var x = playlist[cIdx];
            if(x) return x;
        }
    }catch(e){}
    return null;
}
function nicoDlClearName(s){
    var n = String((s && s.name) || 'nico').replace(/[\\/:*?"<>|\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
    var a = String((s && s.artist) || '').replace(/[\\/:*?"<>|\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
    return (a ? (n + ' - ' + a) : n) || 'nico';
}
function nicoDlExt(type, url){
    var t = String(type || '').toLowerCase(), u = String(url || '').toLowerCase();
    if(t.indexOf('mpeg') >= 0 || t.indexOf('mp3') >= 0) return 'mp3';
    if(t.indexOf('mp4') >= 0 || t.indexOf('m4a') >= 0 || t.indexOf('aac') >= 0) return 'm4a';
    if(t.indexOf('flac') >= 0) return 'flac';
    if(t.indexOf('wav') >= 0) return 'wav';
    if(t.indexOf('ogg') >= 0) return 'ogg';
    var m = u.match(/\.(mp3|m4a|aac|flac|wav|ogg)(\?|$)/);
    return m ? m[1] : 'mp3';
}
function nicoDlBitrate(blob, dur){
    try{
        var d = Number(dur) || 0, b = Number(blob && blob.size) || 0;
        if(!(d > 20) || !(b > 8192)) return 0;
        var k = Math.round(b * 8 / d / 1000);
        return (k > 20 && k < 1200) ? k : 0;
    }catch(e){ return 0; }
}
function nicoDlSec(v){ var n = Math.max(0, Math.floor(Number(v) || 0)); return Math.floor(n / 60) + ':' + ('0' + (n % 60)).slice(-2); }
function nicoDlSetSt(t, bad){
    try{
        if(!nicoDlUI) return;
        nicoDlUI.st.textContent = t || '';
        if(bad){
            /* 失败必须一眼看得见：抽屉底下一行小灰字用户根本注意不到 */
            nicoDlUI.st.style.cssText = 'margin-top:10px;font-size:12.5px;line-height:1.62;padding:9px 11px;border-radius:10px;background:rgba(214,69,69,.13);color:#d64545;font-weight:500;word-break:break-word;';
        }else{
            nicoDlUI.st.style.cssText = 'margin-top:9px;font-size:12px;line-height:1.5;min-height:16px;opacity:.62;word-break:break-word;';
        }
    }catch(e){}
}
function nicoDlFetchRaw(song){
    var u = String((song && song.url) || '');
    if(!u) return Promise.reject(new Error('这首歌还没有可用的音源，先在列表里点一下 ↻ 重新取一次'));
    if(u.indexOf('data:') === 0 || u.indexOf('blob:') === 0){
        return fetch(u, { cache: 'no-store' }).then(function(r){
            if(!r.ok) throw new Error('读取本地音频失败（http ' + r.status + '）');
            return r.blob();
        });
    }
    return nicoAuFetchBlob(u, 120 * 1024 * 1024);
}
function nicoDlBlob(song){
    var sid = String((song && song.sid) || '');
    if(!(sid && nicoAuKnown[sid])) return nicoDlFetchRaw(song);
    return nicoIdbGet('audio', sid).then(function(rec){
        if(!rec || !rec.blob || rec.blob.size < 4096) return nicoDlFetchRaw(song);
        /* 缓存键是裸 sid，跨平台会撞号：先核对时长，差太多就老老实实走直链 */
        return nicoAuBlobDur(rec.blob).then(function(d){
            var want = Number((song && song.dur) || 0);
            /* 只有「缓存明显是个不到 45 秒的试听片段、而这歌本该更长」才丢掉重取，
               以前按 ±30 秒硬比，API 时长略有偏差就会误判成撞号，白白去撞跨域墙 */
            if(d && d < 45 && want > 90) return nicoDlFetchRaw(song);
            /* 缓存里若是 96~128k 的试听源，听感明显发糊：先试一次直链，
               拿不到再退回缓存，保证不会因为换源失败而导不出来 */
            var kb = d ? Math.round(rec.blob.size * 8 / d / 1000) : 0;
            if(d > 60 && kb > 0 && kb < 100){
                return nicoDlFetchRaw(song).catch(function(){ return rec.blob; });
            }
            return rec.blob;
        });
    }).catch(function(){ return nicoDlFetchRaw(song); });
}
function nicoDlDecode(blob){
    return blob.arrayBuffer().then(function(ab){
        var AC = window.AudioContext || window.webkitAudioContext;
        if(!AC) throw new Error('这台设备不支持音频解码');
        /* 源大多是 44.1k，用同采样率的上下文解码，避免先升到设备采样率再降回来；
           老设备不支持指定采样率时退回默认 */
        var ctx = null;
        try{ ctx = new AC({ sampleRate: 44100 }); }catch(e){ ctx = null; }
        if(!ctx){ try{ ctx = new AC(); }catch(e){ ctx = null; } }
        if(!ctx) throw new Error('这台设备不支持音频解码');
        var done = false;
        return new Promise(function(res, rej){
            function ok(b){ if(done) return; done = true; try{ ctx.close(); }catch(e){} res(b); }
            function bad(e){ if(done) return; done = true; try{ ctx.close(); }catch(e){} rej(e || new Error('解码失败')); }
            try{
                var pr = ctx.decodeAudioData(ab, ok, bad);
                if(pr && typeof pr.then === 'function') pr.then(ok, bad);
            }catch(e){ bad(e); }
        });
    });
}
function nicoDlRender(buf, start, dur){
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if(!OAC) return Promise.reject(new Error('这台设备不支持离线渲染'));
    /* 按解码后的真实采样率输出。硬写 44100 会让 48k 的音源再被重采样一次，高频发闷 */
    var sr = Number(buf.sampleRate) || 44100;
    if(!(sr >= 8000 && sr <= 192000)) sr = 44100;
    var total = Number(buf.duration) || 0;
    var st = Math.max(0, Math.min(Number(start) || 0, Math.max(0, total - 1)));
    var sec = Math.max(1, Math.min(Number(dur) || 30, Math.max(1, total - st)));
    var ch = Math.min(2, Math.max(1, buf.numberOfChannels));
    var ctx = new OAC(ch, Math.ceil(sec * sr), sr);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0, st, sec);
    var pr = ctx.startRendering();
    return (pr && pr.then) ? pr : Promise.reject(new Error('渲染失败'));
}
function nicoDlWav(buf){
    var ch = Math.min(2, Math.max(1, buf.numberOfChannels));
    var len = buf.length, sr = buf.sampleRate;
    var ab = new ArrayBuffer(44 + len * ch * 2), dv = new DataView(ab), i, c, v, off = 44;
    function ws(o, str){ for(var j = 0; j < str.length; j++) dv.setUint8(o + j, str.charCodeAt(j)); }
    ws(0, 'RIFF'); dv.setUint32(4, ab.byteLength - 8, true); ws(8, 'WAVE');
    ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, ch, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * ch * 2, true); dv.setUint16(32, ch * 2, true); dv.setUint16(34, 16, true);
    ws(36, 'data'); dv.setUint32(40, len * ch * 2, true);
    var chans = [];
    for(c = 0; c < ch; c++) chans.push(buf.getChannelData(c));
    var q;
    for(i = 0; i < len; i++){
        for(c = 0; c < ch; c++){
            v = chans[c][i];
            v = v < -1 ? -1 : (v > 1 ? 1 : v);
            /* TPDF 抖动：32bit 浮点降到 16bit 时补一点三角噪声，低电平细节不被量化吃掉 */
            q = Math.round(v * 32767 + (Math.random() - Math.random()) * 0.5);
            if(q > 32767) q = 32767;
            else if(q < -32768) q = -32768;
            dv.setInt16(off, q, true);
            off += 2;
        }
    }
    return new Blob([ab], { type: 'audio/wav' });
}
function nicoDlIsMobile(){
    try{
        if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return true;
        if(navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)) return true;
    }catch(e){}
    return false;
}
function nicoDlFileOf(blob, name){
    try{ if(typeof File === 'function') return new File([blob], name, { type: blob.type || 'audio/wav' }); }catch(e){}
    return null;
}
function nicoDlCanShare(){
    try{
        if(!navigator.share || !navigator.canShare) return false;
        var f = nicoDlFileOf(new Blob(['nico'], { type: 'audio/wav' }), 'n.wav');
        return !!(f && navigator.canShare({ files: [f] }));
    }catch(e){ return false; }
}
function nicoDlSaveTap(){
    var last = nicoDlUI && nicoDlUI._last;
    if(!last) return;
    var f = nicoDlFileOf(last.blob, last.name);
    if(f && nicoDlCanShare()){
        try{
            navigator.share({ files: [f], title: last.name }).then(function(){
                nicoDlClose();
                try{ nicoShowToast('已交给系统保存', '', null, 2400); }catch(e){}
            }).catch(function(err){
                if(String((err && err.name) || '') === 'AbortError') return;
                nicoDlSave(last.blob, last.name);
            });
            return;
        }catch(e){}
    }
    /* 关键：这里是在按钮点击的手势里同步触发，手机上才肯真的存 */
    nicoDlSave(last.blob, last.name);
}
function nicoDlOpenBlob(){
    var last = nicoDlUI && nicoDlUI._last;
    if(!last) return;
    try{
        var u = URL.createObjectURL(last.blob);
        var w = null;
        try{ w = window.open(u, '_blank'); }catch(e){}
        if(!w){ nicoDlSetSt('浏览器拦了弹出窗口，改用上面的「保存文件」按钮', true); return; }
        setTimeout(function(){ try{ URL.revokeObjectURL(u); }catch(e){} }, 180000);
        nicoDlSetSt('已在新标签打开。长按音频可以「存储到文件」或分享。');
    }catch(e){ nicoDlSetSt('打开失败：' + String((e && e.message) || e), true); }
}
function nicoDlSave(blob, name){
    var u = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = u; a.download = name; a.rel = 'noopener';
    a.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
    document.body.appendChild(a);
    try{ a.click(); }catch(e){}
    setTimeout(function(){ try{ URL.revokeObjectURL(u); }catch(e){} try{ a.remove(); }catch(e){} }, 8000);
}
function nicoDlBuild(){
    if(nicoDlUI) return nicoDlUI;
    var css = [
        '#nico-dl-mask{position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.42);opacity:0;pointer-events:none;transition:opacity .18s ease;}',
        '#nico-dl-mask.on{opacity:1;pointer-events:auto;}',
        '#nico-dl-card{box-sizing:border-box;width:100%;max-width:480px;max-height:calc(100% - 16px);overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--nico-dl-bg,#fff);color:var(--nico-dl-fg,#111);border-radius:20px 20px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -12px 44px rgba(0,0,0,.26);transform:translateY(20px);transition:transform .22s cubic-bezier(.2,.8,.3,1);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",sans-serif;}',
        '@media(min-width:700px){#nico-dl-mask{align-items:center;}#nico-dl-card{border-radius:20px;}}',
        '#nico-dl-mask.on #nico-dl-card{transform:none;}',
        '#nico-dl-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;}',
        '#nico-dl-hd b{font-size:15px;font-weight:700;letter-spacing:.2px;}',
        '#nico-dl-x{width:28px;height:28px;flex:0 0 28px;border:0;border-radius:50%;background:var(--nico-dl-fill,#f4f4f5);color:inherit;font-size:16px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;}',
        '#nico-dl-x:active{opacity:.6;}',
        '#nico-dl-name{margin:10px 0 0;font-size:14px;font-weight:600;line-height:1.35;word-break:break-all;}',
        '#nico-dl-meta{margin-top:2px;font-size:12px;opacity:.55;}',
        '.nico-dl-sec{margin-top:14px;padding-top:13px;border-top:1px solid rgba(128,128,128,.2);}',
        '.nico-dl-lb{font-size:11.5px;letter-spacing:.4px;opacity:.5;margin-bottom:9px;}',
        '.nico-dl-row{display:flex;align-items:center;gap:10px;margin:9px 0;font-size:12px;}',
        '.nico-dl-row .k{flex:0 0 30px;opacity:.5;}',
        '.nico-dl-row .v{flex:0 0 44px;text-align:right;font-variant-numeric:tabular-nums;opacity:.7;}',
        '.nico-dl-row input[type=range]{flex:1 1 auto;min-width:0;height:20px;accent-color:var(--nico-dl-fg,#111);background:transparent;}',
        '.nico-dl-btn{width:100%;margin-top:11px;padding:11px 12px;border:0;border-radius:12px;font-size:13.5px;font-weight:600;cursor:pointer;background:var(--nico-dl-fill,#f4f4f5);color:inherit;}',
        '.nico-dl-btn.primary{background:var(--nico-dl-ink,#111);color:var(--nico-dl-on,#fff);}',
        '.nico-dl-btn:active{opacity:.72;}',
        '.nico-dl-btn[disabled]{opacity:.45;pointer-events:none;}',
        '.nico-dl-tip{margin-top:11px;font-size:11.5px;line-height:1.65;opacity:.5;}',
        '#nico-dl-st{margin-top:9px;font-size:12px;line-height:1.5;min-height:16px;opacity:.62;word-break:break-all;}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'nico-dl-style';
    st.textContent = css;
    document.head.appendChild(st);

    var mask = document.createElement('div');
    mask.id = 'nico-dl-mask';
    mask.innerHTML = [
        '<div id="nico-dl-card">',
        '  <div id="nico-dl-hd"><b>导出</b><button id="nico-dl-x" type="button" aria-label="关闭">&times;</button></div>',
        '  <div id="nico-dl-name">—</div>',
        '  <div id="nico-dl-meta"></div>',
        '  <div class="nico-dl-sec">',
        '    <div class="nico-dl-lb">整首原曲</div>',
        '    <button class="nico-dl-btn" id="nico-dl-full" type="button">导出整首（原始音质）</button>',
        '  </div>',
        '  <div class="nico-dl-sec">',
        '    <div class="nico-dl-lb">铃声片段</div>',
        '    <div class="nico-dl-row"><span class="k">起点</span><input id="nico-dl-start" type="range" min="0" max="300" step="1" value="0" aria-label="铃声起点"><span class="v" id="nico-dl-startv">0:00</span></div>',
        '    <div class="nico-dl-row"><span class="k">时长</span><input id="nico-dl-dur" type="range" min="5" max="40" step="1" value="30" aria-label="铃声时长"><span class="v" id="nico-dl-durv">30 秒</span></div>',
        '    <button class="nico-dl-btn primary" id="nico-dl-cut" type="button">导出铃声（WAV，44.1kHz）</button>',
        '    <div class="nico-dl-tip">安卓：把文件放进 Ringtones 文件夹，或「设置 → 声音 → 铃声 → 本地音乐」里选。<br>iPhone：在「文件」里分享到库乐队 → 长按 → 共享 → 电话铃声。</div>',
        '  </div>',
        '  <div id="nico-dl-st"></div>',
        '  <button class="nico-dl-btn primary" id="nico-dl-save" type="button" style="display:none;">保存文件</button>',
        '  <button class="nico-dl-btn" id="nico-dl-open" type="button" style="display:none;">在浏览器里打开（长按可存）</button>',
        '  <button class="nico-dl-btn" id="nico-dl-retry" type="button" style="display:none;">重试</button>',
        '</div>'
    ].join('');
    document.body.appendChild(mask);

    var ui = {
        mask: mask,
        card: mask.querySelector('#nico-dl-card'),
        name: mask.querySelector('#nico-dl-name'),
        meta: mask.querySelector('#nico-dl-meta'),
        start: mask.querySelector('#nico-dl-start'),
        startv: mask.querySelector('#nico-dl-startv'),
        dur: mask.querySelector('#nico-dl-dur'),
        durv: mask.querySelector('#nico-dl-durv'),
        full: mask.querySelector('#nico-dl-full'),
        cut: mask.querySelector('#nico-dl-cut'),
        save: mask.querySelector('#nico-dl-save'),
        open: mask.querySelector('#nico-dl-open'),
        retry: mask.querySelector('#nico-dl-retry'),
        st: mask.querySelector('#nico-dl-st')
    };
    nicoDlUI = ui;
    if(!window.__nicoDlFitBound){
        window.__nicoDlFitBound = 1;
        var nicoDlOnFit = function(){ try{ if(nicoDlUI && nicoDlUI.mask.classList.contains('on')) nicoDlFit(); }catch(e){} };
        window.addEventListener('resize', nicoDlOnFit, { passive: true });
        window.addEventListener('orientationchange', nicoDlOnFit, { passive: true });
        try{
            if(window.visualViewport){
                window.visualViewport.addEventListener('resize', nicoDlOnFit, { passive: true });
                window.visualViewport.addEventListener('scroll', nicoDlOnFit, { passive: true });
            }
        }catch(e){}
    }
    mask.querySelector('#nico-dl-x').onclick = nicoDlClose;
    mask.addEventListener('click', function(e){ if(e.target === mask) nicoDlClose(); });
    ui.start.addEventListener('input', function(){
        ui.startv.textContent = nicoDlSec(ui.start.value);
        nicoDlSyncDurMax();
    });
    ui.dur.addEventListener('input', function(){
        ui.durv.textContent = ui.dur.value + ' 秒';
        nicoDlSyncDurMax();
    });
    ui.full.addEventListener('click', function(){ nicoDlFull(); });
    ui.save.addEventListener('click', function(){ nicoDlSaveTap(); });
    ui.open.addEventListener('click', function(){ nicoDlOpenBlob(); });
    ui.retry.addEventListener('click', function(){
        var f = ui._retry;
        if(!f) return;
        ui.retry.style.display = 'none';
        try{ f(); }catch(e){}
    });
    ui.cut.addEventListener('click', function(){ nicoDlCut(); });
    return ui;
}
function nicoDlPaintTheme(){
    try{
        var pn = document.getElementById('Nico-Draw-Panel');
        if(!pn || !nicoDlUI) return;
        var cs = getComputedStyle(pn);
        var gv = function(k, d){ var v = cs.getPropertyValue(k); return (v && String(v).trim()) || d; };
        nicoDlUI.mask.style.setProperty('--nico-dl-bg', gv('--m-bg', '#fff'));
        nicoDlUI.mask.style.setProperty('--nico-dl-fg', gv('--m-fg', '#111'));
        nicoDlUI.mask.style.setProperty('--nico-dl-fill', gv('--m-fill', '#f4f4f5'));
        nicoDlUI.mask.style.setProperty('--nico-dl-ink', gv('--m-ink', '#111'));
        nicoDlUI.mask.style.setProperty('--nico-dl-on', gv('--m-on-ink', '#fff'));
    }catch(e){}
}
function nicoDlSyncDurMax(){
    try{
        var st = Number(nicoDlUI.start.value) || 0, d = Number(nicoDlUI.dur.value) || 30;
        var total = Number(nicoDlUI._total) || 0;
        if(total > 0){
            var left = Math.max(1, Math.floor(total - st));
            var lim = Math.max(5, Math.min(40, left));
            nicoDlUI.dur.max = String(lim);
            if(d > lim) nicoDlUI.dur.value = String(lim);
            nicoDlUI.durv.textContent = nicoDlUI.dur.value + ' 秒';
        }
    }catch(e){}
}
function nicoDlFit(){
    var m = nicoDlUI && nicoDlUI.mask;
    if(!m) return;
    try{
        m.style.transform = 'none';
        m.style.left = '0px'; m.style.top = '0px';
        m.style.right = 'auto'; m.style.bottom = 'auto';
        var vw = window.innerWidth || 360, vh = window.innerHeight || 640;
        var r, k;
        /* 有的主题会给 html/body 加 transform 或 zoom，fixed 的参照系就被换掉了：
           遮罩按整页高度铺开，卡片被 flex-end 推到屏幕外，用户看到的就是"弹窗飞出去、没任何提示"。
           这里按实测矩形反推真实像素，把尺寸和位置掰回视口。 */
        for(k = 0; k < 2; k++){
            m.style.width = vw + 'px';
            m.style.height = vh + 'px';
            r = m.getBoundingClientRect();
            if(Math.abs(r.width - vw) > 2 && r.width > 4) vw = Math.max(160, Math.round(vw * vw / r.width));
            if(Math.abs(r.height - vh) > 2 && r.height > 4) vh = Math.max(200, Math.round(vh * vh / r.height));
        }
        r = m.getBoundingClientRect();
        var dx = -Math.round(r.left), dy = -Math.round(r.top);
        if(dx || dy) m.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        if(nicoDlUI.card) nicoDlUI.card.style.maxHeight = Math.max(200, Math.round(vh * 0.92)) + 'px';
    }catch(e){}
}
function nicoDlOpen(){
    var ui = nicoDlBuild();
    nicoDlPaintTheme();
    var song = nicoDlSongNow();
    if(!song){
        /* 没有正在播放的歌时也把抽屉打开、把原因写在里面，不再只闪一下提示条 */
        ui._song = null; ui._total = 0;
        ui.name.textContent = '还没有正在播放的歌曲';
        ui.meta.textContent = '先在下面的曲目列表里点一首，再回来导出';
        ui.start.max = '600'; ui.start.value = '0'; ui.startv.textContent = '0:00';
        ui.dur.value = '30'; ui.durv.textContent = '30 秒';
        ui.cut.disabled = true; ui.full.disabled = true;
        nicoDlSetSt('列表里点一首歌之后，这两个按钮就能用了');
        nicoDlBusy = false;
        ui.mask.classList.add('on');
        nicoDlFit();
        return;
    }
    var total = Number(song.dur || 0) || (au && isFinite(au.duration) ? Number(au.duration) : 0) || 0;
    ui._total = total;
    ui._song = song;
    ui.name.textContent = song.name || '未命名曲目';
    ui.meta.textContent = (song.artist ? (song.artist + ' · ') : '') + (total ? nicoDlSec(total) : '时长未知') + (song.src ? (' · ' + song.src) : '');
    ui.start.max = String(total ? Math.max(1, Math.floor(total)) : 600);
    ui.start.value = String(Math.max(0, Math.min(Math.floor((au && au.currentTime) || 0), Math.max(0, (total || 600) - 30))));
    ui.startv.textContent = nicoDlSec(ui.start.value);
    ui.dur.value = '30';
    ui.durv.textContent = '30 秒';
    nicoDlSyncDurMax();
    nicoDlSetSt('');
    try{ ui.retry.style.display = 'none'; ui._retry = null; ui.save.style.display = 'none'; ui.open.style.display = 'none'; }catch(e){}
    ui.cut.disabled = false;
    ui.full.disabled = false;
    nicoDlBusy = false;
    ui.mask.classList.add('on');
    nicoDlFit();
}
function nicoDlClose(){
    try{ if(nicoDlUI) nicoDlUI.mask.classList.remove('on'); }catch(e){}
}
function nicoDlDone(blob, name, note){
    try{ nicoDlUI._last = { blob: blob, name: name }; }catch(e){}
    try{ nicoDlUI.retry.style.display = 'none'; nicoDlUI._retry = null; }catch(e){}
    var info = (blob.size / 1048576).toFixed(1) + ' MB' + (note ? ('，' + note) : '');
    if(nicoDlIsMobile()){
        /* 手机浏览器在异步回调里自己触发下载会被静默丢掉，所以这里只把文件备好，
           等用户点按钮时在真实手势里存 —— 这一步是手机端能不能落地的关键。 */
        nicoDlSetSt('文件已做好（' + info + '）。点下面的按钮存进手机。');
        try{
            nicoDlUI.save.style.display = '';
            nicoDlUI.save.textContent = nicoDlCanShare() ? '保存 / 分享到文件' : '保存文件';
            nicoDlUI.open.style.display = '';
        }catch(e){}
        nicoDlLock(false);
        nicoDlFit();
        return;
    }
    nicoDlSetSt('已导出 ' + name + '（' + info + '）');
    nicoDlSave(blob, name);
    setTimeout(function(){
        nicoDlClose();
        setTimeout(function(){
            try{
                nicoShowToast('已导出 ' + name, '没看到？再存一次', function(){
                    try{ nicoDlSave(blob, name); }catch(e){}
                }, 5200);
            }catch(e){}
        }, 240);
    }, 300);
}
function nicoDlFail(e, retry){
    var m = nicoDlErrMsg(e);
    nicoDlSetSt(m, true);
    nicoDlLock(false);
    try{
        nicoDlUI._retry = retry || null;
        if(nicoDlUI.retry) nicoDlUI.retry.style.display = retry ? '' : 'none';
    }catch(_e){}
    try{ console.warn('[nico-dl] 导出失败', e); }catch(_e){}
}
function nicoDlLock(on){
    nicoDlBusy = !!on;
    try{
        if(!nicoDlUI) return;
        nicoDlUI.cut.disabled = !!on;
        nicoDlUI.full.disabled = !!on;
    }catch(e){}
}
function nicoDlErrMsg(e){
    var raw = String((e && e.message) || e || '出错了');
    var host = '';
    try{
        var sg = (nicoDlUI && nicoDlUI._song);
        if(sg && sg.url && sg.url.indexOf('http') === 0) host = new URL(sg.url).host;
    }catch(_e){}
    if(/Failed to fetch|NetworkError|Load failed|CORS|http 0/i.test(raw)){
        return '音源' + (host ? '（' + host + '）' : '') + '不允许网页直接读取音频，这是浏览器的跨域安全限制，不是插件坏了。办法有两个：①让这首歌在面板里完整播一遍，它会自动存进本地缓存，之后导出就能直接拿到；②在列表里点 ↻ 换一条音源再试。';
    }
    if(/http 4\d\d|http 5\d\d/.test(raw)){
        return '音源服务器拒绝了下载（' + raw + '），这条直链多半已经过期，先在列表里点 ↻ 重新取一次音源再来。';
    }
    if(/not audio/.test(raw)) return '这条地址返回的不是音频文件（可能是版权页或错误页），点 ↻ 重取音源再试。';
    if(/too big/.test(raw)) return '这个文件超过 120MB，暂时不导出。';
    return raw;
}
function nicoDlFull(){
    if(nicoDlBusy) return;
    var song = (nicoDlUI && nicoDlUI._song) || nicoDlSongNow();
    if(!song) return;
    nicoDlLock(true);
    nicoDlSetSt('正在获取音源…');
    nicoDlBlob(song).then(function(blob){
        if(!blob || blob.size < 4096) throw new Error('拿到的音源是空的');
        var ext = nicoDlExt(blob.type, song.url);
        var nm = nicoDlClearName(song) + '.' + ext;
        var kb = nicoDlBitrate(blob, Number(song.dur) || 0);
        var note = kb ? ('源码约 ' + kb + ' kbps' + (kb < 150 ? '，偏低，列表里点 ↻ 可换源' : '')) : '原始文件，未重新编码';
        nicoDlDone(blob, nm, note);
    }).catch(function(e){ nicoDlFail(e, nicoDlFull); });
}
function nicoDlCut(){
    if(nicoDlBusy) return;
    var song = (nicoDlUI && nicoDlUI._song) || nicoDlSongNow();
    if(!song) return;
    var st = Number(nicoDlUI.start.value) || 0;
    var du = Number(nicoDlUI.dur.value) || 30;
    var key = String(song.sid || '') + '|' + String(song.url || '');
    nicoDlLock(true);
    nicoDlSetSt('正在获取音源…');
    var p = (nicoDlBuf && nicoDlBufKey === key) ? Promise.resolve(nicoDlBuf) : nicoDlBlob(song).then(function(blob){
        if(!blob || blob.size < 4096) throw new Error('拿到的音源是空的');
        nicoDlSetSt('正在解码（几分钟的长歌要等几秒）…');
        return nicoDlDecode(blob).then(function(buf){
            nicoDlBuf = buf; nicoDlBufKey = key;
            return buf;
        });
    });
    p.then(function(buf){
        nicoDlSetSt('正在截取片段…');
        return nicoDlRender(buf, st, du);
    }).then(function(out){
        nicoDlSetSt('正在生成文件…');
        var blob = nicoDlWav(out);
        var nm = nicoDlClearName(song) + '（铃声 ' + du + 's）.wav';
        nicoDlDone(blob, nm, (Math.round(out.sampleRate / 100) / 10) + 'kHz / 16bit / ' + out.numberOfChannels + '声道');
    }).catch(function(e){ nicoDlFail(e, nicoDlCut); });
}
try{
    window.nicoExport = {
        open: function(){ try{ nicoDlOpen(); }catch(e){ console.warn(e); } },
        song: function(){ return nicoDlSongNow(); },
        close: function(){ try{ nicoDlClose(); }catch(e){} }
    };
}catch(e){}
function nicoAuSrcOf(s){
    try{
        if(s && s._blob && nicoAuMem[String(s.sid || '')] === s._blob) return s._blob;
    }catch(e){}
    return s ? (s.url || '') : '';
}
function nicoAuBackfill(){
    try{
        var list = [], i;
        for(i = 0; i < playlist.length && list.length < 6; i++){
            var s = playlist[i];
            if(!s || !s.sid) continue;
            var k = String(s.sid);
            if(nicoAuKnown[k] || nicoAuQueued[k]) continue;
            list.push(s);
        }
        if(!list.length) return;
        var t = 0;
        list.forEach(function(s){
            setTimeout(function(){
                try{
                    var k = String(s.sid);
                    if(nicoAuKnown[k] || nicoAuQueued[k]) return;
                    if(s.url && /^https?:/i.test(s.url)){ nicoAuQueue(k, s.url, s.dur || 0, s.name); return; }
                    nicoResolveByNeteaseId(s.sid).then(function(u){
                        if(u) nicoAuQueue(k, u, s.dur || 0, s.name);
                    }).catch(function(){});
                }catch(e){}
            }, 2000 + (t++) * 2500);
        });
    }catch(e){}
}
function nicoAuTrySwap(s){
    if(!s) return;
    var sid = s && s.sid ? String(s.sid) : '';
    if(!sid || !nicoAuKnown[sid] || nicoAuSwapping) return;
    /* v1.88.11：这份缓存登记的时长和这首歌对不上，说明以前把它存错了，直接丢掉，不再拿它顶播 */
    try{
        var ixA = nicoAuIndex[sid] || {};
        var cdA = Number(ixA.dur) || 0, sdA = nicoKnownDur(s) || 0;
        if(cdA > 0 && sdA > 0 && Math.abs(cdA - sdA) > 12){ nicoAuDrop(sid); return; }
        var nmIx = String(ixA.name || '').trim(), nmS = String(s.name || '').trim();
        if(nmIx && nmS){
            var knIx = nicoNormTitle(nmIx), knS = nicoNormTitle(nmS);
            if(knIx && knS && knIx !== knS && knIx.indexOf(knS) < 0 && knS.indexOf(knIx) < 0){ nicoAuDrop(sid); return; }
        }
    }catch(e){}
    nicoAuGet(sid).then(function(u){
        if(!u) return;
        if(playlist[cIdx] !== s) return;
        /* 只有当前装载的确实是这首歌时才允许换源，否则会把别的歌顶掉 */
        if(nicoLoadedKey && nicoLoadedKey !== nicoSongKey(s)) return;
        if(au.src === u) return;
        nicoAuSwapping = true;
        var t = 0, playing = false;
        try{ t = au.currentTime || 0; playing = !au.paused; }catch(e){}
        try{
            au.src = u;
            au.load();
            s._blob = u;
            if(t > 0.3){ try{ au.currentTime = t; }catch(e){} }
            if(playing){ try{ pPlay(); }catch(e){} }
        }catch(e){}
        nicoAuSwapping = false;
    }).catch(function(){ nicoAuSwapping = false; });
}
try{
    window.nicoAudioCache = {
        stats: function(){ return { items: Object.keys(nicoAuIndex).length, bytes: nicoAuBytes, maxItems: NICO_AU_MAX_ITEMS, maxBytes: NICO_AU_MAX_BYTES }; },
        clear: function(){
            var keys = Object.keys(nicoAuIndex);
            for(var i = 0; i < keys.length; i++){
                nicoAuMemFree(keys[i]);
                nicoIdbDel('audio', keys[i]).catch(function(){});
                delete nicoAuIndex[keys[i]];
                delete nicoAuKnown[keys[i]];
            }
            nicoAuBytes = 0;
            nicoAuSaveIndex();
            return keys.length;
        }
    };
}catch(e){}

function nicoCompress(imgData, cb, max){
    if(!max) max = 2560;
    try{
        var img = new window.Image();
        img.onload = function(){
            try{
                var m = max, w = img.naturalWidth, h = img.naturalHeight;
                var scale = Math.min(1, m / Math.max(w, h));
                var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
                var type = (imgData.indexOf('image/png') === 0) ? 'image/png' : 'image/jpeg';
                cb(cv.toDataURL(type, 0.92));
            }catch(e){ cb(imgData); }
        };
        img.onerror = function(){ cb(imgData); };
        img.src = imgData;
    }catch(e){ cb(imgData); }
}

var galleryRoll = panel.querySelector('#nico-gallery-roll');
var galleryAdd = panel.querySelector('.nico-gallery-add');
var galleryRoot = panel.querySelector('.nico-gallery');
var galMore = panel.querySelector('#nico-gal-more');
var galDots = panel.querySelector('#nico-gal-dots');
var galAva = panel.querySelector('#nico-gal-ava');
var galLike = panel.querySelector('.nico-gal-like');
var galLikeN = panel.querySelector('#nico-gal-like-n');
var galSave = panel.querySelector('.nico-gal-save');
var galName = panel.querySelector('#nico-gal-name');
var nicoGalTick = false;
var nicoGalAvaKey = 'nico-galava-v180';
var nicoGalNameKey = 'nico-galname-v180';
var nicoGalOrderKey = 'nico-gal-order-v190';
function nicoGalOrderGet(){
    try{ var v = JSON.parse(localStorage.getItem(nicoGalOrderKey) || '[]'); return Array.isArray(v) ? v : []; }catch(e){ return []; }
}
function nicoGalOrderSet(arr){ try{ localStorage.setItem(nicoGalOrderKey, JSON.stringify(arr || [])); }catch(e){} }
/* 按本地顺序重排；不在顺序表里的新图追加到末尾 */
function nicoGalSort(list){
    list = list || [];
    var ord = nicoGalOrderGet();
    if(!ord.length) return list;
    var map = {}, out = [], i, k;
    for(i = 0; i < list.length; i++) map[String(list[i].key)] = list[i];
    for(i = 0; i < ord.length; i++){
        k = String(ord[i]);
        if(map[k]){ out.push(map[k]); delete map[k]; }
    }
    for(k in map){ if(Object.prototype.hasOwnProperty.call(map, k)) out.push(map[k]); }
    return out;
}
function nicoGalSaveOrder(){
    if(!galleryRoll) return;
    var kids = galleryRoll.children, arr = [], i, k;
    for(i = 0; i < kids.length; i++){
        k = kids[i].getAttribute ? kids[i].getAttribute('data-key') : '';
        if(k) arr.push(k);
    }
    nicoGalOrderSet(arr);
}
/* 管理态：长按 250ms 激活拖动，松手按位移换位 */
function nicoGalDragBind(sl){
    sl.addEventListener('contextmenu', function(e){ try{ e.preventDefault(); e.stopPropagation(); }catch(err){} });
    sl.addEventListener('pointerdown', function(ev){
        if(ev.button != null && ev.button !== 0) return;
        if(!galleryRoll || !galleryRoll.children || galleryRoll.children.length < 2) return;
        var t = ev.target;
        if(t && t.closest && t.closest('.nico-gal-del')) return;
        var s0 = { sl: sl, x0: ev.clientX, y0: ev.clientY, w: galleryRoll.clientWidth || 1, active: false, dx: 0, timer: 0 };
        var winMove = null, winUp = null, onTouch = null;
        function teardown(){
            clearTimeout(s0.timer);
            if(winMove) window.removeEventListener('pointermove', winMove, false);
            if(winUp){
                window.removeEventListener('pointerup', winUp, false);
                window.removeEventListener('pointercancel', winUp, false);
            }
            if(onTouch) sl.removeEventListener('touchmove', onTouch, false);
            winMove = null; winUp = null; onTouch = null;
        }
        s0.timer = setTimeout(function(){
            s0.active = true;
            sl.classList.add('nico-gal-dragging');
            try{ if(navigator.vibrate) navigator.vibrate(8); }catch(e){}
        }, 250);
        /* 只有长按激活后才拦截滚动；平时放行，短滑照常翻页 */
        onTouch = function(e){
            if(!s0.active) return;
            if(e.cancelable) e.preventDefault();
        };
        sl.addEventListener('touchmove', onTouch, { passive: false });
        winMove = function(e){
            if(!s0.active){
                if(Math.abs(e.clientX - s0.x0) > 8 || Math.abs(e.clientY - s0.y0) > 8) teardown();
                return;
            }
            if(e.cancelable) e.preventDefault();
            var kids = galleryRoll.children;
            var idx = Array.prototype.indexOf.call(kids, sl);
            var w = galleryRoll.clientWidth || s0.w;
            var maxR = (kids.length - 1 - idx) * w, maxL = -idx * w;
            var dx = e.clientX - s0.x0;
            if(dx > maxR) dx = maxR;
            if(dx < maxL) dx = maxL;
            s0.dx = dx;
            sl.style.transform = 'translate3d(' + dx + 'px,0,0)';
        };
        winUp = function(){
            var was = s0.active;
            sl.classList.remove('nico-gal-dragging');
            sl.style.transform = '';
            teardown();
            if(!was) return;
            var kids = galleryRoll.children;
            var idx = Array.prototype.indexOf.call(kids, sl);
            var w = galleryRoll.clientWidth || s0.w;
            var steps = Math.round(s0.dx / w);
            var target = idx + steps;
            if(target < 0) target = 0;
            if(target > kids.length - 1) target = kids.length - 1;
            if(target === idx) return;
            var ref = kids[target];
            if(target > idx){ if(ref && ref.nextSibling) galleryRoll.insertBefore(sl, ref.nextSibling); else galleryRoll.appendChild(sl); }
            else { galleryRoll.insertBefore(sl, ref); }
            nicoGalSaveOrder();
            try{ galleryRoll.scrollLeft = (galleryRoll.clientWidth || w) * target; }catch(e){}
            try{ nicoGalDots(galleryRoll.children.length, target); }catch(e){}
            try{ nicoGalFit(); }catch(e){}
            nicoShowToast('已移到第 ' + (target + 1) + ' 张');
        };
        window.addEventListener('pointermove', winMove, { passive: false });
        window.addEventListener('pointerup', winUp, { passive: true });
        window.addEventListener('pointercancel', winUp, { passive: true });
    });
}

function nicoGalAvaGet(){ try{ return localStorage.getItem(nicoGalAvaKey) || ''; }catch(e){ return ''; } }
function nicoGalAvaSet(v){ try{ if(v) localStorage.setItem(nicoGalAvaKey, v); else localStorage.removeItem(nicoGalAvaKey); }catch(e){} }
function nicoGalNameGet(){ try{ return localStorage.getItem(nicoGalNameKey) || ''; }catch(e){ return ''; } }

/* 让滚动容器高度贴合当前这一张，避免短图下方留白 / 长图被截 */
function nicoGalFit(){
    if(!galleryRoll) return;
    var n = galleryRoll.children.length;
    if(!n){ galleryRoll.style.height = 'auto'; return; }
    var w = galleryRoll.clientWidth || 1;
    var idx = Math.round(galleryRoll.scrollLeft / w);
    if(idx < 0) idx = 0;
    if(idx > n - 1) idx = n - 1;
    var sl = galleryRoll.children[idx];
    if(!sl) return;
    var h = sl.offsetHeight;
    if(h > 0){
        var cur = parseFloat(galleryRoll.style.height) || 0;
        if(Math.abs(cur - h) > 1) galleryRoll.style.height = h + 'px';
    }
}
function nicoGalDots(n, idx){
    if(!galDots) return;
    if(n < 2){ galDots.innerHTML = ''; return; }
    var h = '';
    for(var i = 0; i < n; i++) h += '<span class="nico-gal-dot' + (i === idx ? ' on' : '') + '"></span>';
    galDots.innerHTML = h;
}
function nicoGalPaintAva(firstPic){
    if(!galAva) return;
    var av = nicoGalAvaGet();
    var src = av || firstPic || '';
    if(src){
        galAva.style.backgroundImage = 'url("' + src + '")';
        galAva.classList.add('has-pic');
    }else{
        galAva.style.backgroundImage = '';
        galAva.classList.remove('has-pic');
    }
}
function nicoGalPaintName(){
    if(!galName) return;
    var v = nicoGalNameGet();
    if(!v){
        var el = panel.querySelector('.nico-b-id[data-edit="id"]');
        v = el ? (el.textContent || '').trim() : '';
    }
    if(v) galName.textContent = v;
}
function nicoRenderGallery(list){
    if(!galleryRoll) return;
    galleryRoll.innerHTML = '';
    galleryRoll.style.height = '';
    if(!list || !list.length){
        galleryRoll.innerHTML = '<div class="nico-gal-empty">还没有图片，点「上传」添加</div>';
        nicoGalDots(0, 0);
        if(galAva) galAva.classList.remove('has-pic');
        if(galAva) galAva.style.backgroundImage = '';
        return;
    }
    var firstPic = '';
    for(var i = 0; i < list.length; i++){
        (function(item){
            if(!firstPic) firstPic = item.value;
            var sl = document.createElement('div');
            sl.className = 'nico-gal-slide';
            sl.setAttribute('data-key', String(item.key));
            var im = document.createElement('img');
            im.alt = ''; im.draggable = false;
            im.onload = function(){ try{ nicoGalFit(); }catch(e){} };
            im.src = item.value;
            var db = document.createElement('button');
            db.type = 'button'; db.className = 'nico-gal-del'; db.textContent = '×'; db.title = '删除这张图';
            db.onclick = function(ev){
                ev.stopPropagation();
                nicoIdbDel('gallery', item.key).then(function(){
                    nicoShowToast('已删除');
                    nicoLoadGallery();
                }).catch(function(){ nicoShowToast('删除失败'); });
            };
            if(galleryRoot && galleryRoot.classList.contains('nico-gal-manage')) nicoGalDragBind(sl);
            sl.appendChild(im); sl.appendChild(db);
            galleryRoll.appendChild(sl);
        })(list[i]);
    }
    nicoGalDots(list.length, 0);
    try{ galleryRoll.scrollLeft = 0; }catch(e){}
    nicoGalPaintAva(firstPic);
    nicoGalFit();
    setTimeout(function(){ try{ nicoGalFit(); }catch(e){} }, 60);
    setTimeout(function(){ try{ nicoGalFit(); }catch(e){} }, 320);
}
function nicoLoadGallery(){
    nicoIdbAll('gallery').then(function(list){ nicoRenderGallery(nicoGalSort(list)); }).catch(function(){ nicoRenderGallery([]); });
}

/* ---- 上传（补回绑定，兼容 iOS：input 需挂在文档里） ---- */
if(galleryAdd){
    galleryAdd.addEventListener('click', function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        var inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true;
        inp.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(inp);
        inp.addEventListener('change', function(){
            var files = inp.files;
            if(!files || !files.length){ try{ inp.remove(); }catch(e){} return; }
            var n = files.length, done = 0;
            Array.prototype.forEach.call(files, function(f){
                var rd = new FileReader();
                rd.onload = function(){
                    nicoCompress(rd.result, function(dataURL){
                        var key = 'gallery_' + Date.now() + '_' + Math.floor(Math.random() * 1e6);
                        nicoIdbSet('gallery', key, dataURL).then(function(){
                            done++;
                            if(done === n){ nicoShowToast('已上传 ' + done + ' 张'); nicoLoadGallery(); try{ inp.remove(); }catch(e){} }
                        }).catch(function(){
                            done++;
                            if(done === n){ nicoShowToast('上传失败'); try{ inp.remove(); }catch(e){} }
                        });
                    }, 2000);
                };
                rd.readAsDataURL(f);
            });
        });
        inp.click();
    });
}

/* ---- 左右滑页：圆点跟随 + 高度贴合 ---- */
if(galleryRoll){
    galleryRoll.addEventListener('scroll', function(){
        if(nicoGalTick) return;
        nicoGalTick = true;
        setTimeout(function(){
            nicoGalTick = false;
            try{
                if(galDots){
                    var ds = galDots.children;
                    var w = galleryRoll.clientWidth || 1;
                    var idx = Math.round(galleryRoll.scrollLeft / w);
                    if(idx < 0) idx = 0;
                    if(idx > ds.length - 1) idx = ds.length - 1;
                    for(var i = 0; i < ds.length; i++) ds[i].className = 'nico-gal-dot' + (i === idx ? ' on' : '');
                }
                nicoGalFit();
            }catch(e){}
        }, 80);
    }, { passive: true });
}

/* ---- ··· 进入 / 退出删除界面 ---- */
if(galMore){
    galMore.addEventListener('click', function(ev){
        ev.stopPropagation();
        if(!galleryRoot) return;
        var on = galleryRoot.classList.toggle('nico-gal-manage');
        galMore.classList.toggle('on', on);
        galMore.textContent = on ? '完成' : '···';
        nicoShowToast(on ? '长按图片拖动排序，点 × 删除' : '已退出管理');
        nicoLoadGallery();
    });
}

/* ---- 点赞 / 收藏：黑白极简，仅填色不换色 ---- */
if(galLike && galLikeN){
    galLike.addEventListener('click', function(ev){
        ev.stopPropagation();
        var on = galLike.classList.toggle('on');
        var base = 12483;
        galLikeN.textContent = (on ? base + 1 : base).toLocaleString('en-US');
    });
}
if(galSave){
    galSave.addEventListener('click', function(ev){
        ev.stopPropagation();
        galSave.classList.toggle('on');
    });
}

/* ---- 点头像换图 ---- */
if(galAva){
    galAva.addEventListener('click', function(ev){
        ev.stopPropagation();
        var inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*';
        inp.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(inp);
        inp.addEventListener('change', function(){
            var f = inp.files && inp.files[0];
            if(!f){ try{ inp.remove(); }catch(e){} return; }
            var rd = new FileReader();
            rd.onload = function(){
                nicoCompress(rd.result, function(u){
                    nicoGalAvaSet(u);
                    galAva.style.backgroundImage = 'url("' + u + '")';
                    galAva.classList.add('has-pic');
                    nicoShowToast('头像已更换');
                    try{ inp.remove(); }catch(e){}
                }, 300);
            };
            rd.readAsDataURL(f);
        });
        inp.click();
    });
}

/* ---- 点名称直接改 ---- */
if(galName){
    galName.setAttribute('contenteditable', 'true');
    galName.setAttribute('spellcheck', 'false');
    galName.addEventListener('click', function(ev){ ev.stopPropagation(); });
    galName.addEventListener('keydown', function(ev){
        if(ev.key === 'Enter'){ ev.preventDefault(); galName.blur(); }
    });
    galName.addEventListener('blur', function(){
        var v = (galName.textContent || '').replace(/\s+/g, ' ').trim();
        if(!v) v = 'Nico';
        galName.textContent = v;
        try{ localStorage.setItem(nicoGalNameKey, v); }catch(e){}
    });
}

setTimeout(function(){ try{ nicoGalPaintName(); }catch(e){} }, 400);
nicoLoadGallery();

function nicoProfileGet(key){
    return nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction('profile', 'readonly');
                var g = tx.objectStore('profile').get(key);
                g.onsuccess = function(){ res(g.result); };
                g.onerror = function(){ rej(g.error); };
            }catch(e){ rej(e); }
        });
    });
}
function nicoProfileSet(key, val){
    var p = nicoDB().then(function(db){
        return new Promise(function(res, rej){
            try{
                var tx = db.transaction('profile', 'readwrite');
                tx.objectStore('profile').put(val, key);
                tx.oncomplete = res; tx.onerror = function(){ rej(tx.error); };
            }catch(e){ rej(e); }
        });
    });
    try{ p.then(function(){ nicoCloudTouch(); }, function(){}); }catch(e){}
    return p;
}
var nicoProfileEls = {
    posts: panel.querySelector('.nico-st-v[data-edit="posts"]'),
    followers: panel.querySelector('.nico-st-v[data-edit="followers"]'),
    following: panel.querySelector('.nico-st-v[data-edit="following"]'),
    id: panel.querySelector('.nico-b-id[data-edit="id"]'),
    sign: panel.querySelector('.nico-bio [data-edit="sign"]'),
    avatar: panel.querySelector('.nico-av-in'),
    navid: panel.querySelector('.nico-nav-txt[data-edit="navid"]'),
    cover: panel.querySelector('.nico-cover-in'),
    link: panel.querySelector('.nico-bio-link-t')
};
function nicoProfileDrop(key){
    return nicoDB().then(function(db){
        return new Promise(function(res){
            try{
                var tx = db.transaction('profile', 'readwrite');
                tx.objectStore('profile').delete(key);
                tx.oncomplete = function(){ res(true); };
                tx.onerror = function(){ res(false); };
                tx.onabort = function(){ res(false); };
            }catch(e){ res(false); }
        });
    }).catch(function(){ return false; });
}

function nicoSaveProfile(){
    var p = {
        posts: nicoProfileEls.posts ? nicoProfileEls.posts.textContent : '',
        followers: nicoProfileEls.followers ? nicoProfileEls.followers.textContent : '',
        following: nicoProfileEls.following ? nicoProfileEls.following.textContent : '',
        id: nicoProfileEls.id ? nicoProfileEls.id.textContent : '',
        sign: nicoProfileEls.sign ? nicoProfileEls.sign.textContent : '',
        avatar: (nicoProfileEls.avatar && nicoProfileEls.avatar.src.indexOf('data:') === 0 && nicoProfileEls.avatar.src.indexOf('data:image/svg') !== 0) ? nicoProfileEls.avatar.src : '',
        navid: (nicoProfileEls.navid && nicoProfileEls.navid.textContent) ? nicoProfileEls.navid.textContent : '',
        cover: (nicoProfileEls.cover && nicoProfileEls.cover.src && nicoProfileEls.cover.src.indexOf('data:') === 0) ? nicoProfileEls.cover.src : '',
        link: nicoProfileEls.link ? (nicoProfileEls.link.textContent || '') : ''
    };
    try{ localStorage.setItem('nico-prof-v171', JSON.stringify(p)); }catch(e){}
    var _sp = nicoProfileSet('profile', p).then(function(){
        nicoShowToast('已保存');
    }).catch(function(){ nicoShowToast('保存失败'); });
    return _sp;
}
/* 存方案/切方案前先把面板上此刻的头像、背景、ID 真正落库，别让快照读到旧值 */
function nicoSaveProfileP(){
    try{ return Promise.resolve(nicoSaveProfile()); }catch(e){ return Promise.resolve(); }
}

function nicoFitText(el){
    var base = parseInt(el.getAttribute('data-fs') || '14', 10);
    var len = (el.textContent||'').length;
    var size = base;
    if(len > 3) size = base - Math.ceil((len - 3) / 3);
    if(size < 10) size = 10;
    el.style.fontSize = size + 'px';
}
function nicoCommitEdit(el){
    if(el.getAttribute('contenteditable') !== 'true') return;
    var t = (el.textContent||'').replace(/\s+/g, ' ').trim();
    el.setAttribute('contenteditable','false');
    el.textContent = t || '—';
    nicoFitText(el);
    nicoSyncField(el);
    nicoSaveProfile();
}
function nicoSyncField(el){
    if(!el) return;
    var key = el.getAttribute('data-edit');
    if(!key) return;
    var all = panel.querySelectorAll('[data-edit="' + key + '"]'), i;
    for(i = 0; i < all.length; i++){
        if(all[i] === el) continue;
        all[i].textContent = el.textContent;
        if(typeof nicoFitText === 'function') nicoFitText(all[i]);
    }
}
function nicoBindEditable(sel){
    var all = panel.querySelectorAll(sel), ai;
    for(ai = 0; ai < all.length; ai++) nicoBindEditableOne(all[ai]);
}
function nicoBindEditableOne(el){
    if(!el) return;
    if(!el.getAttribute('data-fs')) el.setAttribute('data-fs', Math.round(parseFloat(window.getComputedStyle(el).fontSize)) || 14);
    el.addEventListener('click', function(ev){
        ev.stopPropagation();
        if(el.getAttribute('contenteditable') === 'true') return;
        el.setAttribute('contenteditable','true');
        el._nicoOld = el.textContent;
        el.focus();
        try{
            var s = window.getSelection();
            s.selectAllChildren(el);
            s.collapseToEnd();
        }catch(e){}
    });
    el.addEventListener('blur', function(){ nicoCommitEdit(el); });
    el.addEventListener('keydown', function(e){
        if(e.key === 'Enter'){ e.preventDefault(); el.blur(); }
        else if(e.key === 'Escape'){
            e.preventDefault();
            el.textContent = el._nicoOld || '';
            nicoFitText(el);
            el.blur();
        }
    });
    el.addEventListener('input', function(){ nicoFitText(el); });
}
nicoBindEditable('.nico-st-v[data-edit="posts"]');
nicoBindEditable('.nico-st-v[data-edit="followers"]');
nicoBindEditable('.nico-st-v[data-edit="following"]');
nicoBindEditable('.nico-b-id[data-edit="id"]');
nicoBindEditable('.nico-bio [data-edit="sign"]');
nicoBindEditable('.nico-nav-txt[data-edit="navid"]');
nicoBindEditable('.nico-bio-link-t[data-edit="link"]');

function nicoBindIgBar(){
    var bar = panel.querySelector('.nico-ig-bar');
    if(!bar) return;
    bar.addEventListener('click', function(ev){
        ev.stopPropagation();
        var t = ev.target, b = null;
        while(t && t !== bar){
            if(t.getAttribute && t.getAttribute('data-ig')){ b = t; break; }
            t = t.parentNode;
        }
        if(!b) return;
        var act = b.getAttribute('data-ig');
        if(act === 'noti'){
            var dot = panel.querySelector('#nico-ig-dot');
            if(dot) dot.classList.add('off');
            try{ nicoShowToast('暂无新通知'); }catch(e){}
            return;
        }
        if(act === 'new'){
            var g = panel.querySelector('.nico-gallery');
            if(g && g.scrollIntoView){ try{ g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){ g.scrollIntoView(); } }
            var more = panel.querySelector('#nico-gal-more');
            if(more && more.className.indexOf('on') < 0){ try{ more.click(); }catch(e){} }
            return;
        }
        try{ nicoShowToast('Nico Draw Panel v1.88.5'); }catch(e){}
    }, { passive: true });
}
nicoBindIgBar();

function nicoBindAvatarEdit(){
    var bx = panel.querySelector('.nico-av-bx[data-edit="avatar"]');
    if(!bx) return;
    bx.addEventListener('click', function(ev){
        ev.stopPropagation();
        var inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*';
        inp.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(inp);
        var done = function(){ try{ inp.remove(); }catch(_e){} };
        inp.onchange = function(){
            var f = inp.files && inp.files[0];
            if(!f){ done(); return; }
            var rd = new FileReader();
            rd.onload = function(){
                nicoCompress(rd.result, function(dataURL){
                    if(nicoProfileEls.avatar) nicoProfileEls.avatar.src = dataURL;
                    nicoSaveProfile();
                    done();
                }, 1024);
            };
            rd.onerror = done;
            rd.readAsDataURL(f);
        };
        inp.click();
        setTimeout(done, 120000);
    });
}
nicoBindAvatarEdit();

var nicoQuickImgs = panel.querySelectorAll('.nico-s-in');
var nicoQuickFile = panel.querySelector('#nico-quick-file');
var nicoQuickTarget = 0;
function nicoQuickPicsArr(){
    var arr = [];
    for(var qi=0; qi<nicoQuickImgs.length; qi++){
        arr.push(nicoQuickImgs[qi].src.indexOf('data:') === 0 ? nicoQuickImgs[qi].src : '');
    }
    return arr;
}
function nicoBindQuickPics(){
    if(!nicoQuickFile) return;
    for(var qi=0; qi<nicoQuickImgs.length; qi++){
        (function(img, idx){
            var box = img.closest('.nico-s-rng');
            if(!box) return;
            box.addEventListener('click', function(ev){
                ev.stopPropagation();
                nicoQuickTarget = idx;
                nicoQuickFile.value = '';
                nicoQuickFile.click();
            });
        })(nicoQuickImgs[qi], qi);
    }
    nicoQuickFile.addEventListener('change', function(){
        var f = nicoQuickFile.files && nicoQuickFile.files[0];
        if(!f || nicoQuickTarget < 0 || nicoQuickTarget >= nicoQuickImgs.length) return;
        var img = nicoQuickImgs[nicoQuickTarget];
        var rd = new FileReader();
        rd.onload = function(){
            nicoCompress(rd.result, function(dataURL){
                img.src = dataURL;
                var _qArr = nicoQuickPicsArr();
                try{ localStorage.setItem('nico-quick-v171', JSON.stringify(_qArr)); }catch(e){}
                nicoProfileSet('quickpics', _qArr).then(function(){
                    nicoShowToast('快拍已替换');
                }).catch(function(){ nicoShowToast('保存失败'); });
            }, 1024);
        };
        rd.readAsDataURL(f);
    });
}
nicoBindQuickPics();

var nicoReset171 = false;
/* v1.88.15：这里原本是 v1.70/v1.71 的一次性迁移（资料恢复出厂 + 清空相册），靠 localStorage 里的
   nico-reset-171 标记只跑一次。但浏览器清站点数据、或换了访问地址之后这个标记会消失，
   下次打开就会再清一次 —— 表现就是「重新上酒馆后换过的图全没了」。数据比迁移重要，
   这里彻底停用清扫动作，只补写标记，避免以后再被误删。 */
try{ if(!localStorage.getItem('nico-reset-171')) localStorage.setItem('nico-reset-171', '1'); }catch(e){}
function nicoProfLs(){
    try{ var raw = localStorage.getItem('nico-prof-v171'); return raw ? JSON.parse(raw) : null; }catch(e){ return null; }
}
function nicoApplyProfile(p){
    if(nicoReset171) return;
    if(!p || (!p.name && !p.navid && !p.avatar && !p.cover && !p.height && !p.age)) p = nicoProfLs();
    if(!p) return;
    if(p.posts && nicoProfileEls.posts){ nicoProfileEls.posts.textContent = p.posts; nicoFitText(nicoProfileEls.posts); }
    if(p.followers && nicoProfileEls.followers){ nicoProfileEls.followers.textContent = p.followers; nicoFitText(nicoProfileEls.followers); }
    if(p.following && nicoProfileEls.following){ nicoProfileEls.following.textContent = p.following; nicoFitText(nicoProfileEls.following); }
    if(p.id && nicoProfileEls.id){ nicoProfileEls.id.textContent = p.id; nicoFitText(nicoProfileEls.id); }
    if(p.sign && nicoProfileEls.sign){ nicoProfileEls.sign.textContent = p.sign; nicoFitText(nicoProfileEls.sign); }
    if(p.avatar && p.avatar.indexOf('data:') === 0 && nicoProfileEls.avatar) nicoProfileEls.avatar.src = p.avatar;
    if(p.navid && nicoProfileEls.navid){ nicoProfileEls.navid.textContent = p.navid; nicoFitText(nicoProfileEls.navid); nicoSyncField(nicoProfileEls.navid); }
    if(p.cover && p.cover.indexOf('data:') === 0 && nicoProfileEls.cover){ nicoProfileEls.cover.src = p.cover; var _bn = panel.querySelector('.nico-mono-banner'); if(_bn) _bn.classList.add('has-cover'); }
    try{ nicoCoverApply(p.cover); }catch(e){}
    if(p.link && nicoProfileEls.link){ nicoProfileEls.link.textContent = p.link; }
}
function nicoReloadProfile(){
    return nicoProfileGet('profile').then(function(p){
        nicoApplyProfile(p);
    }, function(){
        nicoApplyProfile(nicoProfLs());
    }).catch(function(){});
}
nicoReloadProfile();

nicoProfileGet('quickpics').then(function(arr){
    if(nicoReset171) return;
    if(!arr || !arr.length){
        try{ var _rq = localStorage.getItem('nico-quick-v171'); arr = _rq ? JSON.parse(_rq) : null; }catch(e){ arr = null; }
    }
    if(!arr || !arr.length) return;
    for(var qi=0; qi<nicoQuickImgs.length && qi<arr.length; qi++){
        if(arr[qi] && arr[qi].indexOf('data:') === 0) nicoQuickImgs[qi].src = arr[qi];
    }
}).catch(function(){});

function nicoGetCtx(){
    try{
        if(window.SillyTavern && typeof window.SillyTavern.getContext==='function') return window.SillyTavern.getContext();
    }catch(e){}
    return null;
}
function nicoReadCharacters(){
    var ctx = nicoGetCtx(); if(!ctx) return [];
    var list = Array.isArray(ctx.characters) ? ctx.characters : [];
    var out = [];
    for(var i=0;i<list.length;i++){
        var c = list[i];
        if(typeof c === 'string'){
            var file = c;
            var stem = file.replace(/\.[^.\/]+$/,'');
            var nm = (i===ctx.characterId && ctx.name2) ? ctx.name2 : stem;
            out.push({avatar:file, name:nm, current:i===ctx.characterId});
        } else if(c && typeof c==='object'){
            var av = c.avatar || c.filename || c.avatar_url || '';
            var dnm = c.name || (c.data && c.data.name) || av.replace(/\.[^.\/]+$/,'') || ('角色'+(i+1));
            out.push({avatar:av, name:dnm, current:i===ctx.characterId});
        }
    }
    return out;
}
function nicoAvatarUrl(avatar){
    if(!avatar) return '';
    var ctx = nicoGetCtx();
    if(ctx && typeof ctx.getThumbnailUrl==='function'){
        try{ return ctx.getThumbnailUrl('avatar', avatar); }catch(e){}
    }
    return '/thumbnail?type=avatar&file=' + encodeURIComponent(avatar);
}

var NICO_PL_STORE = 'playlists', NICO_PL_CUSTOM_KEY = '__custom__';
var NICO_NOTE_SVG = '<svg viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>';
var nicoPL = { customs: [], chars: {}, loaded: false };
var nicoPLTimers = {};
function nicoPLNormSong(s){
    s = s || {};
    return {name:s.name||'', artist:s.artist||'', url:s.url||'', sid:s.sid||'', src:s.src||''};
}
function nicoPLSongKey(s){
    if(s.sid) return 'sid:' + (s.src||'') + ':' + s.sid;
    return 'url:' + s.url;
}
function nicoPLCharSongs(avatar){
    if(!nicoPL.chars[avatar]) nicoPL.chars[avatar] = [];
    return nicoPL.chars[avatar];
}
function nicoFindCustom(id){
    for(var i=0;i<nicoPL.customs.length;i++) if(nicoPL.customs[i].id===id) return nicoPL.customs[i];
    return null;
}
function nicoPLFixCustom(o){
    o = o || {};
    return {
        id: o.id || ('pl_' + Date.now() + '_' + Math.floor(Math.random()*1e6)),
        name: o.name || '未命名歌单',
        created: o.created || Date.now(),
        songs: Array.isArray(o.songs) ? o.songs.map(nicoPLNormSong) : []
    };
}
function nicoPLSchedule(target){
    var key = target.type==='char' ? ('char:'+target.avatar) : NICO_PL_CUSTOM_KEY;
    if(nicoPLTimers[key]) clearTimeout(nicoPLTimers[key]);
    nicoPLTimers[key] = setTimeout(function(){
        nicoPLTimers[key] = null;
        var data = target.type==='char' ? nicoPL.chars[target.avatar] : nicoPL.customs;
        nicoIdbSet(NICO_PL_STORE, key, data).catch(function(){});
    }, 260);
}
function nicoPLAddTo(target, song){
    var arr;
    if(target.type==='char'){ arr = nicoPLCharSongs(target.avatar); }
    else { var c = nicoFindCustom(target.id); if(!c) return false; arr = c.songs; }
    var k = nicoPLSongKey(song);
    for(var i=0;i<arr.length;i++) if(nicoPLSongKey(arr[i])===k) return false;
    arr.push(nicoPLNormSong(song));
    nicoPLSchedule(target);
    return true;
}
function nicoPLFindIdx(arr, ck){
    if(!arr || !ck) return -1;
    var hit = -1, n = 0;
    for(var i = 0; i < arr.length; i++){
        if(String(nicoPLSongKey(arr[i])) === String(ck)){ n++; if(hit < 0) hit = i; }
    }
    /* 身份键撞车（例如都没 url 的两首）时不能猜，退回渲染时的行号 */
    return n === 1 ? hit : -1;
}
function nicoPLRemoveAt(target, idx){
    var arr = target.type==='char' ? nicoPLCharSongs(target.avatar) : nicoFindCustom(target.id).songs;
    if(idx<0 || idx>=arr.length) return false;
    arr.splice(idx,1); nicoPLSchedule(target); return true;
}
function nicoPLCreate(name){
    var c = nicoPLFixCustom({name:name});
    nicoPL.customs.push(c);
    nicoPLSchedule({type:'custom'});
    return c;
}
function nicoPLDeleteCustom(id){
    for(var i=0;i<nicoPL.customs.length;i++){
        if(nicoPL.customs[i].id===id){ nicoPL.customs.splice(i,1); nicoPLSchedule({type:'custom'}); return true; }
    }
    return false;
}
function nicoPLRenameCustom(id, name){
    var c = nicoFindCustom(id); if(!c) return false;
    c.name = name; nicoPLSchedule({type:'custom'}); return true;
}
function nicoPLLoad(){
    return nicoIdbAll(NICO_PL_STORE).then(function(all){
        nicoPL.customs = []; nicoPL.chars = {};
        for(var i=0;i<all.length;i++){
            var k = String(all[i].key), v = all[i].value;
            if(k===NICO_PL_CUSTOM_KEY){
                if(Array.isArray(v)) nicoPL.customs = v.map(nicoPLFixCustom);
            } else if(k.indexOf('char:')===0){
                var avatar = k.slice(5);
                if(avatar) nicoPL.chars[avatar] = Array.isArray(v) ? v.map(nicoPLNormSong) : [];
            }
        }
        nicoPL.loaded = true;
    }).catch(function(){ nicoPL.loaded = true; });
}

var nicoPlOv = panel.querySelector('#nico-pl');
var nicoPlCharsEl = panel.querySelector('#nico-pl-chars');
var nicoPlCustomsEl = panel.querySelector('#nico-pl-customs');
var nicoPlDetailName = panel.querySelector('#nico-pl-d-name');
var nicoPlDetailInfo = panel.querySelector('#nico-pl-d-info');
var nicoPlDetailList = panel.querySelector('#nico-pl-d-list');
var nicoPlNewBtn = panel.querySelector('#nico-pl-new');
var nicoPlPick = panel.querySelector('#nico-pl-pick');
var nicoPlPickX = panel.querySelector('#nico-pl-pick-x');
var nicoPlPickSearch = panel.querySelector('#nico-pl-pick-search');
var nicoPlPickList = panel.querySelector('#nico-pl-pick-list');
var nicoPlModalEl = panel.querySelector('#nico-pl-modal');
var nicoPlDetailTarget = null;
var nicoPickSong = null;

function nicoRenderChars(){
    var chars = nicoReadCharacters();
    if(!chars.length){ nicoPlCharsEl.innerHTML = '<div class="nico-pl-empty">未读取到角色：请在酒馆中打开一个角色</div>'; return; }
    var h = '';
    for(var i=0;i<chars.length;i++){
        var c = chars[i], cnt = (nicoPL.chars[c.avatar]||[]).length;
        h += '<button class="nico-pl-row" type="button" data-open="char" data-avatar="'+muEsc(c.avatar)+'">'
           + '<span class="nico-pl-ico"><img loading="lazy" src="'+muEsc(nicoAvatarUrl(c.avatar))+'" alt=""></span>'
           + '<span class="nico-pl-meta"><span class="nico-pl-nm">'+muEsc(c.name)+(c.current?'<em class="nico-pl-cur">当前</em>':'')+'</span>'
           + '<span class="nico-pl-sub">'+cnt+' 首</span></span></button>';
    }
    nicoPlCharsEl.innerHTML = h;
}
function nicoRenderCustoms(){
    if(!nicoPL.customs.length){ nicoPlCustomsEl.innerHTML = '<div class="nico-pl-empty">还没有自建歌单，点上方“新建歌单”</div>'; return; }
    var h = '';
    for(var i=0;i<nicoPL.customs.length;i++){
        var c = nicoPL.customs[i];
        h += '<div class="nico-pl-row" data-open="custom" data-id="'+muEsc(c.id)+'">'
           + '<span class="nico-pl-ico">'+NICO_NOTE_SVG+'</span>'
           + '<span class="nico-pl-meta"><span class="nico-pl-nm">'+muEsc(c.name)+'</span>'
           + '<span class="nico-pl-sub">'+c.songs.length+' 首</span></span>'
           + '<button class="nico-pl-menu" type="button" title="重命名 / 删除">···</button></div>';
    }
    nicoPlCustomsEl.innerHTML = h;
}

function nicoCharDisplayName(avatar){
    var chars = nicoReadCharacters();
    for(var i=0;i<chars.length;i++) if(chars[i].avatar===avatar) return chars[i].name;
    return String(avatar).replace(/\.[^.\/]+$/,'');
}
function nicoOpenDetail(target){
    nicoPlDetailTarget = target;
    var songs, name;
    if(target.type==='char'){
        songs = nicoPLCharSongs(target.avatar);
        name = '角色 · ' + nicoCharDisplayName(target.avatar);
    } else {
        var c = nicoFindCustom(target.id);
        if(!c) return;
        songs = c.songs; name = c.name;
    }
    nicoPlDetailName.textContent = name;
    nicoPlDetailInfo.textContent = '共 ' + songs.length + ' 首 · 点歌曲播放，× 移除';
    var h = '';
    if(!songs.length) h = '<div class="nico-pl-empty">歌单是空的：搜索歌曲后点“＋”加入这里</div>';
    for(var i=0;i<songs.length;i++){
        var s = songs[i];
        var label = s.name + (s.artist ? ' - '+s.artist : '');
        var ck = muEsc(String(nicoPLSongKey(s) || ''));
        h += '<div class="nico-pl-song" data-i="'+i+'" data-ck="'+ck+'"><span class="nico-pl-song-i">'+(i+1)+'</span>'
           + '<span class="nico-pl-song-m" title="'+muEsc(label)+'">'+muEsc(label)+'</span>'
           + '<button class="nico-pl-song-r" type="button" data-r="'+i+'" data-ck="'+ck+'" title="重新搜索音源">↻</button>'
           + '<button class="nico-pl-song-x" type="button" data-x="'+i+'" data-ck="'+ck+'" title="移除">×</button></div>';
    }
    nicoPlDetailList.innerHTML = h;
    nicoPlOv.dataset.view = 'detail';
}

function nicoPlayTarget(target, start){
    var songs;
    if(target.type==='char') songs = nicoPLCharSongs(target.avatar);
    else { var c = nicoFindCustom(target.id); songs = c ? c.songs : []; }
    if(!songs.length){ nicoShowToast('歌单是空的'); return; }
    playlist = songs.map(function(s){
        return {name:s.name, artist:s.artist, url:s.url, sid:s.sid||'', src:s.src||'', dur:s.dur||0, pic:s.pic||''};
    });
    cIdx = Math.max(0, Math.min(start||0, playlist.length-1));
    nicoSavePlaylist(); buildList(); loadP();
    try{ pPlay(); }catch(e){}
    lDom.classList.add('show');
    if(lDomHd) lDomHd.classList.add('show');
    nicoPlClose();
}

function nicoRenderPick(filter){
    var f = String(filter||'').toLowerCase();
    var chars = nicoReadCharacters();
    var h = '', charHits = 0, customHits = 0;
    for(var i=0;i<chars.length;i++){
        var c = chars[i];
        if(f && c.name.toLowerCase().indexOf(f)<0) continue;
        charHits++;
        var cnt = (nicoPL.chars[c.avatar]||[]).length;
        h += '<button class="nico-pl-row" type="button" data-pick="char" data-avatar="'+muEsc(c.avatar)+'">'
           + '<span class="nico-pl-ico"><img loading="lazy" src="'+muEsc(nicoAvatarUrl(c.avatar))+'" alt=""></span>'
           + '<span class="nico-pl-meta"><span class="nico-pl-nm">'+muEsc(c.name)+'</span>'
           + '<span class="nico-pl-sub">角色歌单 · '+cnt+' 首</span></span></button>';
    }
    for(var j=0;j<nicoPL.customs.length;j++){
        var cu = nicoPL.customs[j];
        if(f && cu.name.toLowerCase().indexOf(f)<0) continue;
        customHits++;
        h += '<button class="nico-pl-row" type="button" data-pick="custom" data-id="'+muEsc(cu.id)+'">'
           + '<span class="nico-pl-ico">'+NICO_NOTE_SVG+'</span>'
           + '<span class="nico-pl-meta"><span class="nico-pl-nm">'+muEsc(cu.name)+'</span>'
           + '<span class="nico-pl-sub">自建歌单 · '+cu.songs.length+' 首</span></span></button>';
    }
    if(!f) h += '<button class="nico-pl-pick-new" type="button" data-pick="new">＋ 新建歌单</button>';
    if(f && !charHits && !customHits) h = '<div class="nico-pl-empty">没有匹配的歌单</div>';
    nicoPlPickList.innerHTML = h;
}
function nicoOpenPicker(song){
    nicoPickSong = nicoPLNormSong(song);
    nicoPlPickSearch.value = '';
    nicoRenderPick('');
    nicoPlPick.classList.add('show');
}
function nicoClosePick(){ nicoPlPick.classList.remove('show'); }
function nicoPickCreate(){
    nicoPrompt({title:'新建歌单', placeholder:'给歌单起个名字', okText:'创建'}).then(function(name){
        if(!name) return;
        var c = nicoPLCreate(name);
        if(nicoPickSong) nicoPLAddTo({type:'custom', id:c.id}, nicoPickSong);
        nicoClosePick();
        nicoRenderCustoms();
        nicoShowToast(nicoPickSong ? '已创建并添加' : '已创建歌单');
    });
}

var nicoModalResolve = null;
function nicoModalOpen(card){
    return new Promise(function(res){
        nicoModalResolve = res;
        nicoPlModalEl.innerHTML = '';
        nicoPlModalEl.appendChild(card);
        nicoPlModalEl.classList.add('show');
    });
}
function nicoModalClose(v){
    if(!nicoPlModalEl.classList.contains('show') && !nicoModalResolve) return;
    nicoPlModalEl.classList.remove('show');
    nicoPlModalEl.innerHTML = '';
    var r = nicoModalResolve; nicoModalResolve = null;
    if(r) r(v);
}
nicoPlModalEl.addEventListener('click', function(e){ if(e.target===nicoPlModalEl) nicoModalClose(null); });
function nicoPrompt(opts){
    var card = document.createElement('div'); card.className = 'nico-pl-modal-card';
    card.innerHTML = '<div class="nico-pl-modal-t">'+muEsc(opts.title||'')+'</div>'
        + '<input class="nico-pl-modal-in" maxlength="30" placeholder="'+muEsc(opts.placeholder||'')+'">'
        + '<div class="nico-pl-modal-acts"><button type="button" data-mact="cancel">取消</button><span class="nico-pl-modal-sep"></span><button type="button" class="primary" data-mact="ok">'+muEsc(opts.okText||'确定')+'</button></div>';
    var inp = card.querySelector('input');
    if(opts.value) inp.value = opts.value;
    function okAct(){ var v=(inp.value||'').trim(); if(!v){ try{inp.focus();}catch(e){} return; } nicoModalClose(v); }
    card.querySelector('[data-mact="ok"]').addEventListener('click', okAct);
    card.querySelector('[data-mact="cancel"]').addEventListener('click', function(){ nicoModalClose(null); });
    inp.addEventListener('keydown', function(e){
        if(e.key==='Enter'){ e.preventDefault(); okAct(); }
        else if(e.key==='Escape'){ e.preventDefault(); nicoModalClose(null); }
    });
    var pr = nicoModalOpen(card);
    setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 45);
    return pr;
}
function nicoCustomMenu(id){
    var c = nicoFindCustom(id); if(!c) return;
    var card = document.createElement('div'); card.className='nico-pl-modal-card';
    card.innerHTML = '<div class="nico-pl-modal-t">'+muEsc(c.name)+'</div><div class="nico-pl-modal-list">'
        + '<button type="button" data-mact="rename">重命名</button>'
        + '<button type="button" data-mact="del" class="danger">删除歌单（'+c.songs.length+' 首）</button>'
        + '<button type="button" data-mact="cancel">取消</button></div>';
    Array.prototype.forEach.call(card.querySelectorAll('button[data-mact]'), function(b){
        b.addEventListener('click', function(){ nicoModalClose(b.dataset.mact); });
    });
    nicoModalOpen(card).then(function(act){
        if(act==='rename'){
            nicoPrompt({title:'重命名歌单', value:c.name, okText:'保存'}).then(function(nm){
                if(nm){ nicoPLRenameCustom(id, nm); nicoRenderCustoms(); nicoShowToast('已重命名'); }
            });
        } else if(act==='del'){
            nicoPLDeleteCustom(id); nicoRenderCustoms(); nicoShowToast('已删除歌单');
        }
    });
}

function nicoPlOpen(){
    nicoPlOv.dataset.view = 'center';
    nicoRenderChars();
    nicoRenderCustoms();
    nicoPlOv.classList.add('show');
}
function nicoPlClose(){
    nicoPlOv.classList.remove('show');
    nicoClosePick();
    nicoModalClose(null);
    nicoPlOv.dataset.view = 'center';
}

panel.querySelector('#nico-mu-pl-btn').addEventListener('click', nicoPlOpen);
panel.querySelector('#nico-pl-close').addEventListener('click', nicoPlClose);
panel.querySelector('#nico-pl-d-back').addEventListener('click', function(){ nicoPlOv.dataset.view='center'; });
panel.querySelector('#nico-pl-d-play').addEventListener('click', function(){ nicoPlayTarget(nicoPlDetailTarget, 0); });
panel.querySelector('#nico-pl-import').addEventListener('click', function(){
    nicoPlClose();
    try{ nicoImportPlaylist(); }catch(e){}
});
nicoPlNewBtn.addEventListener('click', function(){
    nicoPrompt({title:'新建歌单', placeholder:'给歌单起个名字', okText:'创建'}).then(function(name){
        if(!name) return;
        nicoPLCreate(name); nicoRenderCustoms(); nicoShowToast('已创建歌单');
    });
});
nicoPlPickX.addEventListener('click', nicoClosePick);
nicoPlPick.addEventListener('click', function(e){ if(e.target===nicoPlPick) nicoClosePick(); });
nicoPlPickSearch.addEventListener('input', function(){ nicoRenderPick(nicoPlPickSearch.value); });
nicoPlCharsEl.addEventListener('click', function(e){
    var row = e.target.closest ? e.target.closest('.nico-pl-row') : null; if(!row) return;
    nicoOpenDetail({type:'char', avatar:row.dataset.avatar});
});
nicoPlCustomsEl.addEventListener('click', function(e){
    var row = e.target.closest ? e.target.closest('.nico-pl-row') : null; if(!row) return;
    if(e.target.closest && e.target.closest('.nico-pl-menu')){ e.stopPropagation(); nicoCustomMenu(row.dataset.id); return; }
    nicoOpenDetail({type:'custom', id:row.dataset.id});
});
nicoPlDetailList.addEventListener('click', function(e){
    var rr = e.target.closest ? e.target.closest('.nico-pl-song-r') : null;
    if(rr){
        e.stopPropagation();
        var ridx = parseInt(rr.dataset.r, 10);
        var rsongs = [];
        try{
            if(nicoPlDetailTarget && nicoPlDetailTarget.type === 'char') rsongs = nicoPLCharSongs(nicoPlDetailTarget.avatar);
            else { var rc = nicoPlDetailTarget ? nicoFindCustom(nicoPlDetailTarget.id) : null; rsongs = rc ? rc.songs : []; }
        }catch(err){}
        try{
            var _ri = nicoPLFindIdx(rsongs, rr.getAttribute('data-ck') || '');
            if(_ri >= 0) ridx = _ri;
        }catch(errR){}
        var rs = rsongs[ridx];
        if(!rs){ nicoShowToast('这首歌已不在列表里'); return; }
        if(rs._reResolving) return;
        rs._reResolving = true;
        try{ nicoShowToast('正在重新搜索音源…'); }catch(err){}
        nicoReResolve(rs).then(function(f){
            rs._reResolving = false;
            if(!f || !f.url){ nicoShowToast('没找到可用音源'); return; }
            rs.url = f.url;
            rs._blob = '';
            /* 只换音源。歌名/歌手/sid 是这首歌的身份，绝不能被解析结果覆盖，
               否则「重搜」会把列表里这首改写成另一首歌（点 A 播 B 的经典成因） */
            if(f.src) rs.src = f.src;
            if(f.pic) rs.pic = f.pic;
            try{ if(rs.sid) nicoAuDrop(rs.sid); }catch(eD2){}
            try{ nicoPLSchedule(nicoPlDetailTarget); }catch(err){}
            try{
                for(var q = 0; q < playlist.length; q++){
                    var pq = playlist[q];
                    if(!pq) continue;
                    var sameId = (pq.sid && rs.sid && String(pq.sid) === String(rs.sid));
                    var sameName = (String(pq.name || '') === String(rs.name || ''));
                    if(!(sameId || sameName)) continue;
                    pq.url = rs.url; pq._blob = '';
                    if(f.pic) pq.pic = f.pic;
                    if(f.src) pq.src = f.src;
                    if(q === cIdx){ try{ loadP(); if(!au.paused){ pPlay(); } }catch(err2){} }
                }
                nicoSavePlaylist(); buildList();
            }catch(err){}
            try{ nicoOpenDetail(nicoPlDetailTarget); }catch(err){}
            nicoShowToast('音源已更新');
        }).catch(function(){ rs._reResolving = false; nicoShowToast('重新搜索失败'); });
        return;
    }
    var x = e.target.closest ? e.target.closest('.nico-pl-song-x') : null;
    if(x){
        e.stopPropagation();
        var xi = parseInt(x.dataset.x, 10);
        try{
            var xsongs = [];
            if(nicoPlDetailTarget && nicoPlDetailTarget.type === 'char') xsongs = nicoPLCharSongs(nicoPlDetailTarget.avatar);
            else { var xc = nicoPlDetailTarget ? nicoFindCustom(nicoPlDetailTarget.id) : null; xsongs = xc ? xc.songs : []; }
            var _xi = nicoPLFindIdx(xsongs, x.getAttribute('data-ck') || '');
            if(_xi >= 0) xi = _xi;
        }catch(errX){}
        nicoPLRemoveAt(nicoPlDetailTarget, xi); nicoOpenDetail(nicoPlDetailTarget); return;
    }
    var row = e.target.closest ? e.target.closest('.nico-pl-song') : null;
    if(row){
        var pi = parseInt(row.dataset.i, 10);
        try{
            var psongs = [];
            if(nicoPlDetailTarget && nicoPlDetailTarget.type === 'char') psongs = nicoPLCharSongs(nicoPlDetailTarget.avatar);
            else { var pc = nicoPlDetailTarget ? nicoFindCustom(nicoPlDetailTarget.id) : null; psongs = pc ? pc.songs : []; }
            var _pi = nicoPLFindIdx(psongs, row.getAttribute('data-ck') || '');
            if(_pi >= 0) pi = _pi;
        }catch(errP){}
        nicoPlayTarget(nicoPlDetailTarget, pi);
    }
});
nicoPlPickList.addEventListener('click', function(e){
    var nu = e.target.closest ? e.target.closest('[data-pick="new"]') : null;
    if(nu){ nicoPickCreate(); return; }
    var row = e.target.closest ? e.target.closest('.nico-pl-row') : null; if(!row) return;
    var target = row.dataset.pick==='char' ? {type:'char', avatar:row.dataset.avatar} : {type:'custom', id:row.dataset.id};
    if(!nicoPickSong) return;
    if(nicoPLAddTo(target, nicoPickSong)){
        nicoShowToast('已添加到歌单');
        nicoClosePick();
        nicoRenderChars(); nicoRenderCustoms();
    } else nicoShowToast('这首歌已在该歌单中');
});

nicoPLLoad();
(function(){
    var ctx = nicoGetCtx();
    if(!ctx || !ctx.eventSource || !ctx.eventTypes) return;
    function onChanged(){
        if(document.getElementById(PANEL_ID)!==panel) return;
        if(nicoPlOv.classList.contains('show')){ nicoRenderChars(); nicoRenderCustoms(); }
    }
    try{ ctx.eventSource.on(ctx.eventTypes.CHAT_CHANGED, onChanged); }catch(e){}
    try{ ctx.eventSource.on(ctx.eventTypes.APP_READY, onChanged); }catch(e){}

    var et = ctx.eventTypes;
    var onGenStart = function(){ nicoSetBusy(true); };
    var onGenEnd = function(){ nicoSetBusy(false); };
    try{ if(et.GENERATION_STARTED) ctx.eventSource.on(et.GENERATION_STARTED, onGenStart); }catch(e){}
    try{ if(et.GENERATION_ENDED) ctx.eventSource.on(et.GENERATION_ENDED, onGenEnd); }catch(e){}
    try{ if(et.GENERATION_STOPPED) ctx.eventSource.on(et.GENERATION_STOPPED, onGenEnd); }catch(e){}
    try{ if(et.GENERATION_FAILED) ctx.eventSource.on(et.GENERATION_FAILED, onGenEnd); }catch(e){}
})();

var cBtn = panel.querySelector('#Nico-Draw-Close');
cBtn.addEventListener('click', function(){ panel.classList.remove('is-open'); });
try{ if(typeof nicoMonoScheme === 'function') nicoMonoScheme(); }catch(e){}
cBtn.addEventListener('touchstart', function(e){ if(e.cancelable)e.preventDefault(); panel.classList.remove('is-open'); }, {passive:false});

var themeBtn = panel.querySelector('#nico-theme-btn');
var nicoThemeReset = (localStorage.getItem('nico-draw-theme-reset') || '0') === '1';
function nicoApplyTheme(reset){
    if(reset){ panel.classList.add('nico-theme-reset'); }
    else{ panel.classList.remove('nico-theme-reset'); }
}
nicoApplyTheme(nicoThemeReset);
try{ nicoMonoScheme(); }catch(e){}
if(themeBtn){
    themeBtn.addEventListener('click', function(e){
        e.stopPropagation();
        nicoThemeReset = !nicoThemeReset;
        localStorage.setItem('nico-draw-theme-reset', nicoThemeReset ? '1' : '0');
        nicoApplyTheme(nicoThemeReset);

        nicoShowToast(nicoThemeReset ? '已恢复初始配色' : '已跟随酒馆主题');
        try{ nicoMonoScheme(); }catch(e){}
    });
}
try{
    var _avBx = panel.querySelector('.nico-av-bx');
    if(themeBtn && _avBx && themeBtn.parentNode !== _avBx){ _avBx.appendChild(themeBtn); }
}catch(e){}

function updAudioUI(){
    var ka = panel.querySelector('#nico-ka-sw');
    var hp = panel.querySelector('#nico-hp-sw');
    if(ka) ka.className = 'nico-danmu-sw' + (nicoKeepAliveOn ? ' on' : '');
    if(hp) hp.className = 'nico-danmu-sw' + (nicoHangPauseOn ? ' on' : '');
    var ind = panel.querySelector('#nico-audio-ind');
    if(ind){
        var on = nicoKeepAliveOn || nicoHangPauseOn;
        ind.textContent = on ? '开' : '关';
        ind.className = 'nico-danmu-ind' + (on ? '' : ' off');
    }
}
(function(){
    var ka = panel.querySelector('#nico-ka-sw');
    if(ka) ka.addEventListener('click', function(){
        nicoKeepAliveOn = !nicoKeepAliveOn;
        try{ localStorage.setItem('nico-keepalive', nicoKeepAliveOn ? '1' : '0'); }catch(e){}
        updAudioUI();

        nicoApplyKeepAlive();
        nicoShowToast(nicoKeepAliveOn ? '静音保活已开：切出酒馆、锁屏都会继续跑' : '静音保活已关');
    });
    var hp = panel.querySelector('#nico-hp-sw');
    if(hp) hp.addEventListener('click', function(){
        nicoHangPauseOn = !nicoHangPauseOn;
        try{ localStorage.setItem('nico-hangpause', nicoHangPauseOn ? '1' : '0'); }catch(e){}
        updAudioUI();
        nicoShowToast(nicoHangPauseOn ? '切出酒馆自动暂停歌曲' : '切出酒馆继续播放歌曲');
    });
    var hd = panel.querySelector('#nico-audio-toggle');
    var bd = panel.querySelector('#nico-audio-body');
    if(hd && bd) hd.addEventListener('click', function(){ bd.classList.toggle('open'); });
    updAudioUI();
})();

(function(){
    var ci = panel.querySelector('#nico-ncm-cookie-in');
    var st = panel.querySelector('#nico-ncm-st');
    var ind = panel.querySelector('#nico-ncm-ind');
    function refreshNcm(){
        var has = !!nicoNcmCookie;
        if(ind){ ind.textContent = has ? 'VIP' : '未填'; }
        if(ci && document.activeElement !== ci) ci.value = has ? (nicoNcmCookie.length > 18 ? (nicoNcmCookie.slice(0,10) + '…' + nicoNcmCookie.slice(-6)) : nicoNcmCookie) : '';
        if(st) st.textContent = has ? '已带登录身份' : '';
    }
    if(ci){
        ci.addEventListener('focus', function(){ if(nicoNcmCookie && this.value.indexOf('…') >= 0) this.value = nicoNcmCookie; });
        ci.addEventListener('blur', function(){ if(this.value !== nicoNcmCookie) refreshNcm(); });
    }
    var sv = panel.querySelector('#nico-ncm-save');
    if(sv) sv.addEventListener('click', function(){
        var raw = ci ? ci.value : '';
        var c = nicoCleanCookie(raw);
        if(!c){
            nicoShowToast('没识别到 MUSIC_U：请复制 MUSIC_U=xxxx 这一段');
            return;
        }
        nicoNcmCookie = c;
        try{ localStorage.setItem('nico-ncm-cookie', c); }catch(e){}
        muNcmUrlMemo = {};
        refreshNcm();
        if(st) st.textContent = '检测中…';
        nicoNcmVerify(function(ok, txt){
            if(st) st.textContent = txt;
            nicoShowToast(ok ? '✅ ' + txt + '，重新搜一次即可听全长'
                             : '⚠ ' + txt + '；建议重新登录取一份新的 MUSIC_U');
        });
    });
    var cl = panel.querySelector('#nico-ncm-clear');
    if(cl) cl.addEventListener('click', function(){
        nicoNcmCookie = '';
        try{ localStorage.removeItem('nico-ncm-cookie'); }catch(e){}
        muNcmUrlMemo = {};
        refreshNcm();
        nicoShowToast('已清除会员 Cookie，回到免费歌模式');
    });
    var hd = panel.querySelector('#nico-ncm-toggle');
    var bd = panel.querySelector('#nico-ncm-body');
    if(hd && bd) hd.addEventListener('click', function(){ bd.classList.toggle('open'); });
    refreshNcm();
})();

(function(){
    var mi = panel.querySelector('#nico-api-music-in');
    var ii = panel.querySelector('#nico-api-id-in');
    var st = panel.querySelector('#nico-api-st');
    var ind = panel.querySelector('#nico-api-ind');
    function refreshApi(){
        var m = nicoApiSaved('nico-api-music');
        var i = nicoApiSaved('nico-api-id');
        if(ind) ind.textContent = (m || i) ? '自定义' : '默认';
        if(mi && document.activeElement !== mi) mi.value = m;
        if(ii && document.activeElement !== ii) ii.value = i;
    }
    if(mi) mi.addEventListener('blur', function(){ var v = nicoApiNorm(this.value); this.value = v; });
    if(ii) ii.addEventListener('blur', function(){ var v = nicoApiNorm(this.value); this.value = v; });
    var sv = panel.querySelector('#nico-api-save');
    if(sv) sv.addEventListener('click', function(){
        var m = nicoApiNorm(mi ? mi.value : '');
        var i = nicoApiNorm(ii ? ii.value : '');
        try{
            if(m) localStorage.setItem('nico-api-music', m); else localStorage.removeItem('nico-api-music');
            if(i) localStorage.setItem('nico-api-id', i);    else localStorage.removeItem('nico-api-id');
        }catch(e){}
        nicoApiApply();
        refreshApi();
        if(st) st.textContent = (m || i) ? '已切到自定义地址' : '已恢复默认地址';
        nicoShowToast((m || i) ? '接口地址已保存，重新搜一次生效' : '已恢复默认接口');
    });
    var ts = panel.querySelector('#nico-api-test');
    if(ts) ts.addEventListener('click', function(){
        if(st) st.textContent = '测试中…';
        nicoApiProbe('music', function(ok, txt){
            if(st) st.textContent = txt;
            nicoShowToast((ok ? '✅ ' : '⚠ ') + txt);
        });
    });
    var hd = panel.querySelector('#nico-api-toggle');
    var bd = panel.querySelector('#nico-api-body');
    if(hd && bd) hd.addEventListener('click', function(){ bd.classList.toggle('open'); });
    refreshApi();
})();

var nicoLastDark = null;
function nicoSetPalette(dark){
    if(nicoLastDark === dark) return;
    nicoLastDark = dark;
    var st = panel.style;
    if(dark){
        st.setProperty('--m-fg','#f2f2f4');
        st.setProperty('--m-bg','#101012');
        st.setProperty('--m-sub','rgba(242,242,244,.56)');
        st.setProperty('--m-line','rgba(242,242,244,.14)');
        st.setProperty('--m-fill','rgba(242,242,244,.09)');
        st.setProperty('--m-panel','#161618');
        st.setProperty('--m-ink','#f2f2f4');
        st.setProperty('--m-on-ink','#0b0b0c');
    }else{
        st.setProperty('--m-fg','#0b0b0c');
        st.setProperty('--m-bg','#ffffff');
        st.setProperty('--m-sub','#5c5c63');
        st.setProperty('--m-line','#dedee4');
        st.setProperty('--m-fill','#f4f4f5');
        st.setProperty('--m-panel','#fafafa');
        st.setProperty('--m-ink','#0a0a0a');
        st.setProperty('--m-on-ink','#ffffff');
    }
}
function nicoMonoScheme(){
    try{
        var dark = false;
        if(panel.classList.contains('nico-theme-reset')){ dark = false; }
        else{
            var bg = nicoParseCssColor(getComputedStyle(document.body).backgroundColor);
            if(bg && bg.a > 0.1){ dark = nicoRelLum(bg.r, bg.g, bg.b) < 0.5; }
            else{
                var fg = nicoParseCssColor(getComputedStyle(document.body).color);
                if(fg && fg.a > 0.1) dark = nicoRelLum(fg.r, fg.g, fg.b) > 0.5;
            }
        }
        panel.classList.toggle('nico-mono-dark', dark);
        nicoSetPalette(dark);
    }catch(e){}
}
var nicoCoverThumb = null, nicoCoverSeq = 0, NICO_COVER_W = 1400;
function nicoCoverDown(src, cb){
    try{
        var img = new window.Image();
        img.onload = function(){
            try{
                var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
                if(!w || !h || w <= NICO_COVER_W){ cb({ src: src, data: src }); return; }
                var nw = NICO_COVER_W, nh = Math.round(h * NICO_COVER_W / w);
                var cv = document.createElement('canvas');
                cv.width = nw; cv.height = nh;
                cv.getContext('2d').drawImage(img, 0, 0, nw, nh);
                var out = '';
                try{ out = cv.toDataURL('image/jpeg', 0.9); }catch(e){ out = ''; }
                cb({ src: src, data: out || src });
            }catch(e){ cb({ src: src, data: src }); }
        };
        img.onerror = function(){ cb({ src: src, data: src }); };
        img.src = src;
    }catch(e){ cb(null); }
}
function nicoCoverApply(src){
    try{
        var pn = document.getElementById(PANEL_ID) || panel;
        if(!pn) return;
        if(!(src && String(src).indexOf('data:') === 0)){
            nicoCoverSeq++;
            nicoCoverThumb = null;
            pn.style.removeProperty('--nico-cover');
            pn.classList.remove('nico-has-cover');
            return;
        }
        var key = String(src);
        /* 显示层直接用原图：原图本来就是本地 dataURL，上屏不多花一次请求；
           压缩副本只留给云同步与下次冷启动当兜底，不再拿它铺满面板 ——
           之前那层缩略图被放大成整屏背景，就是白天看着雾蒙蒙的主因。 */
        pn.style.setProperty('--nico-cover', 'url("' + key + '")');
        pn.classList.add('nico-has-cover');
        if(nicoCoverThumb && nicoCoverThumb.src === key && nicoCoverThumb.data) return;
        var seq = ++nicoCoverSeq;
        var settle = function(t){
            if(seq !== nicoCoverSeq || !t || !t.data) return;
            nicoCoverThumb = t;
            try{ nicoProfileSet('coverbg', t).catch(function(){}); }catch(e){}
        };
        if(nicoCoverThumb === null){
            nicoProfileGet('coverbg').then(function(t){
                if(seq !== nicoCoverSeq) return;
                if(t && t.src === key && t.data){ nicoCoverThumb = t; return; }
                nicoCoverDown(key, settle);
            }).catch(function(){ if(seq === nicoCoverSeq) nicoCoverDown(key, settle); });
        }else{
            nicoCoverDown(key, settle);
        }
    }catch(e){}
}

/* ===== v1.88.0 网易云风格音乐卡片 ===== */
var NICO_MCARD_N = 5;
var NICO_MCARD_DEF = [
    { img: '', cap: "DON'T" },
    { img: '', cap: 'LEAVE' },
    { img: '', cap: 'ME' },
    { img: '', cap: 'ALONE' },
    { img: '', cap: 'GO!' }
];
var nicoMcards = null;
function nicoMcardsNorm(a){
    var out = [], i;
    for(i = 0; i < NICO_MCARD_N; i++){
        var it = (a && a[i]) || {};
        out.push({
            img: (it.img && String(it.img).indexOf('data:') === 0) ? String(it.img) : '',
            cap: (it.cap === undefined || it.cap === null) ? NICO_MCARD_DEF[i].cap : String(it.cap)
        });
    }
    return out;
}
function nicoMcardsPaint(){
    var wrap = panel.querySelector('#nico-mcards');
    if(!wrap) return;
    if(!nicoMcards) nicoMcards = nicoMcardsNorm(null);
    var h = '', i;
    for(i = 0; i < NICO_MCARD_N; i++){
        var it = nicoMcards[i];
        h += '<div class="nico-mc' + (it.img ? '' : ' ph') + '" data-mc="' + i + '">'
            + (it.img ? '<img class="nico-mc-img" src="' + it.img + '" alt="" decoding="async">' : '<div class="nico-mc-ph">＋</div>')
            + '<div class="nico-mc-cap">'
            + '<i class="nico-mc-frost"' + (it.img ? ' style="background-image:url(' + it.img + ')"' : '') + '></i>'
            + '<i class="nico-mc-tint"></i>'
            + '<span class="nico-mc-txt">' + nicoNeEsc(it.cap || '') + '</span>'
            + '</div>'
            + '</div>';
    }
    wrap.innerHTML = h;
}
function nicoMcardsSave(){
    try{ nicoProfileSet('mcards', nicoMcards).catch(function(){}); }catch(e){}
}
function nicoMcardsInit(){
    var wrap = panel.querySelector('#nico-mcards');
    if(!wrap) return;
    if(!wrap.getAttribute('data-bound')){
        wrap.setAttribute('data-bound', '1');
        wrap.addEventListener('click', function(ev){
            var cell = ev.target && ev.target.closest ? ev.target.closest('.nico-mc') : null;
            if(!cell) return;
            var i = parseInt(cell.getAttribute('data-mc'), 10);
            if(!(i >= 0 && i < NICO_MCARD_N)) return;
            if(!nicoMcards) nicoMcards = nicoMcardsNorm(null);
            var capEl = ev.target.closest('.nico-mc-cap');
            if(capEl){
                var nv = window.prompt('第 ' + (i + 1) + ' 张卡片底部文字：', nicoMcards[i].cap || '');
                if(nv === null) return;
                nicoMcards[i].cap = String(nv).slice(0, 40);
                nicoMcardsPaint();
                nicoMcardsSave();
                return;
            }
            var inp = document.createElement('input');
            inp.type = 'file';
            inp.accept = 'image/*';
            inp.onchange = function(){
                var f = inp.files && inp.files[0];
                if(!f) return;
                var rd = new FileReader();
                rd.onload = function(){
                    nicoCompress(rd.result, function(dataURL){
                        nicoMcards[i].img = dataURL;
                        nicoMcardsPaint();
                        nicoMcardsSave();
                    }, 480);
                };
                rd.readAsDataURL(f);
            };
            inp.click();
        });
    }
    nicoProfileGet('mcards').then(function(a){
        nicoMcards = nicoMcardsNorm(a);
        nicoMcardsPaint();
    }).catch(function(){
        nicoMcards = nicoMcardsNorm(null);
        nicoMcardsPaint();
    });
}

function nicoBindCoverEdit(){
    var b = panel.querySelector('.nico-mono-banner[data-edit="cover"]');
    if(!b) return;
    b.addEventListener('click', function(ev){
        ev.stopPropagation();
        if(ev.target && ev.target.closest && ev.target.closest('.nico-theme-btn')) return;
        var inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = 'image/*';
        inp.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
        document.body.appendChild(inp);
        var doneCv = function(){ try{ inp.remove(); }catch(_e){} };
        inp.onchange = function(){
            var f = inp.files && inp.files[0];
            if(!f){ doneCv(); return; }
            var rd = new FileReader();
            rd.onload = function(){
                nicoCompress(rd.result, function(dataURL){
                    var img = panel.querySelector('.nico-cover-in');
                    if(img) img.src = dataURL;
                    b.classList.add('has-cover');
                    try{ nicoCoverApply(dataURL); }catch(e){}
                    nicoSaveProfile();
                    doneCv();
                });
            };
            rd.onerror = doneCv;
            rd.readAsDataURL(f);
        };
        inp.click();
        setTimeout(doneCv, 120000);
    });
}
nicoBindCoverEdit();
try{ nicoMcardsInit(); }catch(e){}
(function(){
    var t = null;
    function poke(){
        if(t) return;
        t = setTimeout(function(){ t = null; try{ nicoMonoScheme(); }catch(e){} }, 120);
    }
    try{
        new MutationObserver(poke).observe(document.documentElement, {attributes:true, attributeFilter:['class','style','data-theme']});
        new MutationObserver(poke).observe(document.body, {attributes:true, attributeFilter:['class','style']});
    }catch(e){}
    try{ nicoMonoScheme(); }catch(e){}
})();

window.addEventListener('beforeunload', function(){
    if (document._nicoDrawPanelHandlers) {
        document.removeEventListener('touchstart', document._nicoDrawPanelHandlers.ts);
        document.removeEventListener('touchmove', document._nicoDrawPanelHandlers.tm);
        document.removeEventListener('mousedown', document._nicoDrawPanelHandlers.md);
        document.removeEventListener('mousemove', document._nicoDrawPanelHandlers.mm);
        document.removeEventListener('mouseup', document._nicoDrawPanelHandlers.mu);
    }
    if(trId) clearTimeout(trId);
    try{ nicoIdCleanup(); }catch(e){}
    try{ muProbeAbortAll(); }catch(e){}
    try{var _p=document.getElementById(PANEL_ID); if(_p)_p.remove();}catch(e){}
    try{var _s=document.getElementById(CSS_ID); if(_s)_s.remove();}catch(e){}
});

var nicoNcmAFP=(function(){
var nicoB64={
    decode:function(data){return Uint8Array.from(atob(data),function(c){return c.charCodeAt(0);});},
    encode:function(data){return btoa(String.fromCharCode.apply(null,data));}
};
'use strict'
const WASM_BINARY = "AGFzbQEAAAAB1wM6YAF/AX9gAX8AYAJ/fwF/YAJ/fwBgA39/fwF/YAZ/f39/f38Bf2ADf39/AGAEf39/fwF/YAR/f39/AGAFf39/f38Bf2AGf39/f39/AGAFf39/f38AYAh/f39/f39/fwF/YAd/f39/f39/AX9gAABgBX9+fn5+AGAHf39/f39/fwBgBX9/f39+AX9gAAF/YAR/f39/AX5gBX9/fn9/AGAIf39/f39/f38AYAR/fn5/AGAKf39/f39/f39/fwF/YAN/fn8BfmAHf39/f39+fgF/YAZ/f39/fn4Bf2ACfH8BfGABfAF8YAZ/fH9/f38Bf2AMf39/f39/f39/f39/AX9gD39/f39/f39/f39/f39/fwBgCn9/f39/f39/f38AYAt/f39/f39/f39/fwF/YAV/f39/fAF/YA1/f39/f39/f39/f39/AGACf34AYAF9AX1gAn98AGABfwF8YAR+fn5+AX9gAn5/AX9gA3x8fwF8YAJ8fAF8YAJ/fQBgA35+fgF/YAJ+fgF8YAR/f35+AGAFf39/f30AYAN/f38BfGADf39/AX1gBH9/f34BfmADf39+AGACfn4BfWACf38BfGACf38BfmACfH8Bf2AJf39/f39/f39/AX8CowEbAWEBYQAGAWEBYgALAWEBYwAVAWEBZAAIAWEBZQAGAWEBZgAGAWEBZwAAAWEBaAAOAWEBaQAHAWEBagAGAWEBawADAWEBbAAKAWEBbQABAWEBbgABAWEBbwACAWEBcAAQAWEBcQABAWEBcgAEAWEBcwAAAWEBdAAJAWEBdQACAWEBdgACAWEBdwAKAWEBeAADAWEBeQALAWEBegADAWEBQQAjA6oEqAQBAAAEAwAEAwMABBIPAAEAAwQAAQAAAAQCAgEGDg8DCQgWAgILAA4CAA8OBAADCAQAAgYGAwIkJQMJCQcAJgAMDAEFBQgnGwYDAAgAAgYAAQMDKBYCHBwpAQAAAgMGFwAXAAMABAMDCQcGAgYCKisIAQILLAMVAgEABgQAAAMQBBANAw0HBwMFAAMGCggGAAMGCwAAAAAABwADBAAJAwoGBB4LBB4LEwADAQcDAA8tLggOCAAHAAEBAQEBAQ4GBgECAgEvDwMCCAMBMAMLFQYGAgIBAQMBAQIBAQQCAAABAwIGAgISAQAAAAAACQwAAgEAAQEABB8gBB8gAgAAAyEDAgAABgMhAwMDCgsKCgsKAwoAEAQDEAMEBgIDAAIBBQEAAgQIMQAyEwcFBxMHBgYGEzMHAAECBDQ1DwI2NwgWDwI4GwMdBgQYAAMAAwQSAgIAARAXOQ0JAQEKCgoLCwsECAgIBAQBAA4IAQEAAQAIARQCAgABAAMBAAQAAAQIFAQBAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADAwMAAwMDAAABAQkCDAwJDAwACQAJDAwBCQgJBAcEAgQCAQkBBAcEAgQCBwcHAQQBAQEBAAoKBRkFGQ0GDQ0BDQACDQ0MBQUFBQUMBQUFBQUJGiIRCREJCQkaACIRCREACQkFBQUFBQUFBQUFBQMFBQUFBQEFBwUECAkECAkEAQQEBAYBAgAIBgMEBwFwAeoC6gIFBgEBgAKAAgYJAX8BQYCxwgILBzkMAUICAAFDAMwBAUQBAAFFACgBRgAbAUcA5QIBSADXAQFJAPECAUoA8AIBSwDvAgFMAO4CAU0A7QIJkAUBAEEBC+kCvAOEA+sC6ALkAuACwQTABL8EvgS8BLkEtwSvBPsDwgSnBKkBrQT6A/gD9QPFA+0D5wPdA9MDgQJZKZIBgwOBAvMC8gLsAucC5gLcAeoC6QLjAkvhAuIC3wLeAscBvQS7BLoEWbgEggMbkgHrA+kDtwO1A7MDsQOvA60DqwOpA6cDpQOjA6EDnwOdA4sC7APqA4gC2wPaA9kD2APXA4kC1gPVA9QDjgLRA9ADzwPOA80DS8wDywODAsMDwQPAA78DvQO6A4ICwgOUBJkEvgO7A7kDWSkp6APmA+UD5APjA+ID4QPgA4kC3wPeA9wDKYcChwK3AbYBtgHSA7YBKcoDyQO3AUtLyAOEAinHA8YDtwFLS8QDhAJZKbYEtQS0BFkpswSyBLEEKbAErgSsBKsExALEAqoEqQSoBKYEpQQppASjBKIEoQS5ArkCoASfBJ4EnQScBCmbBJoEmASXBJYElQSTBJIEKZEEkASPBI4EjQSMBIsEigRZKawCiQSIBIcEhgSFBIQEuAO0A7ADpAOgA6wDqANZKawCgwSCBIEEgAT/A/4DtgOyA64DogOeA6oDpgOzAYAC/QOzAYAC/AMplwGXAU9PT6ICS2NjKZcBlwFPT0+iAktjYymWAZYBT09PoQJLY2MplgGWAU9PT6ECS2NjKfkD9wMp9gP0AynzA/IDKfED8AMpjwLvA7gBKY8C7gO4AXWbA7gBmgOZA5gDS0uXA5YDlQP2AZQD9gGwAfQBkwOSA68B8AGQA48DkwGKA4sDiQOOA40DjAOuAe4BiAOHA60B7QGGA4UDWSmBA4ADnAPkAeQBWSmSAZIB/wIp/gL0AvcC/QIp9QL4AvwCKfYC+QL7Ain6AgqujQyoBMwMAQd/AkAgAEUNACAAQQhrIgMgAEEEaygCACIBQXhxIgBqIQUCQCABQQFxDQAgAUEDcUUNASADIAMoAgAiAWsiA0GgrQIoAgBJDQEgACABaiEAIANBpK0CKAIARwRAIAFB/wFNBEAgAygCCCICIAFBA3YiBEEDdEG4rQJqRhogAiADKAIMIgFGBEBBkK0CQZCtAigCAEF+IAR3cTYCAAwDCyACIAE2AgwgASACNgIIDAILIAMoAhghBgJAIAMgAygCDCIBRwRAIAMoAggiAiABNgIMIAEgAjYCCAwBCwJAIANBFGoiAigCACIEDQAgA0EQaiICKAIAIgQNAEEAIQEMAQsDQCACIQcgBCIBQRRqIgIoAgAiBA0AIAFBEGohAiABKAIQIgQNAAsgB0EANgIACyAGRQ0BAkAgAyADKAIcIgJBAnRBwK8CaiIEKAIARgRAIAQgATYCACABDQFBlK0CQZStAigCAEF+IAJ3cTYCAAwDCyAGQRBBFCAGKAIQIANGG2ogATYCACABRQ0CCyABIAY2AhggAygCECICBEAgASACNgIQIAIgATYCGAsgAygCFCICRQ0BIAEgAjYCFCACIAE2AhgMAQsgBSgCBCIBQQNxQQNHDQBBmK0CIAA2AgAgBSABQX5xNgIEIAMgAEEBcjYCBCAAIANqIAA2AgAPCyADIAVPDQAgBSgCBCIBQQFxRQ0AAkAgAUECcUUEQCAFQaitAigCAEYEQEGorQIgAzYCAEGcrQJBnK0CKAIAIABqIgA2AgAgAyAAQQFyNgIEIANBpK0CKAIARw0DQZitAkEANgIAQaStAkEANgIADwsgBUGkrQIoAgBGBEBBpK0CIAM2AgBBmK0CQZitAigCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyABQXhxIABqIQACQCABQf8BTQRAIAUoAggiAiABQQN2IgRBA3RBuK0CakYaIAIgBSgCDCIBRgRAQZCtAkGQrQIoAgBBfiAEd3E2AgAMAgsgAiABNgIMIAEgAjYCCAwBCyAFKAIYIQYCQCAFIAUoAgwiAUcEQCAFKAIIIgJBoK0CKAIASRogAiABNgIMIAEgAjYCCAwBCwJAIAVBFGoiAigCACIEDQAgBUEQaiICKAIAIgQNAEEAIQEMAQsDQCACIQcgBCIBQRRqIgIoAgAiBA0AIAFBEGohAiABKAIQIgQNAAsgB0EANgIACyAGRQ0AAkAgBSAFKAIcIgJBAnRBwK8CaiIEKAIARgRAIAQgATYCACABDQFBlK0CQZStAigCAEF+IAJ3cTYCAAwCCyAGQRBBFCAGKAIQIAVGG2ogATYCACABRQ0BCyABIAY2AhggBSgCECICBEAgASACNgIQIAIgATYCGAsgBSgCFCICRQ0AIAEgAjYCFCACIAE2AhgLIAMgAEEBcjYCBCAAIANqIAA2AgAgA0GkrQIoAgBHDQFBmK0CIAA2AgAPCyAFIAFBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAsgAEH/AU0EQCAAQQN2IgFBA3RBuK0CaiEAAn9BkK0CKAIAIgJBASABdCIBcUUEQEGQrQIgASACcjYCACAADAELIAAoAggLIQIgACADNgIIIAIgAzYCDCADIAA2AgwgAyACNgIIDwtBHyECIANCADcCECAAQf///wdNBEAgAEEIdiIBIAFBgP4/akEQdkEIcSIBdCICIAJBgOAfakEQdkEEcSICdCIEIARBgIAPakEQdkECcSIEdEEPdiABIAJyIARyayIBQQF0IAAgAUEVanZBAXFyQRxqIQILIAMgAjYCHCACQQJ0QcCvAmohAQJAAkACQEGUrQIoAgAiBEEBIAJ0IgdxRQRAQZStAiAEIAdyNgIAIAEgAzYCACADIAE2AhgMAQsgAEEAQRkgAkEBdmsgAkEfRht0IQIgASgCACEBA0AgASIEKAIEQXhxIABGDQIgAkEddiEBIAJBAXQhAiAEIAFBBHFqIgdBEGooAgAiAQ0ACyAHIAM2AhAgAyAENgIYCyADIAM2AgwgAyADNgIIDAELIAQoAggiACADNgIMIAQgAzYCCCADQQA2AhggAyAENgIMIAMgADYCCAtBsK0CQbCtAigCAEEBayIAQX8gABs2AgALCxwAIAAtAAtBB3YEQCAAKAIIGiAAKAIAEBsLIAALMwEBfyAAQQEgABshAAJAA0AgABAoIgENAUGMrQIoAgAiAQRAIAERDgAMAQsLEAcACyABC4EEAQN/IAJBgARPBEAgACABIAIQERogAA8LIAAgAmohAwJAIAAgAXNBA3FFBEACQCAAQQNxRQRAIAAhAgwBCyACRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAkEDcUUNASACIANJDQALCwJAIANBfHEiBEHAAEkNACACIARBQGoiBUsNAANAIAIgASgCADYCACACIAEoAgQ2AgQgAiABKAIINgIIIAIgASgCDDYCDCACIAEoAhA2AhAgAiABKAIUNgIUIAIgASgCGDYCGCACIAEoAhw2AhwgAiABKAIgNgIgIAIgASgCJDYCJCACIAEoAig2AiggAiABKAIsNgIsIAIgASgCMDYCMCACIAEoAjQ2AjQgAiABKAI4NgI4IAIgASgCPDYCPCABQUBrIQEgAkFAayICIAVNDQALCyACIARPDQEDQCACIAEoAgA2AgAgAUEEaiEBIAJBBGoiAiAESQ0ACwwBCyADQQRJBEAgACECDAELIAAgA0EEayIESwRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAiABLQABOgABIAIgAS0AAjoAAiACIAEtAAM6AAMgAUEEaiEBIAJBBGoiAiAETQ0ACwsgAiADSQRAA0AgAiABLQAAOgAAIAFBAWohASACQQFqIgIgA0cNAAsLIAALywIBBH8CQCABAn8gAC0AC0EHdgRAIAAoAgQMAQsgAC0ACwsiAksEQCMAQRBrIgMkACABIAJrIgUEQCAALQALQQd2BH8gACgCCEH/////B3FBAWsFQQoLIQQCfyAALQALQQd2BEAgACgCBAwBCyAALQALCyICIAVqIQEgBSAEIAJrSwRAIAAgBCABIARrIAIgAhCsAQsgAgJ/IAAtAAtBB3YEQCAAKAIADAELIAALIgRqIAVBABDqAQJAIAAtAAtBB3YEQCAAIAE2AgQMAQsgACABOgALCyADQQA6AA8gASAEaiADLQAPOgAACwwBCyMAQRBrIgMkAAJAIAAtAAtBB3YEQCAAKAIAIQIgA0EAOgAPIAEgAmogAy0ADzoAACAAIAE2AgQMAQsgA0EAOgAOIAAgAWogAy0ADjoAACAAIAE6AAsLCyADQRBqJAALGwEBfyMAQRBrIgEkACAAEMQBIAFBEGokACAAC/ICAgJ/AX4CQCACRQ0AIAAgAmoiA0EBayABOgAAIAAgAToAACACQQNJDQAgA0ECayABOgAAIAAgAToAASADQQNrIAE6AAAgACABOgACIAJBB0kNACADQQRrIAE6AAAgACABOgADIAJBCUkNACAAQQAgAGtBA3EiBGoiAyABQf8BcUGBgoQIbCIBNgIAIAMgAiAEa0F8cSIEaiICQQRrIAE2AgAgBEEJSQ0AIAMgATYCCCADIAE2AgQgAkEIayABNgIAIAJBDGsgATYCACAEQRlJDQAgAyABNgIYIAMgATYCFCADIAE2AhAgAyABNgIMIAJBEGsgATYCACACQRRrIAE2AgAgAkEYayABNgIAIAJBHGsgATYCACAEIANBBHFBGHIiBGsiAkEgSQ0AIAGtQoGAgIAQfiEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkEgayICQR9LDQALCyAAC7QCAQZ/IAEQzgIhAyMAQRBrIgUkAAJAIAMgACICLQALQQd2BH8gAigCCEH/////B3FBAWsFQQELIgJNBEACfyAAIgItAAtBB3YEQCACKAIADAELIAILIgYhBCADIgAEfwJAIAAgBCABa0ECdUsEQANAIAQgAEEBayIAQQJ0IgdqIAEgB2ooAgA2AgAgAA0ADAILAAsgAEUNAANAIAQgASgCADYCACAEQQRqIQQgAUEEaiEBIABBAWsiAA0ACwtBAAUgBAsaIAVBADYCDCAGIANBAnRqIAUoAgw2AgACQCACLQALQQd2BEAgAiADNgIEDAELIAIgAzoACwsMAQsgACACIAMgAmsCfyAALQALQQd2BEAgACgCBAwBCyAALQALCyIAQQAgACADIAEQ6AELIAVBEGokAAvOAQEEfyABEHQhAiMAQRBrIgQkAAJAIAIgAC0AC0EHdgR/IAAoAghB/////wdxQQFrBUEKCyIDTQRAAn8gAC0AC0EHdgRAIAAoAgAMAQsgAAsiAyEFIAIEQCAFIAEgAhBoCyAEQQA6AA8gAiADaiAELQAPOgAAAkAgAC0AC0EHdgRAIAAgAjYCBAwBCyAAIAI6AAsLDAELIAAgAyACIANrAn8gAC0AC0EHdgRAIAAoAgQMAQsgAC0ACwsiAEEAIAAgAiABEJABCyAEQRBqJAAL3AICBH8BfgJAAkAgACkDcCIFUEUEQCAAKQN4IAVZDQELIwBBEGsiAiQAQX8hAwJAAn8gACAALQBKIgFBAWsgAXI6AEogACgCFCAAKAIcSwRAIABBAEEAIAAoAiQRBAAaCyAAQQA2AhwgAEIANwMQIAAoAgAiAUEEcQRAIAAgAUEgcjYCAEF/DAELIAAgACgCLCAAKAIwaiIENgIIIAAgBDYCBCABQRt0QR91Cw0AIAAgAkEPakEBIAAoAiARBABBAUcNACACLQAPIQMLIAJBEGokACADQQBODQELIABBADYCaEF/DwsgAAJ/IAAoAggiAiAAKQNwIgVQDQAaIAIgBSAAKQN4Qn+FfCIFIAIgACgCBCIBa6xZDQAaIAEgBadqCzYCaCAAKAIEIQEgAgRAIAAgACkDeCACIAFrQQFqrHw3A3gLIAFBAWsiAC0AACADRwRAIAAgAzoAAAsgAwuBAQECfwJAAkAgAkEETwRAIAAgAXJBA3ENAQNAIAAoAgAgASgCAEcNAiABQQRqIQEgAEEEaiEAIAJBBGsiAkEDSw0ACwsgAkUNAQsDQCAALQAAIgMgAS0AACIERgRAIAFBAWohASAAQQFqIQAgAkEBayICDQEMAgsLIAMgBGsPC0EAC+sEAQd/AkBByJ4CLQAAQQFxDQBByJ4CEC9FDQAjAEEgayIEJAADQCAEQQhqIAFBAnRqAn9BACEAAkBByRRB4xpBASABdEH/////B3EbIgItAAANAEGvFBDCASICBEAgAi0AAA0BCyABQQxsQbC0AWoQwgEiAgRAIAItAAANAQtBthQQwgEiAgRAIAItAAANAQtB4hkhAgsCQANAAkAgACACai0AACIDRQ0AIANBL0YNAEEPIQUgAEEBaiIAQQ9HDQEMAgsLIAAhBQtB4hkhAwJAAkACQAJAAkAgAi0AACIAQS5GDQAgAiAFai0AAA0AIAIhAyAAQcMARw0BCyADLQABRQ0BCyADQeIZEIcBRQ0AIANB8BMQhwENAQsgAUUEQEHkswEhACADLQABQS5GDQILQQAMAgtBnJ0CKAIAIgAEQANAIAMgAEEIahCHAUUNAiAAKAIYIgANAAsLQZydAigCACIABEADQCAAIAMgAEEIahCHAUUNAxogACgCGCIADQALCwJAQRwQKCIARQRAQQAhAAwBCyAAQeSzASkCADcCACAAQQhqIgIgAyAFEB4aIAIgBWpBADoAACAAQZydAigCADYCGEGcnQIgADYCAAsgAEHkswEgACABchshAAsgAAsiADYCACAGIABBAEdqIQYgAUEBaiIBQQZHDQALQYC0ASEBAkACQAJAIAYOAgIAAQsgBCgCCEHkswFHDQBBmLQBIQEMAQtBGBAoIgFFDQAgASAEKQMINwIAIAEgBCkDGDcCECABIAQpAxA3AggLIARBIGokAEHEngIgATYCAEHIngIQLgtBxJ4CKAIAC98KAgV/D34jAEHgAGsiBSQAIARC////////P4MiDUIPhiADQjGIhCEOIAIgBIVCgICAgICAgICAf4MhCiACQv///////z+DIgtCIIghDyANQhGIIRAgBEIwiKdB//8BcSEHAkACQCACQjCIp0H//wFxIglBAWtB/f8BTQRAIAdBAWtB/v8BSQ0BCyABUCACQv///////////wCDIgxCgICAgICAwP//AFQgDEKAgICAgIDA//8AURtFBEAgAkKAgICAgIAghCEKDAILIANQIARC////////////AIMiAkKAgICAgIDA//8AVCACQoCAgICAgMD//wBRG0UEQCAEQoCAgICAgCCEIQogAyEBDAILIAEgDEKAgICAgIDA//8AhYRQBEAgAiADhFAEQEKAgICAgIDg//8AIQpCACEBDAMLIApCgICAgICAwP//AIQhCkIAIQEMAgsgAyACQoCAgICAgMD//wCFhFAEQCABIAyEIQJCACEBIAJQBEBCgICAgICA4P//ACEKDAMLIApCgICAgICAwP//AIQhCgwCCyABIAyEUARAQgAhAQwCCyACIAOEUARAQgAhAQwCCyAMQv///////z9YBEAgBUHQAGogASALIAEgCyALUCIGG3kgBkEGdK18pyIGQQ9rEDxBECAGayEGIAUpA1giC0IgiCEPIAUpA1AhAQsgAkL///////8/Vg0AIAVBQGsgAyANIAMgDSANUCIIG3kgCEEGdK18pyIIQQ9rEDwgBiAIa0EQaiEGIAUpA0giAkIPhiAFKQNAIgNCMYiEIQ4gAkIRiCEQCyADQg+GQoCA/v8PgyICIAFCIIgiBH4iEiADQhGIQv////8PgyIMIAFC/////w+DIgF+fCIRQiCGIg0gASACfnwiAyANVK0gAiALQv////8PgyILfiIVIAQgDH58IhMgDkL/////D4MiDSABfnwiFCARIBJUrUIghiARQiCIhHwiESACIA9CgIAEhCIOfiIWIAsgDH58Ig8gBCANfnwiEiAQQv////8Hg0KAgICACIQiAiABfnwiEEIghnwiF3whASAHIAlqIAZqQf//AGshBgJAIAsgDX4iGCAMIA5+fCIMIBhUrSAMIAIgBH58IgQgDFStfCACIA5+fCAEIAQgEyAVVK0gEyAUVq18fCIEVq18IAIgC34iCyANIA5+fCICIAtUrUIghiACQiCIhHwgBCACQiCGfCICIARUrXwgAiACIBAgElStIA8gFlStIA8gElatfHxCIIYgEEIgiIR8IgJWrXwgAiACIBEgFFStIBEgF1atfHwiAlatfCIEQoCAgICAgMAAg1BFBEAgBkEBaiEGDAELIANCP4ghCyAEQgGGIAJCP4iEIQQgAkIBhiABQj+IhCECIANCAYYhAyALIAFCAYaEIQELIAZB//8BTgRAIApCgICAgICAwP//AIQhCkIAIQEMAQsCfiAGQQBMBEBBASAGayIHQYABTwRAQgAhAQwDCyAFQTBqIAMgASAGQf8AaiIGEDwgBUEgaiACIAQgBhA8IAVBEGogAyABIAcQbiAFIAIgBCAHEG4gBSkDMCAFKQM4hEIAUq0gBSkDICAFKQMQhIQhAyAFKQMoIAUpAxiEIQEgBSkDACECIAUpAwgMAQsgBEL///////8/gyAGrUIwhoQLIAqEIQogA1AgAUIAWSABQoCAgICAgICAgH9RG0UEQCAKIAJCAXwiASACVK18IQoMAQsgAyABQoCAgICAgICAgH+FhFBFBEAgAiEBDAELIAogAiACQgGDfCIBIAJUrXwhCgsgACABNwMAIAAgCjcDCCAFQeAAaiQAC40uAQt/IwBBEGsiCyQAAkACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQZCtAigCACIGQRAgAEELakF4cSAAQQtJGyIHQQN2IgJ2IgFBA3EEQCABQX9zQQFxIAJqIgNBA3QiAUHArQJqKAIAIgRBCGohAAJAIAQoAggiAiABQbitAmoiAUYEQEGQrQIgBkF+IAN3cTYCAAwBCyACIAE2AgwgASACNgIICyAEIANBA3QiAUEDcjYCBCABIARqIgEgASgCBEEBcjYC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AiAHNgIEIAIgACADQQJ0ajYCDCAEQRBqJAAjAEEQayIAJAAgACACKAIINgIAIAIoAgghAyAAIAJBCGo2AgggACADIAZBAnRqNgIEIAAoAgAhAwNAIAAoAgQgA0cEQCACKAIQGiAAKAIAQQA2AgAgACAAKAIAQQRqIgM2AgAMAQsLIAAoAgggACgCADYCACAAQRBqJABBoKsCKAIAIgYiAEGoqwIoAgAgAGtBAnVBAnRqGiACQQRqIgMiACAAKAIAQaSrAigCACAGayIAayIENgIAIABBAEoEQCAEIAYgABAeGgtBoKsCIAMQoQFBpKsCIAJBCGoQoQFBqKsCIAJBDGoQoQEgAiACKAIENgIAQaSrAigCAEGgqwIoAgAiAGsaQairAigCABogAigCBCEAA0AgACACKAIIRwRAIAIoAhAaIAIgAigCCEEEazYCCAwBCwsgAigCAARAIAIoAhAgAigCACIAIAIoAgwgAGtBAnUQ/AELCyAIQSBqJAAMAQsgACACSQRAQaSrAigCAEGgqwIoAgAiAmsaQaCrAiAAQQJ0IAJqEPoBQaCrAigCACIAQairAigCACAAa0ECdUECdGoaQaSrAigCABoLCwtBoKsCKAIAIAFBAnRqKAIABEBBoKsCKAIAIAFBAnRqKAIAIgAgACgCBEEBayICNgIEIAJBf0YEQCAAIAAoAgAoAggRAQALCyAFKAIIIQAgBUEANgIIQaCrAigCACABQQJ0aiAANgIAIAUoAgghACAFQQA2AgggAARAIAAgACgCBEEBayIBNgIEIAFBf0YEQCAAIAAoAgAoAggRAQALCyAFQRBqJAALNAEBfyMAQRBrIgMkACADIAE2AgwgACADQQxqKAIANgIAIAAgAigCADYCBCADQRBqJAAgAAs2AQF/An8gACgCACIAKAIMIgEgACgCEEYEQCAAIAAoAgAoAiQRAAAMAQsgAS0AAAtBGHRBGHULagEDfyMAQRBrIgEkACABQQA2AgwgASAANgIEIAEgADYCACABIABBAWo2AgggASECIwBBEGsiAyQAIANBCGoiACACKAIENgIAIAAoAgBBAToAACACKAIIQQE6AAAgA0EQaiQAIAFBEGokAAuUAQEEfyMAQRBrIgEkACABQQA2AgwgASAANgIEIAEgADYCACABIABBAWo2AgggASEDIwBBEGsiBCQAIARBCGoiACADKAIENgIAIAAoAgAtAABFBEACfwJAIAMoAggiAi0AACIAQQFHBH8gAEECcQ0BIAJBAjoAAEEBBUEACwwBCwALIQILIARBEGokACABQRBqJAAgAgsNACAAKAIAELYCGiAACw0AIAAoAgAQuwIaIAALZgEBfyACRQRAIAAoAgQgASgCBEYPCyAAIAFGBEBBAQ8LAn8jAEEQayIDIgIgADYCCCACIAIoAggoAgQ2AgwgAigCDAsCfyADIgAgATYCCCAAIAAoAggoAgQ2AgwgACgCDAsQhwFFCwkAIAAgARC3AgsJACAAIAEQvAILrAEBAX8CQCAAAn8gACgCvC0iAUEQRgRAIAAgACgCFCIBQQFqNgIUIAEgACgCCGogAC0AuC06AAAgACAAKAIUIgFBAWo2AhQgASAAKAIIaiAAQbktai0AADoAACAAQQA7AbgtQQAMAQsgAUEISA0BIAAgACgCFCIBQQFqNgIUIAEgACgCCGogAC0AuC06AAAgACAAQbktai0AADsBuC0gACgCvC1BCGsLNgK8LQsLkwIBA38gAC0AAEEgcUUEQAJAIAEhAwJAIAIgACIBKAIQIgAEfyAABQJ/IAEgAS0ASiIAQQFrIAByOgBKIAEoAgAiAEEIcQRAIAEgAEEgcjYCAEF/DAELIAFCADcCBCABIAEoAiwiADYCHCABIAA2AhQgASAAIAEoAjBqNgIQQQALDQEgASgCEAsgASgCFCIFa0sEQCABIAMgAiABKAIkEQQAGgwCCwJAIAEsAEtBAEgNACACIQADQCAAIgRFDQEgAyAEQQFrIgBqLQAAQQpHDQALIAEgAyAEIAEoAiQRBAAgBEkNASADIARqIQMgAiAEayECIAEoAhQhBQsgBSADIAIQHhogASABKAIUIAJqNgIUCwsLCwUAEAcAC3UBAX4gACABIAR+IAIgA358IANCIIgiAiABQiCIIgR+fCADQv////8PgyIDIAFC/////w+DIgF+IgVCIIggAyAEfnwiA0IgiHwgASACfiADQv////8Pg3wiAUIgiHw3AwggACAFQv////8PgyABQiCGhDcDAAtYAQF/IwBBEGsiAiQAIAAtAAtBB3YEQCAAKAIIGiAAKAIAEBsLIAAgASgCCDYCCCAAIAEpAgA3AgAgAUEAOgALIAJBADoADyABIAItAA86AAAgAkEQaiQAC2kBAX8jAEEQayIFJAAgBSACNgIMIAUgBDYCCCAFIAVBDGoQUCECIAAgASADIAUoAggQoAEhASACKAIAIgAEQEHUnAIoAgAaIAAEQEHUnAJBkJsCIAAgAEF/Rhs2AgALCyAFQRBqJAAgAQvkAQECfwJAAn8gAC0AC0EHdgRAIAAoAgQMAQsgAC0ACwtFDQAgAiABa0EFSA0AIAEgAhCYASACQQRrIQQCfyAALQALQQd2BEAgACgCBAwBCyAALQALCwJ/IAAtAAtBB3YEQCAAKAIADAELIAALIgJqIQUCQANAAkAgAiwAACEAIAEgBE8NAAJAIABBAEwNACAAQf8ATg0AIAEoAgAgAiwAAEcNAwsgAUEEaiEBIAIgBSACa0EBSmohAgwBCwsgAEEATA0BIABB/wBODQEgAiwAACAEKAIAQQFrSw0BCyADQQQ2AgALC1ABAX4CQCADQcAAcQRAIAEgA0FAaq2GIQJCACEBDAELIANFDQAgAiADrSIEhiABQcAAIANrrYiEIQIgASAEhiEBCyAAIAE3AwAgACACNwMICwwAIAAgARC3AkEBcwsMACAAIAEQvAJBAXMLbwEBfyMAQYACayIFJAACQCAEQYDABHENACACIANMDQAgBSABQf8BcSACIANrIgJBgAIgAkGAAkkiARsQIRogAUUEQANAIAAgBUGAAhA2IAJBgAJrIgJB/wFLDQALCyAAIAUgAhA2CyAFQYACaiQACwoAIABB6J4CEGcLCABB2gsQXAALiwIBBn8CQCAAKAIEIgBFDQAgASgCACABIAEtAAsiAkEYdEEYdUEASCIDGyEGIAEoAgQgAiADGyEBA0ACQAJAAkACQAJAAkAgACgCFCAALQAbIgIgAkEYdEEYdUEASCIEGyICIAEgASACSyIHGyIDBEAgBiAAQRBqIgUoAgAgBSAEGyIEIAMQJSIFRQRAIAEgAkkNAgwDCyAFQQBODQIMAQsgASACTw0CCyAAKAIAIgANBQwGCyAEIAYgAxAlIgINAQsgBw0BDAILIAJBAE4NAQsgACgCBCIADQEMAgsLIABFDQAgAEEcag8LQQgQBiIAIgFBpxMQ5gEgAUGAigI2AgAgAEGgigJBEhAFAAsKACAAQfCeAhBnC9EJAgR/BH4jAEHwAGsiBSQAIARC////////////AIMhCgJAAkAgAUIBfSILQn9RIAJC////////////AIMiCSABIAtWrXxCAX0iC0L///////+///8AViALQv///////7///wBRG0UEQCADQgF9IgtCf1IgCiADIAtWrXxCAX0iC0L///////+///8AVCALQv///////7///wBRGw0BCyABUCAJQoCAgICAgMD//wBUIAlCgICAgICAwP//AFEbRQRAIAJCgICAgICAIIQhBCABIQMMAgsgA1AgCkKAgICAgIDA//8AVCAKQoCAgICAgMD//wBRG0UEQCAEQoCAgICAgCCEIQQMAgsgASAJQoCAgICAgMD//wCFhFAEQEKAgICAgIDg//8AIAIgASADhSACIASFQoCAgICAgICAgH+FhFAiBhshBEIAIAEgBhshAwwCCyADIApCgICAgICAwP//AIWEUA0BIAEgCYRQBEAgAyAKhEIAUg0CIAEgA4MhAyACIASDIQQMAgsgAyAKhFBFDQAgASEDIAIhBAwBCyADIAEgASADVCAJIApUIAkgClEbIgcbIQogBCACIAcbIgtC////////P4MhCSACIAQgBxsiAkIwiKdB//8BcSEIIAtCMIinQf//AXEiBkUEQCAFQeAAaiAKIAkgCiAJIAlQIgYbeSAGQQZ0rXynIgZBD2sQPCAFKQNoIQkgBSkDYCEKQRAgBmshBgsgASADIAcbIQMgAkL///////8/gyEEIAhFBEAgBUHQAGogAyAEIAMgBCAEUCIHG3kgB0EGdK18pyIHQQ9rEDxBECAHayEIIAUpA1ghBCAFKQNQIQMLIARCA4YgA0I9iIRCgICAgICAgASEIQQgCUIDhiAKQj2IhCEJIAIgC4UhDAJ+IANCA4YiASAGIAhrIgdFDQAaIAdB/wBLBEBCACEEQgEMAQsgBUFAayABIARBgAEgB2sQPCAFQTBqIAEgBCAHEG4gBSkDOCEEIAUpAzAgBSkDQCAFKQNIhEIAUq2ECyECIAlCgICAgICAgASEIQkgCkIDhiEDAkAgDEIAUwRAIAMgAn0iASAJIAR9IAIgA1atfSIEhFAEQEIAIQNCACEEDAMLIARC/////////wNWDQEgBUEgaiABIAQgASAEIARQIgcbeSAHQQZ0rXynQQxrIgcQPCAGIAdrIQYgBSkDKCEEIAUpAyAhAQwBCyACIAN8IgEgAlStIAQgCXx8IgRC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AjQRBAAgAUEKbGohAQwBCwtBAiEFIAAgB0EIahAzRQ0BCyACIAIoAgAgBXI2AgALIAdBEGokACABC4sCAQR/IwBBEGsiBSQAIAUgATYCCEEAIQFBBiEGAkACQCAAIAVBCGoQNA0AQQQhBiAAEC0iByIIQQBOBH8gAygCCCAIQf8BcUEBdGovAQBBgBBxQQBHBUEAC0UNACADIAdBACADKAIAKAIkEQQAIQEDQAJAIAAQMRogAUEwayEBIAAgBUEIahA+RQ0AIARBAkgNACAAEC0iBiIHQQBOBH8gAygCCCAHQf8BcUEBdGovAQBBgBBxQQBHBUEAC0UNAyAEQQFrIQQgAyAGQQAgAygCACgCJBEEACABQQpsaiEBDAELC0ECIQYgACAFQQhqEDRFDQELIAIgAigCACAGcjYCAAsgBUEQaiQAIAELvAEBA38jAEEQayIFJAAgBSABNgIMIAUgAzYCCCAFIAVBDGoQUCEGIAUoAgghBCMAQRBrIgMkACADIAQ2AgwgAyAENgIIQX8hAQJAQQBBACACIAQQoAEiBEEASA0AIAAgBEEBaiIEECgiADYCACAARQ0AIAAgBCACIAMoAgwQoAEhAQsgA0EQaiQAIAYoAgAiAARAQdScAigCABogAARAQdScAkGQmwIgACAAQX9GGzYCAAsLIAVBEGokACABCy4AAkAgACgCBEHKAHEiAARAIABBwABGBEBBCA8LIABBCEcNAUEQDwtBAA8LQQoL+QECA34CfyMAQRBrIgUkAAJ+IAG9IgNC////////////AIMiAkKAgICAgICACH1C/////////+//AFgEQCACQjyGIQQgAkIEiEKAgICAgICAgDx8DAELIAJCgICAgICAgPj/AFoEQCADQjyGIQQgA0IEiEKAgICAgIDA//8AhAwBCyACUARAQgAMAQsgBSACQgAgA6dnQSBqIAJCIIinZyACQoCAgIAQVBsiBkExahA8IAUpAwAhBCAFKQMIQoCAgICAgMAAhUGM+AAgBmutQjCGhAshAiAAIAQ3AwAgACACIANCgICAgICAgICAf4OENwMIIAVBEGokAAsEACAAC5QFAQN/IwBBIGsiCCQAIAggAjYCECAIIAE2AhggCEEIaiIBIAMoAhwiAjYCACACIAIoAgRBAWo2AgQgARBAIQkgASgCACIBIAEoAgRBAWsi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ACgCACICIQAgARAqIgMhASABIAAoAgwgACgCCGtBAnVJBH8gACgCCCABQQJ0aigCAEEARwVBAAtFBEAQNwALIAIoAgggA0ECdGooAgAL1QIBAn8CQCAAIAFGDQAgASAAIAJqIgRrQQAgAkEBdGtNBEAgACABIAIQHhoPCyAAIAFzQQNxIQMCQAJAIAAgAUkEQCADDQIgAEEDcUUNAQNAIAJFDQQgACABLQAAOgAAIAFBAWohASACQQFrIQIgAEEBaiIAQQNxDQALDAELAkAgAw0AIARBA3EEQANAIAJFDQUgACACQQFrIgJqIgMgASACai0AADoAACADQQNxDQALCyACQQNNDQADQCAAIAJBBGsiAmogASACaigCADYCACACQQNLDQALCyACRQ0CA0AgACACQQFrIgJqIAEgAmotAAA6AAAgAg0ACwwCCyACQQNNDQADQCAAIAEoAgA2AgAgAUEEaiEBIABBBGohACACQQRrIgJBA0sNAAsLIAJFDQADQCAAIAEtAAA6AAAgAEEBaiEAIAFBAWohASACQQFrIgINAAsLC1IBAn9BnJICKAIAIgEgAEEDakF8cSICaiEAAkAgAkEAIAAgAU0bDQAgAD8AQRB0SwRAIAAQEkUNAQtBnJICIAA2AgAgAQ8LQaibAkEwNgIAQX8LCAAgABDHARoLLAACQCAAIAFGDQADQCAAIAFBAWsiAU8NASAAIAEQowIgAEEBaiEADAALAAsLswEBBX8jAEEQayIFJAAgARB0IQIjAEEQayIEJAACQCACQW9NBEACQCACQQpNBEAgACACOgALIAAhAwwBCyAAIAJBC08EfyACQRBqQXBxIgMgA0EBayIDIANBC0YbBUEKC0EBaiIGEB0iAzYCACAAIAZBgICAgHhyNgIIIAAgAjYCBAsgAyABIAIQTiAEQQA6AA8gAiADaiAELQAPOgAAIARBEGokAAwBCxBFAAsgBUEQaiQAC9sBAgF/An5BASEEAkAgAEIAUiABQv///////////wCDIgVCgICAgICAwP//AFYgBUKAgICAgIDA//8AURsNACACQgBSIANC////////////AIMiBkKAgICAgIDA//8AViAGQoCAgICAgMD//wBRGw0AIAAgAoQgBSAGhIRQBEBBAA8LIAEgA4NCAFkEQEF/IQQgACACVCABIANTIAEgA1Eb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ADcCACACIAUoAgg2AgggAiAFKQMANwIAQQEMAgsgBSAAKAIINgIIIAUgACkCADcDACAAIAEoAgg2AgggACABKQIANwIAIAEgBSgCCDYCCCABIAUpAwA3AgBBASACIAEgBCgCABECAEUNARogBSABKAIINgIIIAUgASkCADcDACABIAIoAgg2AgggASACKQIANwIAIAIgBSgCCDYCCCACIAUpAwA3AgALQQILIQYCQCADIAIgBCgCABECAEUNACAFIAIoAgg2AgggBSACKQIANwMAIAIgAygCCDYCCCACIAMpAgA3AgAgAyAFKAIINgIIIAMgBSkDADcCACACIAEgBCgCABECAEUEQCAGQQFqIQYMAQsgBSABKAIINgIIIAUgASkCADcDACABIAIoAgg2AgggASACKQIANwIAIAIgBSgCCDYCCCACIAUpAwA3AgAgASAAIAQoAgARAgBFBEAgBkECaiEGDAELIAUgACgCCDYCCCAFIAApAgA3AwAgACABKAIINgIIIAAgASkCADcCACABIAUoAgg2AgggASAFKQMANwIAIAZBA2ohBgsgBUEQaiQAIAYL7QMCA30CfyACKgIEIQUCQCABKgIEIgQgACoCBCIGXkUEQCAEIAVdRQRAIAUhBAwCCyABKAIAIQcgASACKAIANgIAIAIgBzYCACABIAU4AgQgAiAEOAIEQQEhByABKgIEIgUgACoCBCIGXkUNASAAKAIAIQcgACABKAIANgIAIAEgBzYCACAAIAU4AgQgASAGOAIEIAIqAgQhBEECIQcMAQsCfyAEIAVdBEAgACgCACEHIAAgAigCADYCACACIAc2AgAgACAFOAIEIAIgBjgCBEEBDAELIAAoAgAhCCAAIAEoAgA2AgAgASAINgIAIAAgBDgCBCABIAY4AgRBASEHIAIqAgQiBCAGXkUNASABIAIoAgA2AgAgAiAINgIAIAEgBDgCBCACIAY4AgRBAgshByAGIQQLIAQgAyoCBCIFXQR/IAIoAgAhCCACIAMoAgA2AgAgAyAINgIAIAIgBTgCBCADIAQ4AgQgAioCBCIEIAEqAgQiBV5FBEAgB0EBag8LIAEoAgAhAyABIAIoAgA2AgAgAiADNgIAIAEgBDgCBCACIAU4AgQgASoCBCIEIAAqAgQiBV5FBEAgB0ECag8LIAAoAgAhAiAAIAEoAgA2AgAgASACNgIAIAAgBDgCBCABIAU4AgQgB0EDagUgBwsLggEBAn8jAEEQayIDJAAgA0EIaiIEIAEoAhwiATYCACABIAEoAgRBAWo2AgQgAiAEEHoiASICIAIoAgAoAhARAAA2AgAgACABIAEoAgAoAhQRAwAgBCgCACIAIAAoAgRBAWsiATYCBCABQX9GBEAgACAAKAIAKAIIEQEACyADQRBqJAALeQECfyMAQRBrIgMkACADQQhqIgIgACgCHCIANgIAIAAgACgCBEEBajYCBCACEEAiAEHg0wFB+tMBIAEgACgCACgCMBEHABogAigCACIAIAAoAgRBAWsiAjYCBCACQX9GBEAgACAAKAIAKAIIEQEACyADQRBqJAAgAQuCAQECfyMAQRBrIgMkACADQQhqIgQgASgCHCIBNgIAIAEgASgCBEEBajYCBCACIAQQfCIBIgIgAigCACgCEBEAADoAACAAIAEgASgCACgCFBEDACAEKAIAIgAgACgCBEEBayIBNgIEIAFBf0YEQCAAIAAoAgAoAggRAQALIANBEGokAAtNAQJ/IAEtAAAhAgJAIAAtAAAiA0UNACACIANHDQADQCABLQABIQIgAC0AASIDRQ0BIAFBAWohASAAQQFqIQAgAiADRg0ACwsgAyACawuZAQEDfCAAIACiIgMgAyADoqIgA0R81c9aOtnlPaJE65wriublWr6goiADIANEff6xV+Mdxz6iRNVhwRmgASq/oKJEpvgQERERgT+goCEFIAMgAKIhBCACRQRAIAQgAyAFokRJVVVVVVXFv6CiIACgDwsgACADIAFEAAAAAAAA4D+iIAQgBaKhoiABoSAERElVVVVVVcU/oqChC5IBAQN8RAAAAAAAAPA/IAAgAKIiAkQAAAAAAADgP6IiA6EiBEQAAAAAAADwPyAEoSADoSACIAIgAiACRJAVyxmgAfo+okR3UcEWbMFWv6CiRExVVVVVVaU/oKIgAiACoiIDIAOiIAIgAkTUOIi+6fqovaJExLG0vZ7uIT6gokStUpyAT36SvqCioKIgACABoqGgoAu8AwECfwJAAn8gACgCvC0iBEEOTgRAIAAgAC8BuC0gAyAEdHIiBDsBuC0gACAAKAIUIgVBAWo2AhQgBSAAKAIIaiAEOgAAIAAgACgCFCIEQQFqNgIUIAQgACgCCGogAEG5LWotAAA6AAAgACADQf//A3FBECAAKAK8LSIDa3YiBTsBuC0gA0ENawwBCyAAIAAvAbgtIAMgBHRyIgU7AbgtIARBA2oLIgNBCU4EQCAAIAAoAhQiA0EBajYCFCADIAAoAghqIAU6AAAgACAAKAIUIgNBAWo2AhQgAyAAKAIIaiAAQbktai0AADoAAAwBCyADQQBMDQAgACAAKAIUIgNBAWo2AhQgAyAAKAIIaiAFOgAACyAAQQA2ArwtIABBADsBuC0gACAAKAIUIgNBAWo2AhQgAyAAKAIIaiACOgAAIAAgACgCFCIDQQFqNgIUIAMgACgCCGogAkEIdjoAACAAIAAoAhQiA0EBajYCFCADIAAoAghqIAJBf3MiAzoAACAAIAAoAhQiBEEBajYCFCAEIAAoAghqIANBCHY6AAAgACgCCCAAKAIUaiABIAIQHhogACAAKAIUIAJqNgIUC9sIAQt/IAAoAiwiBkGGAmshCiAAKAJ0IQIgBiEDA0AgACgCPCACIAAoAmwiCGprIQcgAyAKaiAITQRAIAAoAjgiASABIAZqIAYgB2sQHhogACAAKAJwIAZrNgJwIAAgACgCbCAGayIINgJsIAAgACgCXCAGazYCXCAAKAJMIgFBAWshBSAAKAJEIAFBAXRqIQQgACgCLCEDIAFBA3EiAgRAA0AgBEECayIEQQAgBC8BACIJIANrIgsgCSALSRs7AQAgAUEBayEBIAJBAWsiAg0ACwsgBUEDTwRAA0AgBEECayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEEayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEGayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEIayIEQQAgBC8BACICIANrIgUgAiAFSRs7AQAgAUEEayIBDQALCyAAKAJAIANBAXRqIQQgAyEBIANBA3EiAgRAA0AgBEECayIEQQAgBC8BACIFIANrIgkgBSAJSRs7AQAgAUEBayEBIAJBAWsiAg0ACwsgA0EBa0EDTwRAA0AgBEECayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEEayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEGayICQQAgAi8BACICIANrIgUgAiAFSRs7AQAgBEEIayIEQQAgBC8BACICIANrIgUgAiAFSRs7AQAgAUEEayIBDQALCyAGIAdqIQcLAkAgACgCACIBKAIEIgRFDQAgACgCdCECIAAgByAEIAQgB0sbIgMEfyAAKAI4IQcgASAEIANrNgIEIAcgCGogAmogASgCACADEB4hBAJAAkACQCABKAIcKAIYQQFrDgIAAQILIAEgASgCMCAEIAMQfzYCMAwBCyABIAEoAjAgBCADEEo2AjALIAEgASgCACADajYCACABIAEoAgggA2o2AgggACgCdAUgAgsgA2oiAjYCdAJAIAAoArQtIgQgAmpBA0kNACAAIAAoAjgiByAAKAJsIARrIgNqIgEtAAAiCDYCSCAAIAAoAlQiBSABLQABIAggACgCWCIIdHNxIgE2AkgDQCAERQ0BIAAgAyAHai0AAiABIAh0cyAFcSIBNgJIIAAoAkAgACgCNCADcUEBdGogACgCRCABQQF0aiIJLwEAOwEAIAkgAzsBACAAIARBAWsiBDYCtC0gA0EBaiEDIAIgBGpBAksNAAsLIAJBhQJLDQAgACgCACgCBEUNACAAKAIsIQMMAQsLAkAgACgCPCIGIAAoAsAtIgFNDQAgAAJ/IAAoAnQgACgCbGoiAyABSwRAIAAoAjggA2pBACAGIANrIgFBggIgAUGCAkkbIgEQIRogASADagwBCyADQYICaiIDIAFNDQEgACgCOCABakEAIAYgAWsiBiADIAFrIgEgASAGSxsiARAhGiAAKALALSABags2AsAtCwucCAELfyAARQRAIAEQKA8LIAFBQE8EQEGomwJBMDYCAEEADwsCf0EQIAFBC2pBeHEgAUELSRshBiAAQQhrIgUoAgQiCUF4cSEEAkAgCUEDcUUEQEEAIAZBgAJJDQIaIAZBBGogBE0EQCAFIQIgBCAGa0HwsAIoAgBBAXRNDQILQQAMAgsgBCAFaiEHAkAgBCAGTwRAIAQgBmsiA0EQSQ0BIAUgCUEBcSAGckECcjYCBCAFIAZqIgIgA0EDcjYCBCAHIAcoAgRBAXI2AgQgAiADEOABDAELIAdBqK0CKAIARgRAQZytAigCACAEaiIEIAZNDQIgBSAJQQFxIAZyQQJyNgIEIAUgBmoiAyAEIAZrIgJBAXI2AgRBnK0CIAI2AgBBqK0CIAM2AgAMAQsgB0GkrQIoAgBGBEBBmK0CKAIAIARqIgMgBkkNAgJAIAMgBmsiAkEQTwRAIAUgCUEBcSAGckECcjYCBCAFIAZqIgQgAkEBcjYCBCADIAVqIgMgAjYCACADIAMoAgRBfnE2AgQMAQsgBSAJQQFxIANyQQJyNgIEIAMgBWoiAiACKAIEQQFyNgIEQQAhAkEAIQQLQaStAiAENgIAQZitAiACNgIADAELIAcoAgQiA0ECcQ0BIANBeHEgBGoiCiAGSQ0BIAogBmshDAJAIANB/wFNBEAgBygCCCIEIANBA3YiAkEDdEG4rQJqRhogBCAHKAIMIgNGBEBBkK0CQZCtAigCAEF+IAJ3cTYCAAwCCyAEIAM2AgwgAyAENgIIDAELIAcoAhghCwJAIAcgBygCDCIIRwRAIAcoAggiAkGgrQIoAgBJGiACIAg2AgwgCCACNgIIDAELAkAgB0EUaiIEKAIAIgINACAHQRBqIgQoAgAiAg0AQQAhCAwBCwNAIAQhAyACIghBFGoiBCgCACICDQAgCEEQaiEEIAgoAhAiAg0ACyADQQA2AgALIAtFDQACQCAHIAcoAhwiA0ECdEHArwJqIgIoAgBGBEAgAiAINgIAIAgNAUGUrQJBlK0CKAIAQX4gA3dxNgIADAILIAtBEEEUIAsoAhAgB0YbaiAINgIAIAhFDQELIAggCzYCGCAHKAIQIgIEQCAIIAI2AhAgAiAINgIYCyAHKAIUIgJFDQAgCCACNgIUIAIgCDYCGAsgDEEPTQRAIAUgCUEBcSAKckECcjYCBCAFIApqIgIgAigCBEEBcjYCBAwBCyAFIAlBAXEgBnJBAnI2AgQgBSAGaiIDIAxBA3I2AgQgBSAKaiICIAIoAgRBAXI2AgQgAyAMEOABCyAFIQILIAILIgIEQCACQQhqDwsgARAoIgVFBEBBAA8LIAUgAEF8QXggAEEEaygCACICQQNxGyACQXhxaiICIAEgASACSxsQHhogABAbIAULSQECfyAAKAIEIgVBCHUhBiAAKAIAIgAgASAFQQFxBH8gBiACKAIAaigCAAUgBgsgAmogA0ECIAVBAnEbIAQgACgCACgCGBELAAvrAQIEfwF8IwBBEGsiAiQAIAIQICIDIAMtAAtBB3YEfyADKAIIQf////8HcUEBawVBCgsQHyMAQRBrIgUkACABuyEGAn8gAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwshAwNAAkACfyACLQALQQd2BEAgAigCAAwBCyACCyEEIAUgBjkDACACAn8gBCADQQFqQawRIAUQxQEiBEEATgRAIAMgBE8NAiAEDAELIANBAXRBAXILIgMQHwwBCwsgAiAEEB8gACACKQIANwIAIAAgAigCCDYCCCACEMQBIAVBEGokACACEBwaIAJBEGokAAvBAQEDfyMAQRBrIgMkACADIAE6AA8CQAJAAkACQCAALQALQQd2BEAgACgCBCIEIAAoAghB/////wdxQQFrIgJGDQEMAwtBCiEEQQohAiAALQALIgFBCkcNAQsgACACQQEgAiACEKwBIAQhASAALQALQQd2DQELIAAiAiABQQFqOgALDAELIAAoAgAhAiAAIARBAWo2AgQgBCEBCyABIAJqIgAgAy0ADzoAACADQQA6AA4gACADLQAOOgABIANBEGokAAvEAgEFfyMAQRBrIggkACACIAFBf3NBEWtNBEACfyAALQALQQd2BEAgACgCAAwBCyAACyEJAn8gAUHn////B0kEQCAIIAFBAXQ2AgggCCABIAJqNgIMIwBBEGsiAiQAIAhBDGoiCigCACAIQQhqIgsoAgBJIQwgAkEQaiQAIAsgCiAMGygCACICQQtPBH8gAkEQakFwcSICIAJBAWsiAiACQQtGGwVBCgsMAQtBbgtBAWoiChAdIQIgBARAIAIgCSAEEE4LIAYEQCACIARqIAcgBhBOCyADIAQgBWprIgMEQCACIARqIAZqIAQgCWogBWogAxBOCyABQQpHBEAgCRAbCyAAIAI2AgAgACAKQYCAgIB4cjYCCCAAIAQgBmogA2oiADYCBCAIQQA6AAcgACACaiAILQAHOgAAIAhBEGokAA8LEEUACz8BAX8gACABQeQAbiICQQF0QfCGAmovAQA7AAAgAEECaiIAIAEgAkHkAGxrQQF0QfCGAmovAQA7AAAgAEECagsDAAELGgAgAEH4gAI2AgAgAEEgahAcGiAAEHUaIAAL8hcBB38jAEEQayIDJAADQCABQQxrIQcDQAJAAkACQAJAAkACQCABIABrIgVBDG0OBgUFAAECAwQLIAFBDGsiASAAIAIoAgARAgBFDQQgAyAAKAIINgIIIAMgACkCADcDACAAIAEoAgg2AgggACABKQIANwIAIAEgAygCCDYCCCABIAMpAwA3AgAMBAsgAEEMaiIHIAAgAigCABECACEGIAFBDGsiBSAHIAIoAgARAgAhASAGRQRAIAFFDQQgAyAHKAIINgIIIAMgBykCADcDACAHIAUoAgg2AgggByAFKQIANwIAIAUgAygCCDYCCCAFIAMpAwA3AgAgByAAIAIoAgARAgBFDQQgAyAAKAIINgIIIAMgACkCADcDACAAIAcoAgg2AgggACAHKQIANwIAIAcgAygCCDYCCCAHIAMpAwA3AgAMBAsgAQRAIAMgACgCCDYCCCADIAApAgA3AwAgACAFKAIINgIIIAAgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIADAQLIAMgACgCCDYCCCADIAApAgA3AwAgACAHKAIINgIIIAAgBykCADcCACAHIAMoAgg2AgggByADKQMANwIAIAUgByACKAIAEQIARQ0DIAMgBygCCDYCCCADIAcpAgA3AwAgByAFKAIINgIIIAcgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIADAMLIAAgAEEMaiAAQRhqIAFBDGsgAhCCARoMAgsgACAAQQxqIgcgAEEYaiIFIABBJGoiBiACEIIBGiABQQxrIgEgBiACKAIAEQIARQ0BIAMgBigCCDYCCCADIAYpAgA3AwAgBiABKAIINgIIIAYgASkCADcCACABIAMoAgg2AgggASADKQMANwIAIAYgBSACKAIAEQIARQ0BIAMgBSgCCDYCCCADIAUpAgA3AwAgBSAGKAIINgIIIAUgBikCADcCACAGIAMoAgg2AgggBiADKQMANwIAIAUgByACKAIAEQIARQ0BIAMgBygCCDYCCCADIAcpAgA3AwAgByAFKAIINgIIIAcgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIAIAcgACACKAIAEQIARQ0BIAMgACgCCDYCCCADIAApAgA3AwAgACAHKAIINgIIIAAgBykCADcCACAHIAMoAgg2AgggByADKQMANwIADAELIAVB8wJMBEAgASEHIwBBEGsiCCQAIAAiBkEMaiIEIAAgAiIJKAIAEQIAIQAgBkEYaiIFIAQgAigCABECACEBAkAgAEUEQCABRQ0BIAggBCgCCDYCCCAIIAQpAgA3AwAgBCAFKAIINgIIIAQgBSkCADcCACAFIAgoAgg2AgggBSAIKQMANwIAIAQgBiAJKAIAEQIARQ0BIAggBigCCDYCCCAIIAYpAgA3AwAgBiAEKAIINgIIIAYgBCkCADcCACAEIAgoAgg2AgggBCAIKQMANwIADAELIAEEQCAIIAYoAgg2AgggCCAGKQIANwMAIAYgBSgCCDYCCCAGIAUpAgA3AgAgBSAIKAIINgIIIAUgCCkDADcCAAwBCyAIIAYoAgg2AgggCCAGKQIANwMAIAYgBCgCCDYCCCAGIAQpAgA3AgAgBCAIKAIINgIIIAQgCCkDADcCACAFIAQgCSgCABECAEUNACAIIAQoAgg2AgggCCAEKQIANwMAIAQgBSgCCDYCCCAEIAUpAgA3AgAgBSAIKAIINgIIIAUgCCkDADcCAAsgByAGQSRqIgBHBEADQCAAIgEgBSAJKAIAEQIABEAgCCABKAIINgIIIAggASkCADcDACABIQIDQAJAIAIgBSIAKQIANwIAIAIgACgCCDYCCCAAIAZGBEAgBiEADAELIAAhAiAIIABBDGsiBSAJKAIAEQIADQELCyAAIAgpAwA3AgAgACAIKAIINgIICyABIgVBDGoiACAHRw0ACwsgCEEQaiQADAELAkAgBUHV3QBPBEAgACAAIAVBMG5BDGwiBmoiCSAAIAVBGG5BDGxqIgQgBCAGaiIGIAIQggEhCCAHIAYgAigCABECAEUNASADIAYoAgg2AgggAyAGKQIANwMAIAYgBygCCDYCCCAGIAcpAgA3AgAgByADKAIINgIIIAcgAykDADcCACAGIAQgAigCABECAEUEQCAIQQFqIQgMAgsgAyAEKAIINgIIIAMgBCkCADcDACAEIAYoAgg2AgggBCAGKQIANwIAIAYgAygCCDYCCCAGIAMpAwA3AgAgBCAJIAIoAgARAgBFBEAgCEECaiEIDAILIAMgCSgCCDYCCCADIAkpAgA3AwAgCSAEKAIINgIIIAkgBCkCADcCACAEIAMoAgg2AgggBCADKQMANwIAIAkgACACKAIAEQIARQRAIAhBA2ohCAwCCyADIAAoAgg2AgggAyAAKQIANwMAIAAgCSgCCDYCCCAAIAkpAgA3AgAgCSADKAIINgIIIAkgAykDADcCACAIQQRqIQgMAQsgACAFQf//A3FBGG5BDGxqIgQgACACKAIAEQIAIQYgByAEIAIoAgARAgAhBQJAIAZFBEBBACEIIAVFDQIgAyAEKAIINgIIIAMgBCkCADcDACAEIAcoAgg2AgggBCAHKQIANwIAIAcgAygCCDYCCCAHIAMpAwA3AgBBASEIIAQgACACKAIAEQIARQ0CIAMgACgCCDYCCCADIAApAgA3AwAgACAEKAIINgIIIAAgBCkCADcCACAEIAMoAgg2AgggBCADKQMANwIADAELIAUEQCADIAAoAgg2AgggAyAAKQIANwMAIAAgBygCCDYCCCAAIAcpAgA3AgAgByADKAIINgIIIAcgAykDADcCAEEBIQgMAgsgAyAAKAIINgIIIAMgACkCADcDACAAIAQoAgg2AgggACAEKQIANwIAIAQgAygCCDYCCCAEIAMpAwA3AgBBASEIIAcgBCACKAIAEQIARQ0BIAMgBCgCCDYCCCADIAQpAgA3AwAgBCAHKAIINgIIIAQgBykCADcCACAHIAMoAgg2AgggByADKQMANwIAC0ECIQgLIAchBQJ/AkAgACAEIAIoAgARAgBFBEADQCAFQQxrIgUgAEYEQCAAQQxqIQQgACAHIAIoAgARAgANAyAEIAdGDQUDQCAAIAQgAigCABECAARAIAMgBCgCCDYCCCADIAQpAgA3AwAgBCAHKAIINgIIIAQgBykCADcCACAHIAMoAgg2AgggByADKQMANwIAIARBDGohBAwFCyAHIARBDGoiBEcNAAsMBQsgBSAEIAIoAgARAgBFDQALIAMgACgCCDYCCCADIAApAgA3AwAgACAFKAIINgIIIAAgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIAIAhBAWohCAsgBSAAQQxqIgZLBEADfyAGIglBDGohBiAJIAQgAigCABECAA0AA0AgBUEMayIFIAQgAigCABECAEUNAAsgBSAJSQR/IAkFIAMgCSgCCDYCCCADIAkpAgA3AwAgCSAFKAIINgIIIAkgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIAIAUgBCAEIAlGGyEEIAhBAWohCAwBCwshBgsCQCAEIAZGDQAgBCAGIAIoAgARAgBFDQAgAyAGKAIINgIIIAMgBikCADcDACAGIAQoAgg2AgggBiAEKQIANwIAIAQgAygCCDYCCCAEIAMpAwA3AgAgCEEBaiEICyAIRQRAIAAgBiACEPUBIQkgBkEMaiIFIAEgAhD1AQRAIAYhASAJRQ0GDAQLQQIgCQ0CGgsgBiAAa0EMbSABIAZrQQxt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B0ECdGooAgAiBEECdGovAQAiECAIIAIgA0ECdGooAgAiEUECdGovAQAiAk8EQCACIBBHBEAgAyECDAILIAMhAiAAQdgoaiIDIARqLQAAIAMgEWotAABLDQELIAchAgsgCi8BACIHIAggACACQQJ0akHcFmooAgAiA0ECdGovAQAiBEkEQCAFIQIMAgsCQCAEIAdHDQAgDS0AACAAIANqQdgoai0AAEsNACAFIQIMAgsgACAFQQJ0akHcFmogAzYCACACIQUgAkEBdCIDIAAoAtAoIgRMDQALC0ECIQMgAEHcFmoiCiACQQJ0aiALNgIAIAAgACgC1ChBAWsiBTYC1CggACgC4BYhAiAKIAVBAnRqIAw2AgAgACAAKALUKEEBayIFNgLUKCAKIAVBAnRqIAI2AgAgCCAGQQJ0aiINIAggAkECdGoiBS8BACAIIAxBAnRqIgcvAQBqOwEAIABB2ChqIgsgBmoiECACIAtqLQAAIgIgCyAMai0AACIEIAIgBEsbQQFqOgAAIAUgBjsBAiAHIAY7AQIgACAGNgLgFkEBIQVBASECAkAgACgC0CgiBEECSA0AA0ACfyADIAMgBE4NABogCCAKIANBAXIiB0ECdGooAgAiBEECdGovAQAiAiAIIAogA0ECdGooAgAiDEECdGovAQAiEU8EQCADIAIgEUcNARogAyAEIAtqLQAAIAsgDGotAABLDQEaCyAHCyECIA0vAQAiByAIIAAgAkECdGpB3BZqKAIAIgNBAnRqLwEAIgRJBEAgBSECDAILAkAgBCAHRw0AIBAtAAAgACADakHYKGotAABLDQAgBSECDAILIAAgBUECdGpB3BZqIAM2AgAgAiEFIAJBAXQiAyAAKALQKCIETA0ACwsgBkEBaiEHIAAgAkECdGpB3BZqIAY2AgAgACgC0CgiA0EBSg0ACyAAIAAoAtQoQQFrIgI2AtQoIABB3BZqIgUgAkECdGogACgC4BY2AgAgASgCBCEEIAEoAggiAigCECEGIAIoAgghCyACKAIEIREgAigCACEMIAEoAgAhByAAQdQWaiITQgA3AQAgAEHMFmoiFEIANwEAIABBxBZqIhVCADcBACAAQbwWaiIWQgA3AQBBACEKIAcgBSAAKALUKEECdGooAgBBAnRqQQA7AQICQCAAKALUKCIBQbsESg0AIAFBAWohAkEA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FCAAIAE2AhggAEEANgIMIABCgqCAgOAANwIEIAAgAUU2AhAgAEEgakEAQSgQIRogAEEcahCKAguMAQECfyAAQbCuATYCACAAKAIoIQEDQCABBEBBACAAIAFBAWsiAUECdCICIAAoAiRqKAIAIAAoAiAgAmooAgARBgAMAQsLIAAoAhwiASABKAIEQQFrIgI2AgQgAkF/RgRAIAEgASgCACgCCBEBAAsgACgCIBAbIAAoAiQQGyAAKAIwEBsgACgCPBAbIAALRAEBfyMAQRBrIgUkACAFIAEgAiADIARCgICAgICAgICAf4UQRCAFKQMAIQEgACAFKQMINwMIIAAgATcDACAFQRBqJAALxAECAX8CfkF/IQMCQCAAQgBSIAFC////////////AIMiBEKAgICAgIDA//8AViAEQoCAgICAgMD//wBRGw0AQQAgAkL///////////8AgyIFQoCAgICAgMD//wBWIAVCgICAgICAwP//AFEbDQAgACAEIAWEhFAEQEEADwsgASACg0IAWQRAQQAgASACUyABIAJRGw0BIAAgASAChYRCAFIPCyAAQgBSIAEgAlUgASACURsNACAAIAEgAoWEQgBSIQMLIAML1wMCAn4CfyMAQSBrIgQkAAJAIAFC////////////AIMiA0KAgICAgIDAgDx9IANCgICAgICAwP/DAH1UBEAgAUIEhiAAQjyIhCEDIABC//////////8PgyIAQoGAgICAgICACFoEQCADQoGAgICAgICAwAB8IQIMAgsgA0KAgICAgICAgEB9IQIgAEKAgICAgICAgAiFQgBSDQEgAiADQgGDfCECDAELIABQIANCgICAgICAwP//AFQgA0KAgICAgIDA//8AURtFBEAgAUIEhiAAQjyIhEL/////////A4NCgICAgICAgPz/AIQhAgwBC0KAgICAgICA+P8AIQIgA0L///////+//8MAVg0AQgAhAiADQjCIpyIFQZH3AEkNACAEQRBqIAAgAUL///////8/g0KAgICAgIDAAIQiAiAFQYH3AGsQPCAEIAAgAkGB+AAgBWsQbiAEKQMIQgSGIAQpAwAiAEI8iIQhAiAEKQMQIAQpAxiEQgBSrSAAQv//////////D4OEIgBCgYCAgICAgIAIWgRAIAJCAXwhAgwBCyAAQoCAgICAgICACIVCAFIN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QAJAAkACQAJAA0AgAyAHaiICLQABIAQtAANHDQYgAi0AAiAELQAERw0FIAItAAMgBC0ABUcNBCACLQAEIAQtAAZHDQMgAi0ABSAELQAHRw0CIAItAAYgBC0ACEcNASACLQAHIAQtAAlGBEAgByADQQhqIgJqIgYtAAAgBC0ACkcNCCAEQQhqIQQgA0H6AUkhEiACIQMgEg0BDAgLCyACQQdqIQYMBgsgAkEGaiEGDAULIAJBBWohBgwECyACQQRqIQYMAwsgAkEDaiEGDAILIAJBAmohBgwBCyACQQFqIQYLIAYgD2siAkGCAmoiAyAFTA0AIAAgATYCcCADIA1OBEAgAyEFDAILIAMgB2otAAAhCiACIAdqLQCBAiELIAMhBQsgDCARIAEgEHFBAXRqLwEAIgFPDQAgCUEBayIJDQELCyAIIAUgBSAISxsLnw0BCn8gACgCLCICIAAoAgxBBWsiAyACIANJGyEIIAAoAgAiAygCBCEJIAFBBEYhBwJAA0AgAygCECICIAAoArwtQSpqQQN1IgRJBEBBASEFDAILIAggAiAEayIEIAAoAmwgACgCXGsiBiADKAIEaiICQf//AyACQf//A0kbIgUgBCAFSRsiBEsEQEEBIQUgBEEARyAHckUNAiABRQ0CIAIgBEcNAgsgAEEAQQAgByACIARGcSIKEIoBIAAoAhQgACgCCGpBBGsgBDoAACAAKAIUIAAoAghqQQNrIARBCHY6AAAgACgCFCAAKAIIakECayAEQX9zIgI6AAAgACgCFCAAKAIIakEBayACQQh2OgAAIAAoAgAiAigCHCIDEDUCQCACKAIQIgUgAygCFCILIAUgC0kbIgVFDQAgAigCDCADKAIQIAUQHhogAiACKAIMIAVqNgIMIAMgAygCECAFajYCECACIAIoAhQgBWo2AhQgAiACKAIQIAVrNgIQIAMgAygCFCAFayICNgIUIAINACADIAMoAgg2AhALIAYEQCAAKAIAKAIMIAAoAjggACgCXGogBCAGIAQgBkkbIgIQHhogACgCACIDIAMoAgwgAmo2AgwgAyADKAIQIAJrNgIQIAMgAygCFCACajYCFCAAIAAoAlwgAmo2AlwgBCACayEECyAEBEAgACgCACICKAIMIQUgBCACKAIEIgYgBCAGSRsiAwRAIAIgBiADazYCBCAFIAIoAgAgAxAeIQUCQAJAAkAgAigCHCgCGEEBaw4CAAECCyACIAIoAjAgBSADEH82AjAMAQsgAiACKAIwIAUgAxBKNgIwCyACIAIoAgAgA2o2AgAgAiACKAIIIANqNgIIIAAoAgAiAigCDCEFCyACIAQgBWo2AgwgAiACKAIQIARrNgIQIAIgAigCFCAEajYCFAsgACgCACEDIApFDQALQQAhBQsCQCAJIAMoAgRrIgRFBEAgACgCbCECDAELAkAgACgCLCICIARNBEAgAEECNgKwLSAAKAI4IAMoAgAgAmsgAhAeGiAAIAAoAiwiAzYCbCADIQIMAQsCQCAAKAI8IAAoAmwiA2sgBEsNACAAIAMgAmsiAzYCbCAAKAI4IgYgAiAGaiADEB4aIAAoArAtIgJBAUsNACAAIAJBAWo2ArAtCyAAKAI4IAAoAmxqIAAoAgAoAgAgBGsgBBAeGiAAIAAoAmwgBGoiAjYCbCAAKAIsIQMLIAAgAjYCXCAAIAMgACgCtC0iA2siBiAEIAQgBksbIANqNgK0LQsgAiAAKALALUsEQCAAIAI2AsAtC0EDIQQCQCAFRQ0AIAAoAgAiAygCBCEEAkACQCABQXtxRQ0AIAQNAEEBIQQgAiAAKAJcRg0CIAAoAjwgAkF/c2ohBUEAIQQMAQsgBCAAKAI8IAJBf3NqIgVNDQAgACgCXCIHIAAoAiwiBkgNACAAIAIgBmsiAjYCbCAAIAcgBms2AlwgACgCOCIDIAMgBmogAhAeGiAAKAKwLSICQQFNBEAgACACQQFqNgKwLQsgACgCLCAFaiEFIAAoAgAiAygCBCEECwJAIAQgBSAEIAVJGyICRQRAIAAoAmwhBAwBCyAAKAJsIQUgACgCOCEGIAMgBCACazYCBCAFIAZqIAMoAgAgAhAeIQQCQAJAAkAgAygCHCgCGEEBaw4CAAECCyADIAMoAjAgBCACEH82AjAMAQsgAyADKAIwIAQgAhBKNgIwCyADIAMoAgAgAmo2AgAgAyADKAIIIAJqNgIIIAAgACgCbCACaiIENgJsCyAEIAAoAsAtSwRAIAAgBDYCwC0LIAQgACgCXCIGayICIAAoAiwiBCAAKAIMIAAoArwtQSpqQQN1ayIDQf//AyADQf//A0kbIgMgAyAESxtJBEBBACEEIAFBBEYgAkEAR3JFDQEgAUUNASAAKAIAKAIEDQEgAiADSw0BC0EAIQUgAUEERgRAIAAoAgAoAgRFIAIgA01xIQULIAAgACgCOCAGaiADIAIgAiADSxsiASAFEIoBIAAgACgCXCABajYCXCAAKAIAIgAoAhwiARA1AkAgACgCECICIAEoAhQiAyACIANJGyICRQ0AIAAoAgwgASgCECACEB4aIAAgACgCDCACajYCDCABIAEoAhAgAmo2AhAgACAAKAIUIAJqNgIUIAAgACgCECACazYCECABIAEoAhQgAmsiADYCFCAADQAgASABKAIINgIQC0ECQQAgBRshBAsgBAugAgEDfwJAIABFDQAgACgCIEUNACAAKAIkIgJFDQAgACgCHCIBRQ0AIAEoAgAgAEcNAAJAAkAgASgCBCIDQTlrDjkBAgICAgICAgICAgIBAgICAQICAgICAgICAgICAgICAgICAQICAgICAgICAgICAQICAgICAgICAgEACyADQZoFRg0AIANBKkcNAQsgASgCCCIDBEAgACgCKCADIAIRAwAgACgCHCEBCyABKAJEIgIEQCAAKAIoIAIgACgCJBEDACAAKAIcIQELIAEoAkAiAgRAIAAoAiggAiAAKAIkEQMAIAAoAhwhAQsgASgCOCICBEAgACgCKCACIAAoAiQRAwAgACgCHCEBCyAAKAIoIAEgACgCJBEDACAAQQA2AhwLCxwAIAAgAUEIIAKnIAJCIIinIAOnIANCIIinEA8LygYCBH8DfiMAQYABayIFJAACQAJAAkAgAyAEQgBCABBtRQ0AAn8gBEL///////8/gyEJAn8gBEIwiKdB//8BcSIGQf//AUcEQEEEIAYNARpBAkEDIAMgCYRQGwwCCyADIAmEUAsLRQ0AIAJCMIinIghB//8BcSIGQf//AUcNAQsgBUEQaiABIAIgAyAEECcgBSAFKQMQIgEgBSkDGCICIAEgAhDUAiAFKQMIIQIgBSkDACEEDAELIAEgAkL///////8/gyAGrUIwhoQiCiADIARC////////P4MgBEIwiKdB//8BcSIHrUIwhoQiCRBtQQBMBEAgASAKIAMgCRBtBEAgASEEDAILIAVB8ABqIAEgAkIAQgAQJyAFKQN4IQIgBSkDcCEEDAELIAYEfiABBSAFQeAAaiABIApCAEKAgICAgIDAu8AAECcgBSkDaCIKQjCIp0H4AGshBiAFKQNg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Bn8jAEEQayIDJABBASEHAkACQAJAAkACQAJAIAEgAGtBDG0OBgUFAAECAwQLIAFBDGsiASAAIAIoAgARAgBFDQQgAyAAKAIINgIIIAMgACkCADcDACAAIAEoAgg2AgggACABKQIANwIAIAEgAygCCDYCCCABIAMpAwA3AgAMBAsgAEEMaiIEIAAgAigCABECACEFIAFBDGsiASAEIAIoAgARAgAhBiAFRQRAIAZFDQQgAyAEKAIINgIIIAMgBCkCADcDACAEIAEoAgg2AgggBCABKQIANwIAIAEgAygCCDYCCCABIAMpAwA3AgAgBCAAIAIoAgARAgBFDQQgAyAAKAIINgIIIAMgACkCADcDACAAIAQoAgg2AgggACAEKQIANwIAIAQgAygCCDYCCCAEIAMpAwA3AgAMBAsgBgRAIAMgACgCCDYCCCADIAApAgA3AwAgACABKAIINgIIIAAgASkCADcCACABIAMoAgg2AgggASADKQMANwIADAQLIAMgACgCCDYCCCADIAApAgA3AwAgACAEKAIINgIIIAAgBCkCADcCACAEIAMoAgg2AgggBCADKQMANwIAIAEgBCACKAIAEQIARQ0DIAMgBCgCCDYCCCADIAQpAgA3AwAgBCABKAIINgIIIAQgASkCADcCACABIAMoAgg2AgggASADKQMANwIADAMLIAAgAEEMaiAAQRhqIAFBDGsgAhCCARoMAgsgACAAQQxqIgQgAEEYaiIGIABBJGoiBSACEIIBGiABQQxrIgEgBSACKAIAEQIARQ0BIAMgBSgCCDYCCCADIAUpAgA3AwAgBSABKAIINgIIIAUgASkCADcCACABIAMoAgg2AgggASADKQMANwIAIAUgBiACKAIAEQIARQ0BIAMgBigCCDYCCCADIAYpAgA3AwAgBiAFKAIINgIIIAYgBSkCADcCACAFIAMoAgg2AgggBSADKQMANwIAIAYgBCACKAIAEQIARQ0BIAMgBCgCCDYCCCADIAQpAgA3AwAgBCAGKAIINgIIIAQgBikCADcCACAGIAMoAgg2AgggBiADKQMANwIAIAQgACACKAIAEQIARQ0BIAMgACgCCDYCCCADIAApAgA3AwAgACAEKAIINgIIIAAgBCkCADcCACAEIAMoAgg2AgggBCADKQMANwIADAELIABBDGoiBCAAIAIoAgARAgAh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IAsgATYCqAQgC0E4NgJgIAsgC0GIAWogC0GQAWogC0HgAGoiARAsIg8oAgAiCjYChAEgCyAKQZADajYCgAEgARAgIREgC0HQAGoQICEOIAtBQGsQICEMIAtBMGoQICENIAtBIGoQICEQIwBBEGsiASQAIAsCfyACBEAgASADEJcCIgIiAyADKAIAKAIsEQMAIAsgASgCADYAeCABIAIgAigCACgCIBEDACANIAEQUyABEBwaIAEgAiACKAIAKAIcEQMAIAwgARBTIAEQHBogCyACIAIoAgAoAgwRAAA2AnQgCyACIAIoAgAoAhARAAA2AnAgASACIAIoAgAoAhQRAwAgESABEDkgARAcGiABIAIgAigCACgCGBEDACAOIAEQUyABEBwaIAIgAigCACgCJBEAAAwBCyABIAMQlgIiAiIDIAMoAgAoAiwRAwAgCyABKAIANgB4IAEgAiACKAIAKAIgEQMAIA0gARBTIAEQHBogASACIAIoAgAoAhwRAwAgDCABEFMgARAcGiALIAIgAigCACgCDBEAADYCdCALIAIgAigCACgCEBEAADYCcCABIAIgAigCACgCFBEDACARIAEQOSABEBwaIAEgAiACKAIAKAIYEQMAIA4gARBTIAEQHBogAiACKAIAKAIkEQAACzYCHCABQRBqJAAgCSAIKAIANgIAIARBgARxIhJBCXYhE0EAIQFBACECA0AgAiEKAkACQAJAAkAgAUEERg0AIAAgC0GoBGoQPUUNAEEAIQQCQAJAAkACQAJAAkAgC0H4AGogAWosAAAOBQEABAMFCQsgAUEDRg0HIAdBgMAAAn8gACgCACICKAIMIgMgAigCEEYEQCACIAIoAgAoAiQRAAAMAQsgAygCAAsgBygCACgCDBEEAARAIAtBEGogABCYAiAQIAsoAhAQqgEMAgsgBSAFKAIAQQRyNgIAQQAhAAwGCyABQQNGDQYLA0AgACALQagEahA9RQ0GIAdBgMAAAn8gACgCACICKAIMIgMgAigCEEYEQCACIAIoAgAoAiQRAAAMAQsgAygCAAsgBygCACgCDBEEAEUNBiALQRBqIAAQmAIgECALKAIQEKoBDAALAAsCfyAMLQALQQd2BEAgDCgCBAwBCyAMLQALC0EAAn8gDS0AC0EHdgRAIA0oAgQMAQsgDS0ACwtrRg0EAkACfyAMLQAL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AA8gBiAFOgAOIAYgBDoADSAGQSU6AAwgBQRAIAZBDWogBkEOahCjAgsgAiABIAIoAgAgAWsgBkEMaiADIAAoAgAQEyABajYCACAGQRBqJAALQQAgASACIAMgBEEEEFQhASADLQAAQQRxRQRAIAAgAUHQD2ogAUHsDmogASABQeQASBsgAUHFAEgbQewOazYCAAsLQAAgAiADIABBCGogACgCCCgCBBEAACIAIABBoAJqIAUgBEEAEJwBIABrIgBBnwJMBEAgASAAQQxtQQxvNgIACwtAACACIAMgAEEIaiAAKAIIKAIAEQAAIgAgAEGoAWogBSAEQQAQnAEgAGsiAEGnAUwEQCABIABBDG1BB282AgALC0EAIAEgAiADIARBBBBVIQEgAy0AAEEEcUUEQCAAIAFB0A9qIAFB7A5qIAEgAUHkAEgbIAFBxQBIG0HsDms2AgALC0AAIAIgAyAAQQhqIAAoAggoAgQRAAAiACAAQaACaiAFIARBABCeASAAayIAQZ8CTARAIAEgAEEMbUEMbzYCAAsLmwQBA38gASAAIAFGIgI6AAwCQCACDQADQCABKAIIIgItAAwNAQJAAn8gAiACKAIIIgMoAgAiBEYEQAJAIAMoAgQiBEUNACAELQAMDQAMAwsCQCABIAIoAgBGBEAgAiEBDAELIAIgAigCBCIBKAIAIgA2AgQgASAABH8gACACNgIIIAIoAggFIAMLNgIIIAIoAggiACAAKAIAIAJHQQJ0aiABNgIAIAEgAjYCACACIAE2AgggASgCCCEDCyABQQE6AAwgA0EAOgAMIAMgAygCACIAKAIEIgE2AgAgAQRAIAEgAzYCCAsgACADKAIINgIIIAMoAggiASABKAIAIANHQQJ0aiAANgIAIAAgAzYCBCADQQhqDAELAkAgBEUNACAELQAMDQAMAgsCQCABIAIoAgBHBEAgAiEBDAELIAIgASgCBCIANgIAIAEgAAR/IAAgAjYCCCACKAIIBSADCzYCCCACKAIIIgAgACgCACACR0ECdGogATYCACABIAI2AgQgAiABNgIIIAEoAgghAwsgAUEBOgAMIANBADoADCADIAMoAgQiACgCACIBNgIEIAEEQCABIAM2AggLIAAgAygCCDYCCCADKAIIIgEgASgCACADR0ECdGogADYCACAAIAM2AgAgA0EIagsgADYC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KAIcIgJFDQAgAigCACAIRw0AAkACQCACKAIEIg5BOWsOOQECAgICAgICAgICAgECAgIBAgICAgICAgICAgICAgICAgIBAgICAgICAgICAgIBAgICAgICAgICAQALIA5BmgVGDQAgDkEqRw0BCyARQQVLDQACQAJAIAgoAgxFDQAgCCgCBCIBBEAgCCgCAEUNAQsgDkGaBUcNASARQQRGDQELIAhBkI0BKAIANgIYDAELAkACQCAIKAIQRQ0AIAIoAighAyACIBE2AigCQCACKAIUBEAgAhA1AkAgCCgCECIOIAIoAhQiEiAOIBJJGyIBRQ0AIAgoAgwgAigCECABEB4aIAggCCgCDCABajYCDCACIAIoAhAgAWo2AhAgCCAIKAIUIAFqNgIUIAggCCgCECABayIONgIQIAIgAigCFCABayISNgIUIBINACACIAIoAgg2AhBBACESCyAOBEAgAigCBCEODAILDAMLIAENACARQQF0QXdBACARQQRLG2ogA0EBdEF3QQAgA0EEShtqSg0AIBFBBEYNAAwBCwJAAkACQAJAAkAgDkEqRwRAIA5BmgVHDQEgCCgCBEUNAgwGCyACKAIwQQx0QYDwAWshAUEAIQMCQCACKAKIAUEBSg0AIAIoAoQBIgRBAkgNAEHAACEDIARBBkkNAEGAAUHAASAEQQZGGyEDCyACIBJBAWo2AhQgAigCCCASaiABIANyIgFBIHIgASACKAJsGyIDQQh2OgAAIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EfcCADckEfczoAACACKAJsBEAgCCgCMCEDIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EYdjoAACACIAIoAhQiAUEBajYCFCABIAIoAghqIANBEHY6AAAgCCgCMCEDIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EIdjoAACACIAIoAhQiAUEBajYCFCABIAIoAghqIAM6AAALIAhBAEEAQQAQfzYCMCACQfEANgIEIAgQcyACKAIUDQYgAigCBCEOCwJAAkACQAJAAkACQCAOQTlGBH8gCEEAQQBBABBKNgIwIAIgAigCFCIBQQFqNgIUIAEgAigCCGpBHzoAACACIAIoAhQiAUEBajYCFCABIAIoAghqQYsBOgAAIAIgAigCFCIBQQFqNgIUIAEgAigCCGpBCDoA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ASACKAIIaiACQbktai0AADoAACACQQJBECACKAK8LSIBa3YiAzsBuC0gAUENawwBCyABQQNqCyIBNgK8LSACAn8gAUEKTgRAIAIgAigCFCIBQQFqNgIUIAEgAigCCGogAzoAACACIAIoAhQiAUEBajYCFCABIAIoAghqIAJBuS1qLQAAOgAAQQAhAyACQQA7AbgtIAIoArwtQQlrDAELIAFBB2oLIgE2ArwtAkAgAgJ/IAFBEEYEQCACIAIoAhQiAUEBajYCFCABIAIoAghqIAM6AAAgAiACKAIUIgFBAWo2AhQgASACKAIIaiACQbktai0AADoAACACQQA7AbgtQQAMAQsgAUEISA0BIAIgAigCFCIBQQFqNgIUIAEgAigCCGogAzoAACACIAJBuS1qLQAAOwG4LSACKAK8LUEIaws2ArwtCwwBCyACQQBBAEEAEIoBIBFBA0cNACACKAJEIgMgAigCTEEBdEECayIBakEAOwEAIANBACABECEaIAIoAnQNACACQQA2ArQtIAJBADYCXCACQQA2AmwLIAgQcyAIKAIQDQAMAwsgEUEERw0DIAIoAhgiAUEATA0DIAgoAjAhAwJAIAFBAkYEQCACIAIoAhQiAUEBajYCFCABIAIoAghqIAM6AAAgCCgCMCEDIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EIdjoAACAILwEyIQMgAiACKAIUIgFBAWo2AhQgASACKAIIaiADOgAAIAgtADMhAyACIAIoAhQiAUEBajYCFCABIAIoAghqIAM6AAAgCCgCCCEDIAIgAigCFCIBQQFqNgIUIAEgAigCCGogAzoAACAIKAIIIQMgAiACKAIUIgFBAWo2AhQgASACKAIIaiADQQh2OgAAIAgvAQohAyACIAIoAhQiAUEBajYCFCABIAIoAghqIAM6AAAgCC0ACyEDDAELIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EYdjoAACACIAIoAhQiAUEBajYCFCABIAIoAghqIANBEHY6AAAgCCgCMCEDIAIgAigCFCIBQQFqNgIUIAEgAigCCGogA0EIdjoAAAsgAiACKAIUIgFBAWo2AhQgASACKAIIaiADOgAAIAgQcyACKAIYIgFBAEoEQCACQQAgAWs2AhgLIAIoAhQaDAMLIAJBfzYCKAwCCyAIQZyNASgCADYCGAwBCyACQX82AigLIB0gE0GAgAEgEygCmIACaxBNIBMoApiAAkUNAAsgHkUNAAsgE0GIgAJqEN0BCyAcRSEDCyATQcCAAmokACADBEAgC0EIaiIBIB8Q7wEgFyALKAIIIAEgCy0AEyIEQRh0QRh1QQBIIgMbIgEgASALKAIMIAQgAxtqELoBIAssABNBAEgEQCALKAIIEBsLCyALQayEAigCACIBNgIYIAFBDGsoAgAgC0EYampBuIQCKAIANgIAIAtB+IACNgIcIAssAEdBAEgEQCALKAI8EBsLIBsQdRogC0HQAGoQaiALQeCFAigCACIBNgKgASABQQxrKAIAIAtBoAFqakHshQIoAgA2AgAgC0H4gAI2AqgBIAssANMBQQBIBEAgCygCyAEQGwsgGhB1GiALQdwBahBqCyALQbACaiQADAILEEUACyAHQThqIAQgBCAFahC6AQsgAEEANgIIIABCADcCAAJAIAktABoEQCAHQQA2AjAgByAHQShqIgU2AiwgByAFNgIoQYCRAigCACEEQQwQHSIBIAQtAAA6AAggASAFNgIEIAEgBTYCACAHQQE2AjAgByABNgIoIAcgATYCLEEMEB0iAyAELQABOgAIIAMgATYCACADIAU2AgQgASADNgIEIAdBAjYCMCAHIAM2AihBDBAdIgEgBC0AAjoACCABIAM2AgAgASAFNgIEIAMgATYCBCAHQQM2AjAgByABNgIoQQwQHSIDIAQtAAM6AAggAyABNgIAIAMgBTYCBCABIAM2AgQgB0EENgIwQQwQHSIBIAQtAAQ6AAggASADNgIAIAEgBTYCBCADIAE2AgQgB0EFNgIwQQwQHSIDIAQtAAU6AAggAyABNgIAIAMgBTYCBCABIAM2AgQgB0EGNgIwQQwQHSIBIAQtAAY6AAggASADNgIAIAEgBTYCBCADIAE2AgQgB0EHNgIwQQwQHSIDIAQtAAc6AAggAyABNgIAIAMgBTYCBCABIAM2AgQgB0EINgIwQQwQHSIBIAQtAAg6AAggASADNgIAIAEgBTYCBCADIAE2AgQgB0EJNgIwQQwQHSIDIAQtAAk6AAggAyABNgIAIAMgBTYCBCABIAM2AgQgB0EKNgIwQQwQHSIBIAQtAAo6AAggASADNgIAIAEgBTYCBCADIAE2AgQgB0ELNgIwQQwQHSIDIAQtAAs6AAggAyABNgIAIAMgBTYCBCABIAM2AgRBDBAdIgEgBC0ADDoACCABIAM2AgAgASAFNgIEIAMgATYCBEEMEB0iAyAELQANOgAIIAMgATYCACADIAU2AgQgASADNgIEQQwQHSIBIAQtAA46AAggASADNgIAIAEgBTYCBCADIAE2AgRBDBAdIgkgBC0ADzoACCAJIAE2AgAgCSAFNgIEIAEgCTYCBCAHQRA2AjAgBygCLCEDQQwQHSIBIAMtAAg6AAggASAJNgIAIAEgBTYCBCAJIAE2AgQgByABNgIoIAMoAgAiASADKAIENgIEIAMoAgQgATYCACAHQRA2AjAgAxAbIAcoAiwhAUEMEB0iAyABLQAIOgAIIAMgBTYCBCADIAcoAigiATYCACABIAM2AgQgByADNgIoIAcoAjAhAyAHKAIsIgkoAgAiASAJKAIENgIEIAkoAgQgATYCACAHIAM2AjAgCRAbIAdBADYCECAHQgA3AwggBSAHKAIsIgNHBEAgAyEBA0AgGEEBaiEYIAEoAgQiASAHQShqRw0ACyAHIBgQHSIBNgIIIAcgASAYajYCEANAIAEgAy0ACDoAACABQQFqIQEgAygCBCIDIAdBKGpHDQALIAcgATYCDAtBACESIwBBwAFrIhUkAAJAAkACQCAHKAIMIAcoAggiAWtBEEYEQCAHKAI4IAcoAjxGBEAgB0EANgIgIAdCADcCGAwECyAVQRBqIgogAS0AADoAACAKIAEtAAE6AAEgCiABLQACOgACIAogAS0AAzoAAyAKIAEtAAQ6AAQgCiABLQAFOgAFIAogAS0ABjoABiAKIAEtAAc6AAcgCiABLQAIOgAIIAogAS0ACToACSAKIAEtAAo6AAogCiABLQALOgALIAogAS0ADDoADCAKIAEtAA06AA0gCiABLQAOOgAOIAogAS0ADzoAD0EEIQ4DQCAOQQJ0Ig0gCmoiDEEBay0AACEEIAxBAmstAAAhBSAMQQNrLQAAIRcgDEEEay0AACEJAn8gDkEDcQRAIAQhAyAJIQEgBQwBCyAOQQJ2QZAjai0AACAXQZAhai0AAHMhASAJQZAhai0AACEDIAVBkCFqLQAAIRcgBEGQIWotAAALIQkgDCAMQRBrLQAAIAFzOgAAIAogDUEBcmogDEEPay0AACAXczoAACAKIA1BAnJqIAxBDmstAAAgCXM6AAAgCiANQQNyaiAMQQ1rLQAAIANzOgAAIA5BAWoiDkEsRw0ACyAHKAI8IQkgBygCOCEEIBVBADYCCCAVQgA3AwBBACEDQQAhASAJIARrIgUEQCAFQQBIDQIgFSAFEB0iATYCACAVIAEgBWoiAzYCCCAEIAlHBEAgASAEIAUQHhogAyEBCyAVIAE2AgQLQRAgBUEPcWshBQNAAkAgASADSQRAIAEgBToAACAVIAFBAWoiATYCBAwBCyABIBUoAgAiDWsiBEEBaiIJQQBIDQMgBCAJIAMgDWsiA0EBdCIBIAEgCUkbQf////8HIANB/////wNJGyIDBH8gAxAdBUEACyIJaiIBIAU6AAAgAUEBaiEBIARBAEoEQCAJIA0gBBAeGgsgFSADIAlqNgIIIBUgATYCBCAVIAk2AgAgDUUNACANEBsLIBJBAWoiEiAFRg0DIBUoAgghAwwACwALQbULQZ0NQRhB2A0QAwALEEEACyABIBUoAgAiH2siA0EQTwRAIANBBHYhIkEAIQMDQCAfIANBBHRqIgYgBi0AACAVQRBqIg8tAABzIho6AAAgBiAGLQABIA8tAAFzIhA6AAEgBiAGLQACIA8tAAJzIg46AAIgBiAGLQADIA8tAANzIhs6AAMgBiAGLQAEIA8tAARzIhY6AAQgBiAGLQAFIA8tAAVzIhg6AAUgBiAGLQAGIA8tAAZzIhw6AAYgBiAGLQAHIA8tAAdzIh46AAcgBiAGLQAIIA8tAAhzIhI6AAggBiAGLQAJIA8tAAlzIgo6AAkgBiAGLQAKIA8tAApzIgw6AAogBiAGLQALIA8tAAtzIg06AAsgBiAGLQAMIA8tAAxzIhc6AAwgBiAGLQANIA8tAA1zIgU6AA0gBiAGLQAOIA8tAA5zIgQ6AA4gBi0ADyAPLQAPcyEJQQEhHQNAIAYgF0GQIWotAAAiIToADCAGIBJBkCFqLQAAIgI6AAggBiAWQZAhai0AACIIOgAEIAYgGkGQIWotAAAiCzoAACAGIBBBkCFqLQAAIhE6AA0gBiAFQZAhai0AACISOgAJIAYgCkGQIWotAAAiEzoABSAGIBhBkCFqLQAAIhQ6AAEgBiAOQZAhai0AACIWOgAKIAYgDEGQIWotAAAiGDoAAiAGIBxBkCFqLQAAIhk6AA4gBiAEQZAhai0AACIFOgAGIAYgDUGQIWotAAAiIDoADyAGIAlBkCFqLQAAIg46AAMgBiAeQZAhai0AACIQOgALIAYgG0GQIWotAAAiDToAByAdQf8BcSIeQQpHBEAgBiAZIBEgIXMiF3MiCiAgICFzIglBAXRzIAlBGHRBGHVBB3ZBG3FzOgAPIAYgFyAgcyAZICBzIglBAXRzIAlBGHRBGHVBB3ZBG3FzOgAOIAYgFiACIBJzIhpzIgwgAiAQcyIJQQF0cyAJQRh0QRh1QQd2QRtxczoACyAGIBAgGnMgECAWcyIJQQF0cyAJQRh0QRh1QQd2QRtxczoACiAGIAUgCCATcyIbcyIEIAggDXMiCUEBdHMgCUEYdEEYdUEHdkEbcXM6AAcgBiANIBtzIAUgDXMiCUEBdHMgCUEYdEEYdUEHdkEbcXM6AAYgBiAEIA1zIg0gBSATcyIJQQF0IBNzcyAJQRh0QRh1QQd2QRtxczoABSAGIBggCyAUcyIccyIFIAsgDnMiCUEBdHMgCUEYdEEYdUEHdkEbcXM6AAMgBiAOIBxzIA4gGHMiCUEBdHMgCUEYdEEYdUEHdkEbcXM6AAIgBiAKICBzIgQgESARIBlzIglBAXRzIAlBGHRBGHVBB3ZBG3FzczoADSAGIBdBGHRBGHVBB3ZBG3EgF0EBdCAhc3MgBHM6AAwgBiAMIBBzIgQgEiAWcyIJQQF0IBJzIAlBGHRBGHVBB3ZBG3FzczoACSAGIBpBGHRBGHVBB3ZBG3EgGkEBdCACc3MgBHM6AAggBiAbQRh0QRh1QQd2QRtxIBtBAXQgCHNzIA1zOgAEIAYgBSAOcyIEIBQgGHMiCUEBdCAUcyAJQRh0QRh1QQd2QRtxc3M6AAEgBiAcQRh0QRh1QQd2QRtxIBxBAXQgC3NzIARzOgAAIAYgBi0AACAPIB5BBHRqIgktAABzOgAAIAYgBi0AASAJLQABczoAASAGIAYtAAIgCS0AAnM6AAIgBiAGLQADIAktAANzOgADIAYgBi0ABCAJLQAEczoABCAGIAYtAAUgCS0ABXM6AAUgBiAGLQAGIAktAAZzOgAGIAYgBi0AByAJLQAHczoAByAGIAYtAAggCS0ACHM6AAggBiAGLQAJIAktAAlzOgAJIAYgBi0ACiAJLQAKczoACiAGIAYtAAsgCS0AC3M6AAsgBiAGLQAMIAktAAxzOgAMIAYgBi0ADSAJLQANczoADSAGIAYtAA4gCS0ADnM6AA4gBiAGLQAPIAktAA9zOgAPIB1BAWohHSAGLQAPIQkgBi0ACyENIAYtAAchHiAGLQADIRsgBi0ADiEEIAYtAAohDCAGLQAGIRwgBi0AAiEOIAYtAA0hBSAGLQAJIQogBi0ABSEYIAYtAAEhECAGLQAMIRcgBi0ACCESIAYtAAQhFiAGLQAAIRoMAQsLIAYgDy0AoAEgC3M6AAAgBiAPLQChASAUczoAASAGIA8tAKIBIBhzOgACIAYgDy0AowEgDnM6AAMgBiAPLQCkASAIczoABCAGIA8tAKUBIBNzOgAFIAYgDy0ApgEgBXM6AAYgBiAPLQCnASANczoAByAGIA8tAKgBIAJzOgAIIAYgDy0AqQEgEnM6AAkgBiAPLQCqASAWczoACiAGIA8tAKsBIBBzOgALIAYgDy0ArAEgIXM6AAwgBiAPLQCtASARczoADSAGIA8tAK4BIBlzOgAOIAYgDy0ArwEgIHM6AA8gA0EBaiIDICJHDQALCyAHIAE2AhwgByAfNgIYIAcgFSgCCDYCIAsgFUHAAWokACAAKAIAIgEEQCABEBsLIAAgBygCGDYCACAAIAcoAhw2AgQgACAHKAIgNgIIIAdBADYCICAHQgA3AxggBygCCCIABEAgByAANgIMIAAQGwsgBygCMEUNASAHKAIsIgEoAgAiAyAHKAIoIgAoAgQ2AgQgACgCBCADNgIAIAdBADYCMCABIAdBKGpGDQEDQCABKAIEIQAgARAbIAAiASAHQShqRw0ACwwBCyAAIAcoAjggBygCPBC6AQsgBygCOCIABEAgByAANgI8IAAQGwsgBywAU0EASARAIAcoAkgQGwsgB0GshAIoAgAiADYCWCAAQQxrKAIAIAdB2ABqakG4hAIoAgA2AgAgB0H4gAI2AlwgBywAhwFBAEgEQCAHKAJ8EBsLICMQdRogB0GQAWoQaiAHKALgASIABEAgByAANgLkASAAEBsLIAdB8AFqJAALsAEBBH8jAEEQayIFJAAjAEEQayIEJAACQCABQW9NBEACQCABQQpNBEAgACABOgALIAAhAwwBCyAAIAFBC08EfyABQRBqQXBxIgMgA0EBayIDIANBC0YbBUEKC0EBaiIGEB0iAzYCACAAIAZBgICAgHhyNgIIIAAgATYCBAsgAyABIAIQ6gEgBEEAOgAPIAEgA2ogBC0ADzoAACAEQRBqJAAMAQsQRQALIAVBEGokACAAC48HARF/IAAgACgCKCACajYCKCAAKAIsIgcoAjwgAmoiACAHKAIoIgMoAgQiBk4EQCADKAIIIgQgACAGa2ogBG0hBAsCQCAHKAJEIgYgBygCQCIAa0ECdSIFIAUgAygCECgCCCAEbCIDaiIISQRAAkAgAyIAIAdBQGsiBigCCCIKIAYoAgQiBWtBAnVNBEAgBiAABH8gBUEAIABBAnQiABAhIABqBSAFCzYCBAwBCwJAIAUgBigCACIFayILQQJ1IgwgAGoiCEGAgICABEkEQEEAIQMCfyAIIAogBWsiCkEBdSIJIAggCUsbQf////8DIApBAnVB/////wFJGyIIBEAgCEGAgICABE8NAyAIQQJ0EB0hAwsgDEECdCADagtBACAAQQJ0IgAQISAAaiEAIAtBAEoEQCADIAUgCxAeGgsgBiADIAhBAnRqNgIIIAYgADYCBCAGIAM2AgAgBQRAIAUQGwsMAgsQQQALQcoREFwACyAEIAcoAigoAhAoAghsIQMgBygCQCEAIAcoAkQhBgwBCyAFIAhNDQAgByAAIAhBAnRqIgY2AkQLIAJBAEoEQCAAIAYgAGtqIANBAnRrIQAgBygCPCEEA0AgBygCMCIDIARBAnRqIAEgAiAHKAI0IANrQQJ1IARrIgMgAiADSBsiDUECdCIQEB4aIAcoAjAhEUEAIQZBACELAkAgDSAHKAI8aiISIgUgBygCKCIDKAIEIgRIDQAgAygCCCIIIAUgBGtqIAhtIgtBAEwNAANAIAAgAygCECIOKAIIIAZsQQJ0aiETIAMoAhghBSAOIARBAEoEfyARIAMoAgggBmxBAnRqIQogAygCFCEMQQAhCCAEQQFHBEAgBEF+cSEPA0AgBSAIQQJ0IglqIAkgCmoqAgAgCSAMaioCAJQ4AgAgBSAJQQRyIglqIAkgCmoqAgAgCSAMaioCAJQ4AgAgCEECaiEIIA9BAmsiDw0ACwsgBEEBcQRAIAUgCEECdCIEaiAEIApqKgIAIAQgDGoqAgCUOAIACyADKAIYBSAFCyATIA4oAgAoAggRBgAgBkEBaiIGIAtGDQEgAygCBCEEDAALAAsgCyEDIAcoAigiBCgCECgCCCEGIAcoAjAiBSAFIAMgBCgCCGwiBEECdGogEiAEayIEQQJ0EGggByAENgI8IAEgEGohASAAIAMgBmxBAnRqIQAgAiANayICQQBKDQALCws/AQF/IAAoAhgiAiAAKAIcRgRAIAAgAUH/AXEgACgCACgCNBECAA8LIAAgAkEBajYCGCACIAE6AAAgAUH/AXELJAEBfwJAIAAoAgAiAkUNACACIAEQtAJBf0cNACAAQQA2AgALCzEBAX8gACgCDCIBIAAoAhBGBEAgACAAKAIAKAIoEQAADwsgACABQQRqNgIMIAEoAgALEAAgABD3ASABEPcBc0EBcwulAQECfyAAQwAAAAA4AhQgAEEAOgAMIABBADYCECAAKAIgIAAoAhwiAmsiAUEASgRAIAJBACABQQJ2IAFBA0trQQJ0QQRqECEaCyAAQQA2AiggACgCLCIAKAIsIgEgASgCACgCCBEBACAAKAI0IAAoAjAiAmsiAUEASgRAIAJBACABQQJ2IAFBA0trQQJ0QQRqECEaCyAAQQA2AjwgACAAKAJANgJEC+4EAQN/IwBB4AJrIgAkACAAIAI2AtACIAAgATYC2AIgAxBXIQYgAyAAQeABahCFASEHIABB0AFqIAMgAEHMAmoQhAEgAEHAAWoQICIBIAEtAAtBB3YEfyABKAIIQf////8HcUEBawVBCgsQHyAAAn8gAS0AC0EHdgRAIAEoAgAMAQsgAQsiAjYCvAEgACAAQRBqNgIMIABBADYCCANAAkAgAEHYAmogAEHQAmoQPUUNACAAKAK8AQJ/IAEtAAtBB3YEQCABKAIEDAELIAEtAAsLIAJqRgRAAn8gASICLQALQQd2BEAgAigCBAwBCyACLQALCyEDIAICfyACLQALQQd2BEAgAigCBAwBCyACLQALC0EBdBAfIAIgAi0AC0EHdgR/IAIoAghB/////wdxQQFrBUEKCxAfIAAgAwJ/IAItAAtBB3YEQCABKAIADAELIAELIgJqNgK8AQsCfyAAKALYAiIDKAIMIgggAygCEEYEQCADIAMoAgAoAiQRAAAMAQsgCCgCAAsgBiACIABBvAFqIABBCGogACgCzAIgAEHQAWogAEEQaiAAQQxqIAcQeQ0AIABB2AJqEDAaDAELCwJAAn8gAC0A2wFBB3YEQCAAKALUAQwBCyAALQDbAQtFDQAgACgCDCIDIABBEGprQZ8BSg0AIAAgA0EEajYCDCADIAAoAgg2AgALIAUgAiAAKAK8ASAEIAYQwwI2AgAgAEHQAWogAEEQaiAAKAIMIAQQOyAAQdgCaiAAQdACahAzBEAgBCAEKAIAQQJyNgIACyAAKALYAiECIAEQHBogAEHQAWoQHBogAEHgAmokACACC/EBAQN/IAAoAiwiAgRAAn8gAigCLCIBBEAgASABKAIAKAIEEQEACyACQQA2AiwgAigCKCIBBEACfyABKAIYIgMEQCADEBsLIAFBADYCGCABKAIUIgMEQCADEBsLIAFBADYCFCABKAIQIgMEQCADIAMoAgAoAgQRAQALIAELEBsLIAJBADYCKCACKAJAIgEEQCACIAE2AkQgARAbCyACKAIwIgEEQCACIAE2AjQgARAbCyACQRhqIAIoAhwQnQEgAgsQGwsgAEEANgIsIAAoAhwiAgRAIAAgAjYCICACEBsLIAAsAAtBAEgEQCAAKAIAEBsLCzEBAX8gACgCDCIBIAAoAhBGBEAgACAAKAIAKAIoEQAADwsgACABQQFqNgIMIAEtAAALEAAgABD4ASABEPgBc0EBcwtoAQF/IwBBEGsiAyQAIAMgATYCDCADIAI2AgggAyADQQxqEFAhASAAQb4NIAMoAggQ0QIhAiABKAIAIgAEQEHUnAIoAgAaIAAEQEHUnAJBkJsCIAAgAEF/Rhs2AgALCyADQRBqJAAgAguxAgIEfgV/IwBBIGsiCCQAAkACQAJAIAEgAkcEQEGomwIoAgAhDEGomwJBADYCACMAQRBrIgkkABAmGiMAQRBrIgokACMAQRBrIgskACALIAEgCEEcakECEMsBIAspAwAhBCAKIAspAwg3AwggCiAENwMAIAtBEGokACAKKQMAIQQgCSAKKQMINwMIIAkgBDcDACAKQRBqJAAgCSkDACEEIAggCSkDCDcDECAIIAQ3AwggCUEQaiQAIAgpAxAhBCAIKQMIIQVBqJsCKAIAIgFFDQEgCCgCHCACRw0CIAUhBiAEIQcgAUHEAEcNAwwCCyADQQQ2AgAMAgtBqJsCIAw2AgAgCCgCHCACRg0BCyADQQQ2AgAgBiEFIAchBAsgACAFNwMAIAAgBDcDCCAIQSBqJAALlQECAn8CfCMAQRBrIgMkAAJAAkACQCAAIAFHBEBBqJsCKAIAIQRBqJsCQQA2AgAQJhogACADQQxqENYCIQVBqJsCKAIAIgBFDQEgAygCDCABRw0CIAUhBiAAQcQARw0DDAILIAJBBDYCAAwCC0GomwIgBDYCACADKAIMIAFGDQELIAJBBDYCACAGIQULIANBEGokACAFC7VSAxd/A3wCfSMAQTBrIhckACAAQgA3AgAgAEIANwIcIABBAToAGiAAQQE6ABkgAEEBOgAYIABBADYCCCAAQgA3AiQgAEEANgIsAkAgAEGgkgJGDQBBq5ICLAAAQQBOBEAgAEGokgIoAgA2AgggAEGgkgIpAgA3AgAMAQsgAEGgkgIoAgBBpJICKAIAEOkBCyAAQQA6AAwgAEIANwIQQcwAEB0hDCMAQUBqIgIkACAXQQhqIhEiA0KBgICAEDcCECADQoCQgICAFDcCCCADQsC+gICAgAI3AgAgA0EcaiIBQgA3AgAgAyABNgIYIAJBGGpDAAB6QBCOASACQRAQHSIBNgIIIAJCjoCAgICCgICAfzcCDCABQQA6AA4gAUHPDSkAADcABiABQckNKQAANwAAIAIgAkEIaiIBNgIwIAJBOGogA0EYaiIFIAEgAkEwahBfIAIoAjgiASEDIAEsACdBAEgEQCADKAIcEBsLIAMgAikDGDcCHCADIAIoAiA2AiQgAkEAOgAjIAJBADoAGAJAIAIsABNBAE4NACACKAIIEBsgAiwAI0EATg0AIAIoAhgQGwsgAkEYakMAAMhCEI4BIAJBBjoAEyACQQA6AA4gAkHSFCgAADYCCCACQdYULwAAOwEMIAIgAkEIaiIBNgIwIAJBOGogBSABIAJBMGoQXyACKAI4IgEhAyABLAAnQQBIBEAgAygCHBAbCyADIAIpAxg3AhwgAyACKAIgNgIkIAJBADoAIyACQQA6ABgCQCACLAATQQBODQAgAigCCBAbIAIsACNBAE4NACACKAIYEBsLIAJBGGpDAAB6RRCOASACQQY6ABMgAkEAOgAOIAJByxQoAAA2AgggAkHPFC8AADsBDCACIAJBCGoiATYCMCACQThqIAUgASACQTBqEF8gAigCOCIBIQMgASwAJ0EASARAIAMoAhwQGwsgAyACKQMYNwIcIAMgAigCIDYCJCACQQA6ACMgAkEAOgAYAkAgAiwAE0EATg0AIAIoAggQGyACLAAjQQBODQAgAigCGBAbCyACQRhqQwAAgD8QjgEgAkHpCy8AADsBECACQYAUOwESIAJB4QspAAA3AwggAiACQQhqIgE2AjAgAkE4aiAFIAEgAkEwahBfIAIoAjgiASEDIAEsACdBAEgEQCADKAIcEBsLIAMgAikDGDcCHCADIAIoAiA2AiQgAkEAOgAjIAJBADoAGAJAIAIsABNBAE4NACACKAIIEBsgAiwAI0EATg0AIAIoAhgQGwsgAkEYakEBEIABIAJBADoAESACQfQOLQAAOgAQIAJBCToAEyACQewOKQAANwMIIAIgAkEIaiIBNgIwIAJBOGogBSABIAJBMGoQXyACKAI4IgEhAyABLAAnQQBIBEAgAygCHBAbCyADIAIpAxg3AhwgAyACKAIgNgIkIAJBADoAIyACQQA6ABgCQCACLAATQQBODQAgAigCCBAbIAIsACNBAE4NACACKAIYEBsLIAJBGGpBChCAASACQQA6ABAgAkLtyoXz9qqat8YANwMIIAJBCDoAEyACIAJBCGoiATYCMCACQThqIAUgASACQTBqEF8gAigCOCIBIQMgASwAJ0EASARAIAMoAhwQGwsgAyACKQMYNwIcIAMgAigCIDYCJCACQQA6ACMgAkEAOgAYAkAgAiwAE0EATg0AIAIoAggQGyACLAAjQQBODQAgAigCGBAbCyACQRhqQQUQgAEgAkEAOgAQIAJC7cqF8/aqmrfUADcDCCACQQg6ABMgAiACQQhqIgE2AjAgAkE4aiAFIAEgAkEwahBfIAIoAjgiASEDIAEsACdBAEgEQCADKAIcEBsLIAMgAikDGDcCHCADIAIoAiA2AiQgAkEAOgAjIAJBADoAGAJAIAIsABNBAE4NACACKAIIEBsgAiwAI0EATg0AIAIoAhgQGwsgAkEYakEeEIABIAJBADoAESACQcMULQAAOgAQIAJBCToAEyACQbsUKQAANwMIIAIgAkEIaiIBNgIwIAJBOGogBSABIAJBMGoQXyACKAI4IgEhAyABLAAnQQBIBEAgAygCHBAbCyADIAIpAxg3AhwgAyACKAIgNgIkIAJBADoAIyACQQA6ABgCQCACLAATQQBODQAgAigCCBAbIAIsACNBAE4NACACKAIYEBsLIAJBGGpBCBCAASACQQA6ABEgAkH+Ey0AADoAECACQQk6ABMgAkH2EykAADcDCCACIAJBCGoiATYCMCACQThqIAUgASACQTBqEF8gAigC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ACECIAcEQANAAn8gAygCBCIAIAMoAmhJBEAgAyAAQQFqNgIEIAAtAAAMAQsgAxAkCyIAIAVqLQAhBEAgAiAHaiAAOgAAIAJBAWohAgwBBUEAIQogByEJDAMLAAsACwNAAn8gAygCBCIAIAMoAmhJBEAgAyAAQQFqNgIEIAAtAAAMAQsgAxAkCyAFai0AIQ0AC0EAIQlBACEKCyADKAIEIQAgAygCaARAIAMgAEEBayIANgIECyADKQN4IAAgAygCCGusfCITUA0HIAtB4wBGIBIgE1JxDQcCQCAMRQ0AIAhFBEAgByAKNgIADAELIAcgCTYCAAsgBA0AIAoEQCAKIAJBAnRqQQA2AgALIAlFBEBBACEJDAELIAIgCWpBADoAAAsgAygCBCADKAIIa6wgAykDeCAUfHwhFCANIAdBAEdqIQ0LIAFBAWohAiABLQABIgENAQwGCwtBACEJDAELQQAhCUEAIQoLIA0NAQtBfyENCyAMRQ0AIAkQGyAKEBsLIAVBsAJqJAAgDSEAIANBkAFqJAAgAAtDAAJAIABFDQACQAJAAkACQCABQQJqDgYAAQICBAMECyAAIAI8AAAPCyAAIAI9AQAPCyAAIAI+AgAPCyAAIAI3AwALC7QDAgN/AX4jAEEgayIDJAACQCABQv///////////wCDIgVCgICAgICAwMA/fSAFQoCAgICAgMC/wAB9VARAIAFCGYinIQQgAFAgAUL///8PgyIFQoCAgAhUIAVCgICACFEbRQRAIARBgYCAgARqIQIMAgsgBEGAgICABGohAiAAIAVCgICACIWEQgBSDQEgAiAEQQFxaiECDAELIABQIAVCgICAgICAwP//AFQgBUKAgICAgIDA//8AURtFBEAgAUIZiKdB////AXFBgICA/gdyIQIMAQtBgICA/AchAiAFQv///////7+/wABWDQBBACECIAVCMIinIgRBkf4ASQ0AIANBEGogACABQv///////z+DQoCAgICAgMAAhCIFIARBgf4AaxA8IAMgACAFQYH/ACAEaxBuIAMpAwgiAEIZiKchAiADKQMAIAMpAxAgAykDGIRCAFKthCIFUCAAQv///w+DIgBCgICACFQgAEKAgIAIURtFBEAgAkEBaiECDAELIAUgAEKAgIAIhYRCAFINACACQQFxIAJqIQILIANBIGokACACIAFCIIinQYCAgIB4cXK+C6oPAgV/Dn4jAEHQAmsiBSQAIARC////////P4MhCyACQv///////z+DIQogAiAEhUKAgICAgICAgIB/gyENIARCMIinQf//AXEhCAJAAkAgAkIwiKdB//8BcSIJQQFrQf3/AU0EQCAIQQFrQf7/AUkNAQsgAVAgAkL///////////8AgyIMQoCAgICAgMD//wBUIAxCgICAgICAwP//AFEbRQRAIAJCgICAgICAIIQhDQwCCyADUCAEQv///////////wCDIgJCgICAgICAwP//AFQgAkKAgICAgIDA//8AURtFBEAgBEKAgICAgIAghCENIAMhAQwCCyABIAxCgICAgICAwP//AIWEUARAIAMgAkKAgICAgIDA//8AhYRQBEBCACEBQoCAgICAgOD//wAhDQwDCyANQoCAgICAgMD//wCEIQ1CACEBDAILIAMgAkKAgICAgIDA//8AhYRQBEBCACEBDAILIAEgDIRQBEBCgICAgICA4P//ACANIAIgA4RQGyENQgAhAQwCCyACIAOEUARAIA1CgICAgICAwP//AIQhDUIAIQEMAgsgDEL///////8/WARAIAVBwAJqIAEgCiABIAogClAiBht5IAZBBnStfKciBkEPaxA8QRAgBmshBiAFKQPIAiEKIAUpA8ACIQELIAJC////////P1YNACAFQbACaiADIAsgAyALIAtQIgcbeSAHQQZ0rXynIgdBD2sQPCAGIAdqQRBrIQYgBSkDuAIhCyAFKQOwAiEDCyAFQaACaiALQoCAgICAgMAAhCISQg+GIANCMYiEIgJCAEKAgICAsOa8gvUAIAJ9IgRCABA4IAVBkAJqQgAgBSkDqAJ9QgAgBEIAEDggBUGAAmogBSkDmAJCAYYgBSkDkAJCP4iEIgRCACACQgAQOCAFQfABaiAEQgBCACAFKQOIAn1CABA4IAVB4AFqIAUpA/gBQgGGIAUpA/ABQj+IhCIEQgAgAkIAEDggBUHQAWogBEIAQgAgBSkD6AF9QgAQOCAFQcABaiAFKQPYAUIBhiAFKQPQAUI/iIQiBEIAIAJCABA4IAVBsAFqIARCAEIAIAUpA8gBfUIAEDggBUGgAWogAkIAIAUpA7gBQgGGIAUpA7ABQj+IhEIBfSICQgAQOCAFQZABaiADQg+GQgAgAkIAEDggBUHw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QS5HIAtB4QBrQQZPcQ0EIAVBLkcNACAEDQJBASEEIBQhFwwBCyALQdcAayAIIAVBOUobIQUCQCAUQgdXBEAgBSAJQQR0aiEJDAELIBRCHFgEQCACQTBqIAUQSCACQSBqIBkgFUIAQoCAgICAgMD9PxAnIAJBEGogAikDICIZIAIpAygiFSACKQMwIAIpAzgQJyACIBYgGCACKQMQIAIpAxgQRCACKQMIIRggAikDACEWDAELIAVFDQAgBw0AIAJB0ABqIBkgFUIAQoCAgICAgID/PxAnIAJBQGsgFiAYIAIpA1AgAikDWBBEIAIpA0ghGEEBIQcgAikDQCEWCyAUQgF8IRRBASEKCyABKAIEIgUgASgCaEkEfyABIAVBAWo2AgQgBS0AAAUgARAkCyEFDAELC0EuIQULAn4CQAJAIApFBEAgASgCaEUEQCADDQMMAgsgASABKAIEIgVBAWs2AgQgA0UNASABIAVBAms2AgQgBEUNAiABIAVBA2s2AgQMAgsgFEIHVwRAIBQhFQNAIAlBBHQhCSAVQgF8IhVCCFINAAsLAkACQAJAIAVBX3FB0ABGBEAgASADENcCIhVCgICAgICAgICAf1INAyADBEAgASgCaA0CDAMLQgAhFiABQgAQUUIADAYLIAEoAmhFDQELIAEgASgCBEEBazYCBAtCACEVCyAJRQRAIAJB8ABqIAa3RAAAAAAAAAAAohBYIAIpA3AhFiACKQN4DAMLIBcgFCAEG0IChiAVfEIgfSIUQQAgD2utVQRAQaibAkHEADYCACACQaABaiAGEEggAkGQAWogAikDoAEgAikDqAFCf0L///////+///8AECcgAkGAAWogAikDkAEgAikDmAFCf0L///////+///8AECcgAikDgAEhFiACKQOIAQwDCyAPQeIBa6wgFFcEQCAJQQBOBEADQCACQaADaiAWIBhCAEKAgICAgIDA/79/EEQgFiAYQoCAgICAgID/PxDJASEBIAJBkANqIBYgGCAWIAIpA6ADIAFBAEgiAxsgGCACKQOoAyADGxBEIBRCAX0hFCACKQOYAyEYIAIpA5ADIRYgCUEBdCABQQBOciIJQQBODQALCwJ+IBQgD6x9QiB8IhWnIgFBACABQQBKGyAOIBUgDq1TGyIBQfEATgRAIAJBgANqIAYQSCACKQOIAyEXIAIpA4AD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HCIHNgIAIAcgBygCBEEBajYCBCAIEEMiESIHIAAoAtwCIgggCCAJaiAMIAcoAgAoAiARBwAaIAICfyAJQQBKBEAgACgC3AItAABBLUYhDwsgDwsgAEHYAWogAEHQAWogAEHPAWogAEHOAWogAEHAAWoQICIQIABBsAFqECAiByAAQaABahAgIgggAEGcAWoQlAIgAEE3NgIwIABBKGpBACAAQTBqIgIQLCELAn8gACgCnAEiDiAJSARAIAAoApwBAn8gBy0AC0EHdgRAIAcoAgQMAQsgBy0ACwsCfyAILQALQQd2BEAgCCgCBAwBCyAILQALCyAJIA5rQQF0ampqQQFqDAELIAAoApwBAn8gCC0AC0EHdgRAIAgoAgQMAQsgCC0ACwsCfyAHLQALQQd2BEAgBygCBAwBCyAHLQALC2pqQQJqCyIOQeUATwRAIA4QKCEOIAsoAgAhAiALIA42AgAgAgRAIAIgCygCBBEBAAsgCygCACICRQ0BCyACIABBJGogAEEgaiADKAIEIAwgCSAMaiARIA8gAEHQAWogACwAzwEgACwAzgEgECAHIAggACgCnAEQkwIgASACIAAoAiQgACgCICADIAQQXiECIAsoAgAhASALQQA2AgAgAQRAIAEgCygCBBEBAAsgCBAcGiAHEBwaIBAQHBogACgC2AEiASABKAIEQQFrIgM2AgQgA0F/RgRAIAEgASgCACgCCBEBAAsgCigCACEBIApBADYCACABBEAgASAKKAIEEQEACyANKAIAIQEgDUEANgIAIAEEQCABIA0oAgQRAQALIABB0ANqJAAgAg8LEDcAC7oIAQR/IwBBwANrIgAkACAAIAI2ArADIAAgATYCuAMgAEE4NgIUIABBGGogAEEgaiAAQRRqIggQLCEJIABBEGoiByAEKAIcIgE2AgAgASABKAIEQQFqNgIEIAcQQCEBIABBADoADyAAQbgDaiACIAMgByAEKAIEIAUgAEEPaiABIAkgCCAAQbADahCZAgRAIwBBEGsiAiQAAkAgBi0AC0EHdgRAIAYoAgAhAyACQQA2AgwgAyACKAIMNgIAIAZBADYCBAwBCyACQQA2AgggBiACKAIINgIAIAZBADoACwsgAkEQaiQAIAAtAA8EQCAGIAFBLSABKAIAKAIsEQIAEKoBCyABQTAgASgCACgCLBECACEBIAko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BkEQaiQAIAIQHBoMAQsgBiACIANrSwRAIAEgAiADIAZqIAJrIAMgAxCsAQsCfyABLQALQQd2BEAgASgCAAwBCyABCyADaiECA0AgBCAHRwRAIAIgBC0AADoAACAEQQFqIQQgAkEBaiECDAELCyAIQQA6AA8gAiAILQAPOgAAIAMgBmohAgJAIAEtAAtBB3YEQCABIAI2AgQMAQsgASACOgALCwsgCEEgaiQACyAAQZgBaiAAQZABahA0BEAgBSAFKAIAQQJyNgIACyAAKAKYASECIAAoAhAiASABKAIEQQFrIgM2AgQgA0F/RgRAIAEgASgCACgCCBEBAAsgCigCACEBIApBADYCACABBEAgASAKKAIEEQEACyAAQaABaiQAIAILQQEBfyAAQbAfNgIAIAAoAhQiAQRAIAEQGwsgAEEANgIUIAAoAhAiAQRAIAEQGwsgAEEANgIQIAAoAgwQGyAAEBsL2QQBAn8jAEGgAmsiACQAIAAgAjYCkAIgACABNgKYAiAAQTg2AhAgAEGYAWogAEGgAWogAEEQahAsIQcgAEGQAWoiCCAEKAIcIgE2AgAgASABKAIEQQFqNgIEIAgQQyEBIABBADoAjwECQCAAQZgCaiACIAMgCCAEKAIEIAUgAEGPAWogASAHIABBlAFqIABBhAJqEKACRQ0AIABBzRkoAAA2AIcBIABBxhkpAAA3A4ABIAEgAEGAAWogAEGKAWogAEH2AGogASgCACgCIBEHABogAEE3NgIQIABBCGpBACAAQRBqIgIQLCEBAkAgACgClAEgBygCAGtB4wBOBEAgACgClAEgBygCAGtBAmoQKCEDIAEoAgAhAiABIAM2AgAgAgRAIAIgASgCBBEBAAsgASgCAEUNASABKAIAIQILIAAtAI8BBEAgAkEtOgAAIAJBAWohAgsgBygCACEEA0AgACgClAEgBE0EQAJAIAJBADoAACAAIAY2AgAgAEEQaiAAENACQQFHDQAgASgCACECIAFBADYCACACBEAgAiABKAIEEQEACwwECwUgAiAAQfYAaiIDIANBCmogBBC+ASAAayAAai0ACjoAACACQQFqIQIgBEEBaiEEDAELCxA3AAsQNwALIABBmAJqIABBkAJqEDQEQCAFIAUoAgBBAnI2AgALIAAoApgCIQIgACgCkAEiASABKAIEQQFrIgM2AgQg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AgQgAkF/RgRAIAEgASgCACgCCBEBAAsgAEHAAWoQICICIAItAAtBB3YEfyACKAIIQf////8HcUEBawVBCgsQHyAAAn8gAi0AC0EHdgRAIAIoAgAMAQsgAgsiATYCvAEgACAGNgIMIABBADYCCANAAkAgAEGIAmogAEGAAmoQPkUNACAAKAK8AQJ/IAItAAtBB3YEQCACKAIEDAELIAItAAsLIAFqRgRAAn8gAiIBLQALQQd2BEAgASgCBAwBCyABLQALCyEDIAECfyABLQALQQd2BEAgASgCBAwBCyABLQALC0EBdBAfIAEgAS0AC0EHdgR/IAEoAghB/////wdxQQFrBUEKCxAfIAAgAwJ/IAEtAAtBB3YEQCACKAIADAELIAILIgFqNgK8AQsgAEGIAmoQLUEQIAEgAEG8AWogAEEIakEAIAcgAEEQaiAAQQxqIABB4AFqEHsNACAAQYgCahAxGgwBCwsgAiAAKAK8ASABaxAfAn8gAi0AC0EHdgRAIAIoAgAMAQsgAgshARAmIQMgACAFNgIAIAEgAyAAEL0CQQFHBEAgBEEENgIACyAAQYgCaiAAQYACahA0BEAgBCAEKAIAQQJyNgIACyAAKAKIAiEBIAIQHBogBxAcGiAAQZACaiQAIAEL/wQBAX4jAEGgAmsiACQAIAAgAjYCkAIgACABNgKYAiAAQeABaiADIABB8AFqIABB7wFqIABB7gFqEMABIABB0AFqECAiASABLQALQQd2BH8gASgCCEH/////B3FBAWsFQQoLEB8gAAJ/IAEtAAtBB3YEQCABKAIADAELIAELIgI2AswBIAAgAEEgajYCHCAAQQA2AhggAEEBOgAXIABBxQA6ABYDQAJAIABBmAJqIABBkAJqED5FDQAgACgCzAECfyABLQALQQd2BEAgASgCBAwBCyABLQALCyACakYEQAJ/IAEiAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwshAyACAn8gAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwtBAXQQHyACIAItAAtBB3YEfyACKAIIQf////8HcUEBawVBCgsQHyAAIAMCfyACLQALQQd2BEAgASgCAAwBCyABCyICajYCzAELIABBmAJqEC0gAEEXaiAAQRZqIAIgAEHMAWogACwA7wEgACwA7gEgAEHgAWogAEEgaiAAQRxqIABBGGogAEHwAWoQvwENACAAQZgCahAxGgwBCwsCQAJ/IAAtAOsBQQd2BEAgACgC5AEMAQsgAC0A6wELRQ0AIAAtABdFDQAgACgCHCIDIABBIGprQZ8BSg0AIAAgA0EEajYCHCADIAAoAhg2AgALIAAgAiAAKALMASAEEL4CIAApAwAhBiAFIAApAwg3AwggBSAGNwMAIABB4AFqIABBIGogACgCHCAEEDsgAEGYAmogAEGQAmoQNARAIAQgBCgCAEECcjYCAAsgACgCmAIhAiABEBwaIABB4AFqEBwaIABBoAJqJAAgAgvFAQEGfyMAQUBqIgIkACABKAIAIAEgAS0ACyIDQRh0QRh1QQBIIgQbIQVByJMBKAIAIQYgASgCBCADIAQbQQJ2IgNBgP0AIANBgP0ASRsiBARAA0AgAiAFIAdBAnRqKgIAuzkDACMAQRBrIgEkACABIAI2AgwgBkHgGiACQQAQzwEaIAFBEGokACAHQQFqIgcgBEcNAAsLIAYQ0AEaIAJBEGoQwAIiARC4AiABIAUgAxCzAiAAIAEQsQIgARC6AiACQUBrJAAL6AQAIwBBkAJrIgAkACAAIAI2AoACIAAgATYCiAIgAEHQAWogAyAAQeABaiAAQd8BaiAAQd4BahDAASAAQcABahAgIgEgAS0AC0EHdgR/IAEoAghB/////wdxQQFrBUEKCxAfIAACfyABLQALQQd2BEAgASgCAAwBCyABCyICNgK8ASAAIABBEGo2AgwgAEEANgIIIABBAToAByAAQcUAOgAGA0ACQCAAQYgCaiAAQYACahA+RQ0AIAAoArwBAn8gAS0AC0EHdgRAIAEoAgQMAQsgAS0ACwsgAmpGBEACfyABIgItAAtBB3YEQCACKAIEDAELIAItAAsLIQMgAgJ/IAItAAtBB3YEQCACKAIEDAELIAItAAsLQQF0EB8gAiACLQALQQd2BH8gAigCCEH/////B3FBAWsFQQoLEB8gACADAn8gAi0AC0EHdgRAIAEoAgAMAQsgAQsiAmo2ArwBCyAAQYgCahAtIABBB2ogAEEGaiACIABBvAFqIAAsAN8BIAAsAN4BIABB0AFqIABBEGogAEEMaiAAQQhqIABB4AFqEL8BDQAgAEGIAmoQMRoMAQsLAkACfyAALQDbAUEHdgRAIAAoAtQBDAELIAAtANsBC0UNACAALQAHRQ0AIAAoAgwiAyAAQRBqa0GfAUoNACAAIANBBGo2AgwgAyAAKAIINgIACyAFIAIgACgCvAEgBBC/AjkDACAAQdABaiAAQRBqIAAoAgwgBBA7IABBiAJqIABBgAJqEDQEQCAEIAQoAgBBAnI2AgALIAAoAogCIQIgARAcGiAAQdABahAcGiAAQZACaiQAIAIL6AQAIwBBkAJrIgAkACAAIAI2AoACIAAgATYCiAIgAEHQAWogAyAAQeABaiAAQd8BaiAAQd4BahDAASAAQcABahAgIgEgAS0AC0EHdgR/IAEoAghB/////wdxQQFrBUEKCxAfIAACfyABLQALQQd2BEAgASgCAAwBCyABCyICNgK8ASAAIABBEGo2AgwgAEEANgIIIABBAToAByAAQcUAOgAGA0ACQCAAQYgCaiAAQYACahA+RQ0AIAAoArwBAn8gAS0AC0EHdgRAIAEoAgQMAQsgAS0ACwsgAmpGBEACfyABIgItAAtBB3YEQCACKAIEDAELIAItAAsLIQMgAgJ/IAItAAtBB3YEQCACKAIEDAELIAItAAsLQQF0EB8gAiACLQALQQd2BH8gAigCCEH/////B3FBAWsFQQoLEB8gACADAn8gAi0AC0EHdgRAIAEoAgAMAQsgAQsiAmo2ArwBCyAAQYgCahAtIABBB2ogAEEGaiACIABBvAFqIAAsAN8BIAAsAN4BIABB0AFqIABBEGogAEEMaiAAQQhqIABB4AFqEL8BDQAgAEGIAmoQMRoMAQsLAkACfyAALQDbAUEHdgRAIAAoAtQBDAELIAAtANsBC0UNACAALQAHRQ0AIAAoAgwiAyAAQRBqa0GfAUoNACAAIANBBGo2AgwgAyAAKAIINgIACyAFIAIgACgCvAEgBBDBAjgCACAAQdABaiAAQRBqIAAoAgwgBBA7IABBiAJqIABBgAJqEDQEQCAEIAQoAgBBAnI2AgALIAAoAogCIQIgARAcGiAAQdABahAcGiAAQZACaiQAIAILvgQBAX8jAEGQAmsiACQAIAAgAjYCgAIgACABNgKIAiADEFchBiAAQdABaiADIABB/wFqEIYBIABBwAFqECAiASABLQALQQd2BH8gASgCCEH/////B3FBAWsFQQoLEB8gAAJ/IAEtAAtBB3YEQCABKAIADAELIAELIgI2ArwBIAAgAEEQajYCDCAAQQA2AggDQAJAIABBiAJqIABBgAJqED5FDQAgACgCvAECfyABLQALQQd2BEAgASgCBAwBCyABLQALCyACakYEQAJ/IAEiAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwshAyACAn8gAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwtBAXQQHyACIAItAAtBB3YEfyACKAIIQf////8HcUEBawVBCgsQHyAAIAMCfyACLQALQQd2BEAgASgCAAwBCyABCyICajYCvAELIABBiAJqEC0gBiACIABBvAFqIABBCGogACwA/wEgAEHQAWogAEEQaiAAQQxqQeDTARB7DQAgAEGIAmoQMRoMAQsLAkACfyAALQDbAUEHdgRAIAAoAtQBDAELIAAtANsBC0UNACAAKAIMIgMgAEEQamtBnwFKDQAgACADQQRqNgIMIAMgACgCCDYCAAsgBSACIAAoArwBIAQgBhDCAjcDACAAQdABaiAAQRBqIAAoAgwgBBA7IABBiAJqIABBgAJqEDQEQCAEIAQoAgBBAnI2AgALIAAoAogCIQIgARAcGiAAQdABahAcGiAAQZACaiQAIAILvgQBAX8jAEGQAmsiACQAIAAgAjYCgAIgACABNgKIAiADEFchBiAAQdABaiADIABB/wFqEIYBIABBwAFqECAiASABLQALQQd2BH8gASgCCEH/////B3FBAWsFQQoLEB8gAAJ/IAEtAAtBB3YEQCABKAIADAELIAELIgI2ArwBIAAgAEEQajYCDCAAQQA2AggDQAJAIABBiAJqIABBgAJqED5FDQAgACgCvAECfyABLQALQQd2BEAgASgCBAwBCyABLQALCyACakYEQAJ/IAEiAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwshAyACAn8gAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwtBAXQQHyACIAItAAtBB3YEfyACKAIIQf////8HcUEBawVBCgsQHyAAIAMCfyACLQALQQd2BEAgASgCAAwBCyABCyICajYCvAELIABBiAJqEC0gBiACIABBvAFqIABBCGogACwA/wEgAEHQAWogAEEQaiAAQQxqQeDTARB7DQAgAEGIAmoQMRoMAQsLAkACfyAALQDbAUEHdgRAIAAoAtQBDAELIAAtANsBC0UNACAAKAIMIgMgAEEQamtBnwFKDQAgACADQQRqNgIMIAMgACgCCDYCAAsgBSACIAAoArwBIAQgBhDFAjsBACAAQdABaiAAQRBqIAAoAgwgBBA7IABBiAJqIABBgAJqEDQEQCAEIAQoAgBBAnI2AgALIAAoAogCIQIgARAcGiAAQdABahAcGiAAQZACaiQAIAILvgQBAX8jAEGQAmsiACQAIAAgAjYCgAIgACABNgKIAiADEFchBiAAQdABaiADIABB/wFqEIYBIABBwAFqECAiASABLQALQQd2BH8gASgCCEH/////B3FBAWsFQQoLEB8gAAJ/IAEtAAtBB3YEQCABKAIADAELIAELIgI2ArwBIAAgAEEQajYCDCAAQQA2AggDQAJAIABBiAJqIABBgAJqED5FDQAgACgCvAECfyABLQALQQd2BEAgASgCBAwBCyABLQALCyACakYEQAJ/IAEiAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwshAyACAn8gAi0AC0EHdgRAIAIoAgQMAQsgAi0ACwtBAXQQHyACIAItAAtBB3YEfyACKAIIQf////8HcUEBawVBCgsQHyAAIAMCfyACLQALQQd2BEAgASgCAAwBCyABCyICajYCvAELIABBiAJqEC0gBiACIABBvAFqIABBCGogACwA/wEgAEHQAWogAEEQaiAAQQxqQeDTARB7DQAgAEGIAmoQMRoMAQsLAkACfyAALQDbAUEHdgRAIAAoAtQBDAELIAAtANsBC0UNACAAKAIMIgMgAEEQamtBnwFKDQAgACADQQRqNgIMIAMgACgCCDYCAAsgBSACIAAoArwBIAQgBhDGAjcDACAAQdABaiAAQRBqIAAoAgwgBBA7IABBiAJqIABBgAJqEDQEQCAEIAQoAgBBAnI2AgALIAAoAogCIQIgARAcGiAAQdABahAcGiAAQZACaiQAIAILGABBq5ICLAAAQQBIBEBBoJICKAIAEBsLC74EAQF/IwBBkAJrIgAkACAAIAI2AoACIAAgATYCiAIgAxBXIQYgAEHQAWogAyAAQf8BahCGASAAQcABahAgIgEgAS0AC0EHdgR/IAEoAghB/////wdxQQFrBUEKCxAfIAACfyABLQALQQd2BEAgASgCAAwBCyABCyICNgK8ASAAIABBEGo2AgwgAEEANgIIA0ACQCAAQYgCaiAAQYACahA+RQ0AIAAoArwBAn8gAS0AC0EHdgRAIAEoAgQMAQsgAS0ACwsgAmpGBEACfyABIgItAAtBB3YEQCACKAIEDAELIAItAAsLIQMgAgJ/IAItAAtBB3YEQCACKAIEDAELIAItAAsLQQF0EB8gAiACLQALQQd2BH8gAigCCEH/////B3FBAWsFQQoLEB8gACADAn8gAi0AC0EHdgRAIAEoAgAMAQsgAQsiAmo2ArwBCyAAQYgCahAtIAYgAiAAQbwBaiAAQQhqIAAsAP8BIABB0AFqIABBEGogAEEMakHg0wEQew0AIABBiAJqEDEaDAELCwJAAn8gAC0A2wFBB3YEQCAAKALUAQwBCyAALQDbAQtFDQAgACgCDCIDIABBEGprQZ8BSg0AIAAgA0EEajYCDCADIAAoAgg2AgALIAUgAiAAKAK8ASAEIAYQxwI2AgAgAEHQAWogAEEQaiAAKAIMIAQQOyAAQYgCaiAAQYACahA0BEAgBCAEKAIAQQJyNgIACyAAKAKIAiECIAEQHBogAEHQAWoQHBogAEGQAmokACACCzQBAX8jAEEQayIEJAAgACgCACEAIAQgAzoADyABIAIgBEEPaiAAEQQAIQAgBEEQaiQAIAAL7QIBAn8jAEEgayIGJAAgBiABNgIYAkAgAygCBEEBcUUEQCAGQX82AgAgBiAAIAEgAiADIAQgBiAAKAIAKAIQEQUAIgE2AhgCQAJAAkAgBigCAA4CAAECCyAFQQA6AAAMAwsgBUEBOgAADAILIAVBAToAACAEQQQ2AgAMAQsgBiADKAIcIgA2AgAgACAAKAIEQQFqNgIEIAYQQyEHIAYoAgAiACAAKAIEQQFrIgE2AgQgAUF/RgRAIAAgACgCACgCCBEBAAsgBiADKAIcIgA2AgAgACAAKAIEQQFqNgIEIAYQfCEAIAYoAgAiASABKAIEQQFrIgM2AgQgA0F/RgRAIAEgASgCACgCCBEBAAsgBiAAIAAoAgAoAhgRAwAgBkEMciAAIAAoAgAoAhwRAwAgBSAGQRhqIgMgAiAGIAMgByAEQQEQngEgBkY6AAAgBigCGCEBA0AgA0EMaxAcIgMgBkcNAAsLIAZBIGokACABC0ABAX9BACEAA38gASACRgR/IAAFIAEoAgAgAEEEdGoiAEGAgICAf3EiA0EYdiADciAAcyEAIAFBBGohAQwBCwsLGwAjAEEQayIBJAAgACACIAMQyAIgAUEQaiQAC1QBAn8CQANAIAMgBEcEQEF/IQAgASACRg0CIAEoAgAiBSADKAIAIgZIDQIgBSAGSgRAQQEPBSADQQRqIQMgAUEEaiEBDAILAAsLIAEgAkchAAsgAAtAAQF/QQAhAAN/IAEgAkYEfyAABSABLAAAIABBBHRqIgBBgICAgH9xIgNBGHYgA3IgAHMhACABQQFqIQEMAQsLCwsAIAAgAiADEMoCC14BA38gASAEIANraiEFAkADQCADIARHBEBBfyEAIAEgAkYNAiABLAAAIgYgAywAACIHSA0CIAYgB0oEQEEBDwUgA0EBaiEDIAFBAWohAQwCCwALCyACIAVHIQALIAALFAAgACgCACABaiACLQAAOgAAQQELAwAACzcBAX8jAEEQayIDJAAgA0EIaiABIAIgACgCABEGACADKAIIEA0gAygCCCIAEAwgA0EQaiQAIAALUgECfyABIAAoAlQiASABIAJBgAJqIgMQ2wIiBCABayADIAQbIgMgAiACIANLGyICEB4aIAAgASADaiIDNgJUIAAgAzYCCCAAIAEgAmo2AgQgAgszAQF/IAAoAhQiAyABIAIgACgCECADayIBIAEgAksbIgEQHhogACAAKAIUIAFqNgIUIAILSwECfyMAQRBrIgMkAEEBIQQgACACIAEoAgQgASgCACIBa0kEfyADIAEgAmosAAA2AghB7I0CIANBCGoQDgVBAQs2AgAgA0EQaiQACwkAIAAQxwEQGws1AQF/IAEgACgCBCICQQF1aiEBIAAoAgAhACABIAJBAXEEfyABKAIAIABqKAIABSAACxEAAAsNACAAKAIEIAAoAgBrC1QBAn8jAEEQayIEJAAgASAAKAIEIgVBAXVqIQEgACgCACEAIAVBAXEEQCABKAIAIABqKAIAIQALIAQgAzoADyABIAIgBEEPaiAAEQYAIARBEGokAAurBAEGfyABIAAoAgQgACgCACIFayIDSwRAAkAgASADayIGIAAiBSgCCCIBIAAoAgQiA2tNBEACQCAGRQ0AIAMhACAGQQdxIgQEQANAIAAgAi0AADoAACAAQQFqIQAgBEEBayIEDQALCyADIAZqIQMgBkEBa0EHSQ0AA0AgACACLQAAOgAAIAAgAi0AADoAASAAIAItAAA6AAIgACACLQAAOgADIAAgAi0AADoABCAAIAItAAA6AAUgACACLQAAOgAGIAAgAi0AADoAByAAQQhqIgAgA0cNAAsLIAUgAzYCBAwBCyADIAUoAgAiAGsiBCAGaiIHQQBOBEAgBCAHIAEgAGsiAUEBdCIAIAAgB0kbQf////8HIAFB/////wNJGyIIBH8gCBAdBUEACyIHaiIBIQAgBkEHcSIEBEAgASEAA0AgACACLQAAOgAAIABBAWohACAEQQFrIgQNAAsLIAEgBmohBCAGQQFrQQdPBEADQCAAIAItAAA6AAAgACACLQAAOgABIAAgAi0AADoAAiAAIAItAAA6AAMgACACLQAAOgAEIAAgAi0AADoABSAAIAItAAA6AAYgACACLQAAOgAHIABBCGoiACAERw0ACwsgASADIAUoAgAiAmsiAWshACABQQBKBEAgACACIAEQHhoLIAUgByAIajYCCCAFIAQ2AgQgBSAANgIAIAIEQCACEBsLDAELEEEACw8LIAEgA0kEQCAAIAEgBWo2AgQLC2ABBX8jAEEwayIDJAAgASgCBCEFIAEoAgAhBiABLQALIQQgAxDAAiICELgCIAIgBiABIARBGHRBGHVBAEgiARsgBSAEIAEbQQJ2ELMCIAAgAhCxAiACELoCIANBMGokAAsLufEBNgBBgAgLtBZpbmZpbml0eQBpbnN1ZmZpY2llbnQgbWVtb3J5AEZlYnJ1YXJ5AEphbnVhcnkAbmVlZCBkaWN0aW9uYXJ5AEp1bHkAVGh1cnNkYXkAVHVlc2RheQBXZWRuZXNkYXkAU2F0dXJkYXkAU3VuZGF5AE1vbmRheQBGcmlkYXkATWF5ACVtLyVkLyV5AC0rICAgMFgweAAtMFgrMFggMFgtMHgrMHggMHgATm92AFRodQBBdWd1c3QAdW5zaWduZWQgc2hvcnQAdW5zaWduZWQgaW50AEFGUENsaWVudABpbnZhbGlkIGxpdGVyYWwvbGVuZ3RocyBzZXQAaW52YWxpZCBjb2RlIGxlbmd0aHMgc2V0AHVua25vd24gaGVhZGVyIGZsYWdzIHNldABpbnZhbGlkIGRpc3RhbmNlcyBzZXQAZ2V0AE9jdABmbG9hdABpbnZhbGlkIGJpdCBsZW5ndGggcmVwZWF0AFNhdAB1aW50NjRfdAB0b28gbWFueSBsZW5ndGggb3IgZGlzdGFuY2Ugc3ltYm9scwBpbnZhbGlkIHN0b3JlZCBibG9jayBsZW5ndGhzAGtleS5zaXplKCkgPT0gUGFyYW06OmtCbG9ja0J5dGVzAEFwcgB2ZWN0b3IAc2lnbkZhY3RvcgBTcGVjQ2FsY3VsYXRvcgBidWZmZXIgZXJyb3IAc3RyZWFtIGVycm9yAGZpbGUgZXJyb3IAZGF0YSBlcnJvcgBPY3RvYmVyAE5vdmVtYmVyAFNlcHRlbWJlcgBEZWNlbWJlcgB1bnNpZ25lZCBjaGFyAGlvc19iYXNlOjpjbGVhcgBNYXIAY2xpZW50L0FGUENsaWVudC5jcHAAZmZ0L1NwZWNDYWxjdWxhdG9yLmNwcAB1dGlsL0VuY3J5cHRpb24uY3BwAFNlcAAlSTolTTolUyAlcABTdW4ASnVuAGZyZXFSZXNvbHV0aW9uAEFFU19FbmNyeXB0aW9uAHN0ZDo6ZXhjZXB0aW9uAF9fY3hhX2d1YXJkX2FjcXVpcmUgZGV0ZWN0ZWQgcmVjdXJzaXZlIGluaXRpYWxpemF0aW9uAGluY29tcGF0aWJsZSB2ZXJzaW9uAE1vbgBuYW4ASmFuAG1heFBrc1BlckZybQBKdWwAYm9vbABsbABBcHJpbAByZW1vdmVTaWwAZW1zY3JpcHRlbjo6dmFsAGludmFsaWQgY29kZSAtLSBtaXNzaW5nIGVuZC1vZi1ibG9jawBpbmNvcnJlY3QgaGVhZGVyIGNoZWNrAGluY29ycmVjdCBsZW5ndGggY2hlY2sAaW5jb3JyZWN0IGRhdGEgY2hlY2sAcHVzaF9iYWNrAGludmFsaWQgZGlzdGFuY2UgdG9vIGZhciBiYWNrAEZyaQBoZWFkZXIgY3JjIG1pc21hdGNoAE1hcmNoAEV4dHJhY3RRdWVyeUZQRGVidWcAQXVnAHVuc2lnbmVkIGxvbmcAc3RkOjp3c3RyaW5nAGJhc2ljX3N0cmluZwBzdGQ6OnN0cmluZwBzdGQ6OnUxNnN0cmluZwBzdGQ6OnUzMnN0cmluZwBpbmYAJS4wTGYAJUxmACVmAHJlc2l6ZQBpbnZhbGlkIHdpbmRvdyBzaXplAGFsbG9jYXRvcjxUPjo6YWxsb2NhdGUoc2l6ZV90IG4pICduJyBleGNlZWRzIG1heGltdW0gc3VwcG9ydGVkIHNpemUAdHJ1ZQBUdWUAZmFsc2UAaW52YWxpZCBibG9jayB0eXBlAEp1bmUAZG91YmxlAGludmFsaWQgbGl0ZXJhbC9sZW5ndGggY29kZQBpbnZhbGlkIGRpc3RhbmNlIGNvZGUAbWFza0RlY2F5VF9zdGQAbWFza0RlY2F5Rl9zdGQAdW5rbm93biBjb21wcmVzc2lvbiBtZXRob2QAbWFwOjphdDogIGtleSBub3QgZm91bmQAc3RyZWFtIGVuZAB2b2lkAFdlZABEZWMARmViACVhICViICVkICVIOiVNOiVTICVZAFBPU0lYAGludGVydmFsVAAlSDolTTolUwBGUFZFUgBFeHRyYWN0UXVlcnlGUABBUlJMRU4ATkFOAFBNAEFNAExDX0FMTABMQU5HAGludGVydmFsRgBJTkYAQwBmcmVxVUIAZnJlcUxCAGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHNob3J0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBzaG9ydD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBpbnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGZsb2F0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50OF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ4X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8Y2hhcj4AdmVjdG9yPGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGNoYXI+AHN0ZDo6YmFzaWNfc3RyaW5nPHVuc2lnbmVkIGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHNpZ25lZCBjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxsb25nPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBsb25nPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxkb3VibGU+ADAxMjM0NTY3ODkAMDc0Qjk3MjIxRjI3RjAyOQBDLlVURi04ADEuMi4xMQBoeWFpXzEuMi4wX2NsaWVudF8xLjAuMAAuAChudWxsKQBHZXRGRlRMZW4oKSA+PSBHZXRGcm1MZW4oKQBfcGtFeHRFbmctPkluaXRTdWMoKQBQdXJlIHZpcnR1YWwgZnVuY3Rpb24gY2FsbGVkIQAlZgoABA4AAIwOAABOU3QzX18yNnZlY3RvckljTlNfOWFsbG9jYXRvckljRUVFRQBOU3QzX18yMTNfX3ZlY3Rvcl9iYXNlSWNOU185YWxsb2NhdG9ySWNFRUVFAE5TdDNfXzIyMF9fdmVjdG9yX2Jhc2VfY29tbW9uSUxiMUVFRQAAAACMhwAAvA0AABCIAACQDQAAAAAAAAEAAADkDQAAAAAAABCIAABsDQAAAAAAAAEAAADsDQAAAAAAAE5TdDNfXzIxMmJhc2ljX3N0cmluZ0ljTlNfMTFjaGFyX3RyYWl0c0ljRUVOU185YWxsb2NhdG9ySWNFRUVFAE5TdDNfXzIyMV9fYmFzaWNfc3RyaW5nX2NvbW1vbklMYjFFRUUAAAAAjIcAAFsOAAAQiAAAHA4AAAAAAAABAAAAhA4AAAAAAABpaWkAUE5TdDNfXzI2dmVjdG9ySWNOU185YWxsb2NhdG9ySWNFRUVFAAAAAGyIAACoDgAAAAAAAAQOAABQS05TdDNfXzI2dmVjdG9ySWNOU185YWxsb2NhdG9ySWNFRUVFAAAAbIgAAOAOAAABAAAABA4AAGlpAHYAdmkA0A4AAMiGAADQDgAA7IYAAHZpaWkAQcAeC9sEyIYAANAOAABMhwAA7IYAAHZpaWlpAAAATIcAAAgPAACADwAABA4AAEyHAABOMTBlbXNjcmlwdGVuM3ZhbEUAAIyHAABsDwAAaWlpaQAAAADghgAABA4AAEyHAADshgAAaWlpaWkAAAAAAAAA3A8AABQAAAAVAAAAFgAAADExRkZUX0tJU1NGRlQAOEZGVF9CYXNlAIyHAADKDwAAtIcAALwPAADUDwAAAAAAAEAQAAAYAAAAGQAAABoAAAAbAAAAHAAAADI1UGVha0V4dHJhY3RvckNvcmVCYXNlbGluZQAyMFBlYWtFeHRyYWN0b3JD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ByMAAAhyAAAIMgAACcQAEQcLAAAIYgAACCIAAAmkAAAIAgAACIIAAAhCAAAJ5AAQBwcAAAhaAAAIGgAACZQAFAdDAAAIegAACDoAAAnUABIHEwAACGoAAAgqAAAJtAAACAoAAAiKAAAISgAACfQAEAcFAAAIVgAACBYAQAgAABMHMwAACHYAAAg2AAAJzAARBw8AAAhmAAAIJgAACawAAAgGAAAIhgAACEYAAAnsABAHCQAACF4AAAgeAAAJnAAUB2MAAAh+AAAIPgAACdwAEgcbAAAIbgAACC4AAAm8AAAIDgAACI4AAAhOAAAJ/ABgBwAAAAhRAAAIEQAVCIMAEgcfAAAIcQAACDEAAAnCABAHCgAACGEAAAghAAAJogAACAEAAAiBAAAIQQAACeIAEAcGAAAIWQAACBkAAAmSABMHOwAACHkAAAg5AAAJ0gARBxEAAAhpAAAIKQAACbIAAAgJAAAIiQAACEkAAAnyABAHBAAACFUAAAgVABAIAgETBysAAAh1AAAINQAACcoAEQcNAAAIZQAACCUAAAmqAAAIBQAACIUAAAhFAAAJ6gAQBwgAAAhdAAAIHQAACZoAFAdTAAAIfQAACD0AAAnaABIHFwAACG0AAAgtAAAJugAACA0AAAiNAAAITQAACfoAEAcDAAAIUwAACBMAFQjDABMHIwAACHMAAAgzAAAJxgARBwsAAAhjAAAIIwAACaYAAAgDAAAIgwAACEMAAAnmABAHBwAACFsAAAgbAAAJlgAUB0MAAAh7AAAIOwAACdYAEgcTAAAIawAACCsAAAm2AAAICwAACIsAAAhLAAAJ9gAQBwUAAAhXAAAIFwBACAAAEwczAAAIdwAACDcAAAnOABEHDwAACGcAAAgnAAAJrgAACAcAAAiHAAAIRwAACe4AEAcJAAAIXwAACB8AAAmeABQHYwAACH8AAAg/AAAJ3gASBxsAAAhvAAAILwAACb4AAAgPAAAIjwAACE8AAAn+AGAHAAAACFAAAAgQABQIcwASBx8AAAhwAAAIMAAACcEAEAcKAAAIYAAACCAAAAmhAAAIAAAACIAAAAhAAAAJ4QAQBwYAAAhYAAAIGAAACZEAEwc7AAAIeAAACDgAAAnRABEHEQAACGgAAAgoAAAJsQAACAgAAAiIAAAISAAACfEAEAcEAAAIVAAACBQAFQjjABMHKwAACHQAAAg0AAAJyQARBw0AAAhkAAAIJAAACakAAAgEAAAIhAAACEQAAAnpABAHCAAACFwAAAgcAAAJmQAUB1MAAAh8AAAIPAAACdkAEgcXAAAIbAAACCwAAAm5AAAIDAAACIwAAAhMAAAJ+QAQBwMAAAhSAAAIEgAVCKMAEwcjAAAIcgAACDIAAAnFABEHCwAACGIAAAgiAAAJpQAACAIAAAiCAAAIQgAACeUAEAcHAAAIWgAACBoAAAmVABQHQwAACHoAAAg6AAAJ1QASBxMAAAhqAAAIKgAACbUAAAgKAAAIigAACEoAAAn1ABAHBQAACFYAAAgWAEAIAAATBzMAAAh2AAAINgAACc0AEQcPAAAIZgAACCYAAAmtAAAIBgAACIYAAAhGAAAJ7QAQBwkAAAheAAAIHgAACZ0AFAdjAAAIfgAACD4AAAndABIHGwAACG4AAAguAAAJvQAACA4AAAiOAAAITgAACf0AYAcAAAAIUQAACBEAFQiDABIHHwAACHEAAAgxAAAJwwAQBwoAAAhhAAAIIQAACaMAAAgBAAAIgQAACEEAAAnjABAHBgAACFkAAAgZAAAJkwATBzsAAAh5AAAIOQAACdMAEQcRAAAIaQAACCkAAAmzAAAICQAACIkAAAhJAAAJ8wAQBwQAAAhVAAAIFQAQCAIBEwcrAAAIdQAACDUAAAnLABEHDQAACGUAAAglAAAJqwAACAUAAAiFAAAIRQAACesAEAcIAAAIXQAACB0AAAmbABQHUwAACH0AAAg9AAAJ2wASBxcAAAhtAAAILQAACbsAAAgNAAAIjQAACE0AAAn7ABAHAwAACFMAAAgTABUIwwATByMAAAhzAAAIMwAACccAEQcLAAAIYwAACCMAAAmnAAAIAwAACIMAAAhDAAAJ5wAQBwcAAAhbAAAIGwAACZcAFAdDAAAIewAACDsAAAnXABIHEwAACGsAAAgrAAAJtwAACAsAAAiLAAAISwAACfcAEAcFAAAIVwAACBcAQAgAABMHMwAACHcAAAg3AAAJzwARBw8AAAhnAAAIJwAACa8AAAgHAAAIhwAACEcAAAnvABAHCQAACF8AAAgfAAAJnwAUB2MAAAh/AAAIPwAACd8AEgcbAAAIbwAACC8AAAm/AAAIDwAACI8AAAhPAAAJ/wAQBQEAFwUBARMFEQAbBQEQEQUFABkFAQQVBUEAHQUBQBAFAwAYBQECFAUhABwFASASBQkAGgUBCBYFgQBABQAAEAUCABcFgQETBRkAGwUBGBEFBwAZBQEGFQVhAB0FAWAQBQQAGAUBAxQFMQAcBQEwEgUNABoFAQwWBcEAQAUAAAMABAAFAAYABwAIAAkACgALAA0ADwARABMAFwAbAB8AIwArADMAOwBDAFMAYwBzAIMAowDDAOMAAgEAAAAAAAAQABAAEAAQABAAEAAQABAAEQARABEAEQASABIAEgASABMAEwATABMAFAAUABQAFAAVABUAFQAVABAATQDKAAAAAQACAAMABAAFAAcACQANABEAGQAhADEAQQBhAIEAwQABAYEBAQIBAwEEAQYBCAEMARABGAEgATABQAFgAAAAABAAEAAQABAAEQARABIAEgATABMAFAAUABUAFQAWABYAFwAXABgAGAAZABkAGgAaABsAGwAcABwAHQAdAEAAQAAAAQIDBAQFBQYGBgYHBwcHCAgICAgICAgJCQkJCQkJCQoKCgoKCgoKCgoKCgoKCgoLCwsLCwsLCwsLCwsLCwsLDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PAAAQERISExMUFBQUFRUVFRYWFhYWFhYWFxcXFxcXFxcYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxscHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHQABAgMEBQYHCAgJCQoKCwsMDAwMDQ0NDQ4ODg4PDw8PEBAQEBAQEBARERERERERERISEhISEhISExMTExMTExMUFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFRYWFhYWFhYWFhYWFhYWFhYXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxwQPwAAEEQAAAEBAAAeAQAADwAAAJBDAACQRAAAAAAAAB4AAAAPAAAAAAAAABBFAAAAAAAAEwAAAAcAAAAAAAAADAAIAIwACABMAAgAzAAIACwACACsAAgAbAAIAOwACAAcAAgAnAAIAFwACADcAAgAPAAIALwACAB8AAgA/AAIAAIACACCAAgAQgAIAMIACAAiAAgAogAIAGIACADiAAgAEgAIAJIACABSAAgA0gAIADIACACyAAgAcgAIAPIACAAKAAgAigAIAEoACADKAAgAKgAIAKoACABqAAgA6gAIABoACACaAAgAWgAIANoACAA6AAgAugAIAHoACAD6AAgABgAIAIYACABGAAgAxgAIACYACACmAAgAZgAIAOYACAAWAAgAlgAIAFYACADWAAgANgAIALYACAB2AAgA9gAIAA4ACACOAAgATgAIAM4ACAAuAAgArgAIAG4ACADuAAgAHgAIAJ4ACABeAAgA3gAIAD4ACAC+AAgAfgAIAP4ACAABAAgAgQAIAEEACADBAAgAIQAIAKEACABhAAgA4QAIABEACACRAAgAUQAIANEACAAxAAgAsQAIAHEACADxAAgACQAIAIkACABJAAgAyQAIACkACACpAAgAaQAIAOkACAAZAAgAmQAIAFkACADZAAgAOQAIALkACAB5AAgA+QAIAAUACACFAAgARQAIAMUACAAlAAgApQAIAGUACADlAAgAFQAIAJUACABVAAgA1QAIADUACAC1AAgAdQAIAPUACAANAAgAjQAIAE0ACADNAAgALQAIAK0ACABtAAgA7QAIAB0ACACdAAgAXQAIAN0ACAA9AAgAvQAIAH0ACAD9AAgAEwAJABMBCQCTAAkAkwEJAFMACQBTAQkA0wAJANMBCQAzAAkAMwEJALMACQCzAQkAcwAJAHMBCQDzAAkA8wEJAAsACQALAQkAiwAJAIsBCQBLAAkASwEJAMsACQDLAQkAKwAJACsBCQCrAAkAqwEJAGsACQBrAQkA6wAJAOsBCQAbAAkAGwEJAJsACQCbAQkAWwAJAFsBCQDbAAkA2wEJADsACQA7AQkAuwAJALsBCQB7AAkAewEJAPsACQD7AQkABwAJAAcBCQCHAAkAhwEJAEcACQBHAQkAxwAJAMcBCQAnAAkAJwEJAKcACQCnAQkAZwAJAGcBCQDnAAkA5wEJABcACQAXAQkAlwAJAJcBCQBXAAkAVwEJANcACQDXAQkANwAJADcBCQC3AAkAtwEJAHcACQB3AQkA9wAJAPcBCQAPAAkADwEJAI8ACQCPAQkATwAJAE8BCQDPAAkAzwEJAC8ACQAvAQkArwAJAK8BCQBvAAkAbwEJAO8ACQDvAQkAHwAJAB8BCQCfAAkAnwEJAF8ACQBfAQkA3wAJAN8BCQA/AAkAPwEJAL8ACQC/AQkAfwAJAH8BCQD/AAkA/wEJAAAABwBAAAcAIAAHAGAABwAQAAcAUAAHADAABwBwAAcACAAHAEgABwAoAAcAaAAHABgABwBYAAcAOAAHAHgABwAEAAcARAAHACQABwBkAAcAFAAHAFQABwA0AAcAdAAHAAMACACDAAgAQwAIAMMACAAjAAgAowAIAGMACADjAAgAAAAFABAABQAIAAUAGAAFAAQABQAUAAUADAAFABwABQACAAUAEgAFAAoABQAaAAUABgAFABYABQAOAAUAHgAFAAEABQARAAUACQAFABkABQAFAAUAFQAFAA0ABQAdAAUAAwAFABMABQALAAUAGwAFAAcABQAXAAUAQbCIAQtNAQAAAAEAAAABAAAAAQAAAAIAAAACAAAAAgAAAAIAAAADAAAAAwAAAAMAAAADAAAABAAAAAQAAAAEAAAABAAAAAUAAAAFAAAABQAAAAUAQaCJAQtlAQAAAAEAAAACAAAAAgAAAAMAAAADAAAABAAAAAQAAAAFAAAABQAAAAYAAAAGAAAABwAAAAcAAAAIAAAACAAAAAkAAAAJAAAACgAAAAoAAAALAAAACwAAAAwAAAAMAAAADQAAAA0AQdCKAQsjAgAAAAMAAAAHAAAAAAAAABAREgAIBwkGCgULBAwDDQIOAQ8AQYSLAQtpAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAKAAAADAAAAA4AAAAQAAAAFAAAABgAAAAcAAAAIAAAACgAAAAwAAAAOAAAAEAAAABQAAAAYAAAAHAAAACAAAAAoAAAAMAAAADgAEGEjAELcgEAAAACAAAAAwAAAAQAAAAGAAAACAAAAAwAAAAQAAAAGAAAACAAAAAwAAAAQAAAAGAAAACAAAAAwAAAAAABAACAAQAAAAIAAAADAAAABAAAAAYAAAAIAAAADAAAABAAAAAYAAAAIAAAADAAAABAAAAAYABBgI0BC5EHLgQAAL8JAABjDQAAFQYAAAgGAAAgBgAACQQAAPsFAAAsBwAAYw0AAE5TdDNfXzIxMmJhc2ljX3N0cmluZ0loTlNfMTFjaGFyX3RyYWl0c0loRUVOU185YWxsb2NhdG9ySWhFRUVFAAAQiAAAqEYAAAAAAAABAAAAhA4AAAAAAABOU3QzX18yMTJiYXNpY19zdHJpbmdJd05TXzExY2hhcl90cmFpdHNJd0VFTlNfOWFsbG9jYXRvckl3RUVFRQAAEIgAAABHAAAAAAAAAQAAAIQOAAAAAAAATlN0M19fMjEyYmFzaWNfc3RyaW5nSURzTlNfMTFjaGFyX3RyYWl0c0lEc0VFTlNfOWFsbG9jYXRvcklEc0VFRUUAAAAQiAAAWEcAAAAAAAABAAAAhA4AAAAAAABOU3QzX18yMTJiYXNpY19zdHJpbmdJRGlOU18xMWNoYXJfdHJhaXRzSURpRUVOU185YWxsb2NhdG9ySURpRUVFRQAAABCIAAC0RwAAAAAAAAEAAACEDgAAAAAAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWNFRQAAjIcAABBIAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lhRUUAAIyHAAA4SAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJaEVFAACMhwAAYEgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXNFRQAAjIcAAIhIAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0l0RUUAAIyHAACwSAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJaUVFAACMhwAA2EgAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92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qFYAtKi1AM/MDgASiS0Ab1c0ACxWiQCZzuMA1iC5AGteqgA+KpwAEV/MAP0LSgDh9PsAjjttAOKGLADp1IQA/LSpAO/u0QAuNckALzlhADghRAAb2cgAgfwKAPtKagAvHNgAU7SEAE6ZjABUIswAKlXcAMDG1gALGZYAGnC4AGmVZAAmWmAAP1LuAH8RDwD0tREA/Mv1ADS8LQA0vO4A6F3MAN1eYABnjpsAkjPvAMkXuABhWJsA4Ve8AFGDxgDYPhAA3XFIAC0c3QCvGKEAISxGAFnz1wDZepgAnlTAAE+G+gBWBvwA5XmuAIkiNgA4rSIAZ5PcAFXoqgCCJjgAyuebAFENpACZM7EAqdcOAGkFSABlsvAAf4inAIhMlwD50TYAIZKzAHuCSgCYzyEAQJ/cANxHVQDhdDoAZ+tCAP6d3wBe1F8Ae2ekALqsegBV9qIAK4gjAEG6VQBZbggAISqGADlHgwCJ4+YA5Z7UAEn7QAD/VukAHA/KAMVZigCU+isA08HFAA/FzwDbWq4AR8WGAIVDYgAhhjsALHmUABBhhwAqTHsAgCwaAEO/EgCIJpAAeDyJAKjE5ADl23sAxDrCACb06gD3Z4oADZK/AGWjKwA9k7EAvXwLAKRR3AAn3WMAaeHdAJqUGQCoKZUAaM4oAAnttABEnyAATpjKAHCCYwB+fCMAD7kyAKf1jgAUVucAIfEIALWdKgBvfk0ApRlRALX5qwCC39YAlt1hABY2AgDEOp8Ag6KhAHLtbQA5jXoAgripAGsyXABGJ1sAADTtANIAdwD89FUAAVlNAOBxgABBo60BC68BQPsh+T8AAAAALUR0PgAAAICYRvg8AAAAYFHMeDsAAACAgxvwOQAAAEAgJXo4AAAAgCKC4zYAAAAAHfNpNdF0ngBXnb0qgHBSD///PicKAAAAZAAAAOgDAAAQJwAAoIYBAEBCDwCAlpgAAOH1BRgAAAA1AAAAcQAAAGv////O+///kr///wAAAABMVwAAMAAAADEAAABOU3QzX18yOGlvc19iYXNlRQAAAIyHAAA4VwBB/K4BCwEyAEGjrwELBf//////AEHwrwELgwT/////////////////////////////////////////////////////////////////AAECAwQFBgcICf////////8KCwwNDg8QERITFBUWFxgZGhscHR4fICEiI////////woLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIj/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wABAgQHAwYFAAAAAAAAAAIAAMADAADABAAAwAUAAMAGAADABwAAwAgAAMAJAADACgAAwAsAAMAMAADADQAAwA4AAMAPAADAEAAAwBEAAMASAADAEwAAwBQAAMAVAADAFgAAwBcAAMAYAADAGQAAwBoAAMAbAADAHAAAwB0AAMAeAADAHwAAwAAAALMBAADDAgAAwwMAAMMEAADDBQAAwwYAAMMHAADDCAAAwwkAAMMKAADDCwAAwwwAAMMNAADTDgAAww8AAMMAAAy7AQAMwwIADMMDAAzDBAAM0wAAAADeEgSVAAAAAP///////////////9BZAAAUAAAAQy5VVEYtOABBmLQBCwLkWQBBsLQBC0pMQ19DVFlQRQAAAABMQ19OVU1FUklDAABMQ19USU1FAAAAAABMQ19DT0xMQVRFAABMQ19NT05FVEFSWQBMQ19NRVNTQUdFUwCAWwBBgLcBC/8BAgACAAIAAgACAAIAAgACAAIAAyACIAIgAiACIAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAFgBMAEwATABMAEwATABMAEwATABMAEwATABMAEwATACNgI2AjYCNgI2AjYCNgI2AjYCNgEwATABMAEwATABMAEwAjVCNUI1QjVCNUI1QjFCMUIxQjFCMUIxQjFCMUIxQjFCMUIxQjFCMUIxQjFCMUIxQjFCMUEwATABMAEwATABMAI1gjWCNYI1gjWCNYIxgjGCMYIxgjGCMYIxgjGCMYIxgjGCMYIxgjGCMYIxgjGCMYIxgjGBMAEwATABMACAEGAuwELApBfAEGUvwEL+QMBAAAAAgAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgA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"

'use strict'
const WASM_BINARY_PLACEHOLDER = 'WASM_BINARY_PLACEHOLDER';

if (typeof globalThis.setInterval != 'function'){
    globalThis.setInterval = function pm$$setInterval(fn, timeout) {
    const timerHnd = { cancel: false };
        function fnWrapper()
        {
            if (timerHnd.cancel)
            return;
            setTimeout(fnWrapper, timeout);
            fn();
        }
        timerHnd.id = setTimeout(fnWrapper, timeout);
        return timerHnd;
    }
    globalThis.clearInterval = function pm$$clearInterval(timerHnd) {
    timerHnd.clear = true;
    clearTimeout(timerHnd.id);
    }
}
nicoB64.decode = function b64decode(data) {
    return Uint8Array.from(atob(data), c => c.charCodeAt(0));
}
nicoB64.encode = function b64encode(data) {
    return btoa(String.fromCharCode(...data));
}

let AudioFingerprintRuntime = (() => {
    var n, o = void 0 !== o ? o : {},i = {};
    for (n in o)
        o.hasOwnProperty(n) && (i[n] = o[n]);
    var read_, readSync, readBinary, c, f, l = [],
    p = "./this.program",
    readSync = function(t, e, r) {
        switch (t) {
            case WASM_BINARY_PLACEHOLDER:
                if (typeof WASM_BINARY == 'undefined') {
                    const { WASM_BINARY } = require('./afp.wasm.js');
                    e(nicoB64.decode(WASM_BINARY));
                } else {
                    e(nicoB64.decode(WASM_BINARY));
                }
            default:
                throw "Reading " + t + " is not supported";
                break;
        }
    }
    var v = o.print || console.log.bind(console),
        g = o.printErr || console.warn.bind(console);
    for (n in i)
        i.hasOwnProperty(n) && (o[n] = i[n]);
    i = null,
        o.arguments && (l = o.arguments),
        o.thisProgram && (p = o.thisProgram),
        o.quit && o.quit;
    var w;
    o.wasmBinary && (w = o.wasmBinary);
    var b, _ = o.noExitRuntime || !0;
    "object" != typeof WebAssembly && abort("no native wasm support detected");
    var C = !1;

    function T(t, e) {
        t || abort("Assertion failed: " + e)
    }
    var UTF8Decoder = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;

    function UTF8ArrayToString(heap, idx, maxBytesToRead) {
        var endIdx = idx + maxBytesToRead;
        var endPtr = idx;
        while (heap[endPtr] && !(endPtr >= endIdx)) ++endPtr;
        if (endPtr - idx > 16 && heap.subarray && UTF8Decoder) {
            return UTF8Decoder.decode(heap.subarray(idx, endPtr))
        } else {
            var str = "";
            while (idx < endPtr) {
                var u0 = heap[idx++];
                if (!(u0 & 128)) {
                    str += String.fromCharCode(u0);
                    continue
                }
                var u1 = heap[idx++] & 63;
                if ((u0 & 224) == 192) {
                    str += String.fromCharCode((u0 & 31) << 6 | u1);
                    continue
                }
                var u2 = heap[idx++] & 63;
                if ((u0 & 240) == 224) {
                    u0 = (u0 & 15) << 12 | u1 << 6 | u2
                } else {
                    u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heap[idx++] & 63
                }
                if (u0 < 65536) {
                    str += String.fromCharCode(u0)
                } else {
                    var ch = u0 - 65536;
                    str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023)
                }
            }
        }
        return str
    }

    function UTF8ToString(ptr, maxBytesToRead) {
        return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : ""
    }
    function UTF8ToString(t, e) {
        return t ? UTF8ArrayToString(O, t, e) : ""
    }

    function stringToUTF8Array(str, heap, outIdx, maxBytesToWrite) {
        if (!(maxBytesToWrite > 0)) return 0;
        var startIdx = outIdx;
        var endIdx = outIdx + maxBytesToWrite - 1;
        for (var i = 0; i < str.length; ++i) {
            var u = str.charCodeAt(i);
            if (u >= 55296 && u <= 57343) {
                var u1 = str.charCodeAt(++i);
                u = 65536 + ((u & 1023) << 10) | u1 & 1023
            }
            if (u <= 127) {
                if (outIdx >= endIdx) break;
                heap[outIdx++] = u
            } else if (u <= 2047) {
                if (outIdx + 1 >= endIdx) break;
                heap[outIdx++] = 192 | u >> 6;
                heap[outIdx++] = 128 | u & 63
            } else if (u <= 65535) {
                if (outIdx + 2 >= endIdx) break;
                heap[outIdx++] = 224 | u >> 12;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63
            } else {
                if (outIdx + 3 >= endIdx) break;
                heap[outIdx++] = 240 | u >> 18;
                heap[outIdx++] = 128 | u >> 12 & 63;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63
            }
        }
        heap[outIdx] = 0;
        return outIdx - startIdx
    }

    function UTF8CharCount(t) {
        for (var e = 0, r = 0; r < t.length; ++r) {
            var n = t.charCodeAt(r);
            n >= 55296 && n <= 57343 && (n = 65536 + ((1023 & n) << 10) | 1023 & t.charCodeAt(++r)),
                n <= 127 ? ++e : e += n <= 2047 ? 2 : n <= 65535 ? 3 : 4
        }
        return e
    }
    var E, S, O, k, W, j, R, M, I, UTF16Decoder = "undefined" != typeof TextDecoder ? new TextDecoder("utf-16le") : void 0;

    function UTF16ArrayToString(t, e) {
        for (var r = t, n = r >> 1, o = n + e / 2; !(n >= o) && W[n];)
            ++n;
        if ((r = n << 1) - t > 32 && UTF16Decoder)
            return UTF16Decoder.decode(O.subarray(t, r));
        for (var i = "", a = 0; !(a >= e / 2); ++a) {
            var u = k[t + 2 * a >> 1];
            if (0 == u)
                break;
            i += String.fromCharCode(u)
        }
        return i
    }

    function H(t, e, r) {
        if (void 0 === r && (r = 2147483647),
            r < 2)
            return 0;
        for (var n = e, o = (r -= 2) < 2 * t.length ? r / 2 : t.length, i = 0; i < o; ++i) {
            var a = t.charCodeAt(i);
            k[e >> 1] = a,
                e += 2
        }
        return k[e >> 1] = 0,
            e - n
    }

    function Y(t) {
        return 2 * t.length
    }

    function V(t, e) {
        for (var r = 0, n = ""; !(r >= e / 4);) {
            var o = j[t + 4 * r >> 2];
            if (0 == o)
                break;
            if (++r,
                o >= 65536) {
                var i = o - 65536;
                n += String.fromCharCode(55296 | i >> 10, 56320 | 1023 & i)
            } else
                n += String.fromCharCode(o)
        }
        return n
    }

    function z(t, e, r) {
        if (void 0 === r && (r = 2147483647),
            r < 4)
            return 0;
        for (var n = e, o = n + r - 4, i = 0; i < t.length; ++i) {
            var a = t.charCodeAt(i);
            if (a >= 55296 && a <= 57343)
                a = 65536 + ((1023 & a) << 10) | 1023 & t.charCodeAt(++i);
            if (j[e >> 2] = a,
                (e += 4) + 4 > o)
                break
        }
        return j[e >> 2] = 0,
            e - n
    }

    function B(t) {
        for (var e = 0, r = 0; r < t.length; ++r) {
            var n = t.charCodeAt(r);
            n >= 55296 && n <= 57343 && ++r,
                e += 4
        }
        return e
    }
    o.INITIAL_MEMORY;
    var L, G = [],
        N = [],
        q = [];
    var J = 0,
        X = null,
        Z = null;

    function abort(what) {
        throw o.onAbort && o.onAbort(what),
            g(what = "Aborted(" + what + ")"),
            C = !0,
            1,
            what += ". Build with -s ASSERTIONS=1 for more info.",
            new WebAssembly.RuntimeError(what)
    }
    o.preloadedImages = {},
        o.preloadedAudios = {};
    var Q;

    function isDataURI(t) {
        return t.startsWith("data:application/octet-stream;base64,")
    }

    function isFileURI(t) {
        return t.startsWith("file://")
    }

    function getBinary(file) {
        try {
            if (file == Q && w)
                return new Uint8Array(w);
            if (readBinary)
                return readBinary(file);
            throw "both async and sync fetching of the wasm failed"
        } catch (t) {
            abort(t)
        }
    }

    function callRuntimeCallbacks(cb) {
        for (; cb.length > 0;) {
            var func = cb.shift();
            if ("function" != typeof func) {
                var r = func.func;
                "number" == typeof r ? void 0 === func.arg ? it(r)() : it(r)(func.arg) : r(void 0 === func.arg ? null : func.arg)
            } else
                func(o)
        }
    }
    var wasmBinaryFile = WASM_BINARY_PLACEHOLDER;
    isDataURI(wasmBinaryFile) || (Q = function(t) {
        return wasmBinaryFile
    }(Q));
    var ot = [];

    function it(t) {
        var e = ot[t];
        return e || (t >= ot.length && (ot.length = t + 1),
            ot[t] = e = L.get(t)),
            e
    }

    function ExceptionInfo(excPtr) {
        this.excPtr = excPtr,
            this.ptr = excPtr - 16,
            this.set_type = function(t) {
                j[this.ptr + 4 >> 2] = t
            },
            this.get_type = function() {
                return j[this.ptr + 4 >> 2]
            },
            this.set_destructor = function(t) {
                j[this.ptr + 8 >> 2] = t
            },
            this.get_destructor = function() {
                return j[this.ptr + 8 >> 2]
            },
            this.set_refcount = function(t) {
                j[this.ptr >> 2] = t
            },
            this.set_caught = function(t) {
                t = t ? 1 : 0,
                    S[this.ptr + 12 >> 0] = t
            },
            this.get_caught = function() {
                return 0 != S[this.ptr + 12 >> 0]
            },
            this.set_rethrown = function(t) {
                t = t ? 1 : 0,
                    S[this.ptr + 13 >> 0] = t
            },
            this.get_rethrown = function() {
                return 0 != S[this.ptr + 13 >> 0]
            },
            this.init = function(t, e) {
                this.set_type(t),
                    this.set_destructor(e),
                    this.set_refcount(0),
                    this.set_caught(!1),
                    this.set_rethrown(!1)
            },
            this.add_ref = function() {
                var t = j[this.ptr >> 2];
                j[this.ptr >> 2] = t + 1
            },
            this.release_ref = function() {
                var t = j[this.ptr >> 2];
                return j[this.ptr >> 2] = t - 1,
                    1 === t
            }
    }

    function ut(t) {
        switch (t) {
            case 1:
                return 0;
            case 2:
                return 1;
            case 4:
                return 2;
            case 8:
                return 3;
            default:
                throw new TypeError("Unknown type size: " + t)
        }
    }
    var st = void 0;

    function ct(t) {
        for (var e = "", r = t; O[r];)
            e += st[O[r++]];
        return e
    }
    var ft = {},
        lt = {},
        pt = {};

    function dt(t) {
        if (void 0 === t)
            return "_unknown";
        var e = (t = t.replace(/[^a-zA-Z0-9_]/g, "$")).charCodeAt(0);
        return e >= 48 && e <= 57 ? "_" + t : t
    }

    function ht(t, e) {
        return t = dt(t),
            new Function("body", "return function " + t + '() {\n    "use strict";    return body.apply(this, arguments);\n};\n')(e)
    }

    function yt(t, e) {
        var r = ht(e, (function(t) {
            this.name = e,
                this.message = t;
            var r = new Error(t).stack;
            void 0 !== r && (this.stack = this.toString() + "\n" + r.replace(/^Error(:[^\n]*)?\n/, ""))
        }));
        return r.prototype = Object.create(t.prototype),
            r.prototype.constructor = r,
            r.prototype.toString = function() {
                return void 0 === this.message ? this.name : this.name + ": " + this.message
            },
            r
    }
    var mt = void 0;

    function vt(t) {
        throw new mt(t)
    }
    var gt = void 0;

    function wt(t) {
        throw new gt(t)
    }

    function bt(t, e, r) {
        function n(e) {
            var n = r(e);
            n.length !== t.length && wt("Mismatched type converter count");
            for (var o = 0; o < t.length; ++o)
                _t(t[o], n[o])
        }
        t.forEach((function(t) {
            pt[t] = e
        }));
        var o = new Array(e.length),
            i = [],
            a = 0;
        e.forEach((function(t, e) {
                lt.hasOwnProperty(t) ? o[e] = lt[t] : (i.push(t),
                    ft.hasOwnProperty(t) || (ft[t] = []),
                    ft[t].push((function() {
                        o[e] = lt[t],
                            ++a === i.length && n(o)
                    })))
            })),
            0 === i.length && n(o)
    }

    function _t(t, e, r) {
        if (r = r || {},
            !("argPackAdvance" in e))
            throw new TypeError("registerType registeredInstance requires argPackAdvance");
        var n = e.name;
        if (t || vt('type "' + n + '" must have a positive integer typeid pointer'),
            lt.hasOwnProperty(t)) {
            if (r.ignoreDuplicateRegistrations)
                return;
            vt("Cannot register type '" + n + "' twice")
        }
        if (lt[t] = e,
            delete pt[t],
            ft.hasOwnProperty(t)) {
            var o = ft[t];
            delete ft[t],
                o.forEach((function(t) {
                    t()
                }))
        }
    }

    function Ct(t) {
        if (!(this instanceof Rt))
            return !1;
        if (!(t instanceof Rt))
            return !1;
        for (var e = this.$$.ptrType.registeredClass, r = this.$$.ptr, n = t.$$.ptrType.registeredClass, o = t.$$.ptr; e.baseClass;)
            r = e.upcast(r),
            e = e.baseClass;
        for (; n.baseClass;)
            o = n.upcast(o),
            n = n.baseClass;
        return e === n && r === o
    }

    function Tt(t) {
        vt(t.$$.ptrType.registeredClass.name + " instance already deleted")
    }
    var $t = !1;

    function Pt(t) {}

    function At(t) {
        t.count.value -= 1,
            0 === t.count.value && function(t) {
                t.smartPtr ? t.smartPtrType.rawDestructor(t.smartPtr) : t.ptrType.registeredClass.rawDestructor(t.ptr)
            }(t)
    }

    function Dt(t) {
        return "undefined" == typeof FinalizationRegistry ? (Dt = function(t) {
                return t
            },
            t) : ($t = new FinalizationRegistry((function(t) {
                At(t.$$)
            })),
            Dt = function(t) {
                var e = {
                    $$: t.$$
                };
                return $t.register(t, e, t),
                    t
            },
            Pt = function(t) {
                $t.unregister(t)
            },
            Dt(t))
    }

    function Ft() {
        if (this.$$.ptr || Tt(this),
            this.$$.preservePointerOnDelete)
            return this.$$.count.value += 1,
                this;
        var t, e = Dt(Object.create(Object.getPrototypeOf(this), {
            $$: {
                value: (t = this.$$, {
                    count: t.count,
                    deleteScheduled: t.deleteScheduled,
                    preservePointerOnDelete: t.preservePointerOnDelete,
                    ptr: t.ptr,
                    ptrType: t.ptrType,
                    smartPtr: t.smartPtr,
                    smartPtrType: t.smartPtrType
                })
            }
        }));
        return e.$$.count.value += 1,
            e.$$.deleteScheduled = !1,
            e
    }

    function Et() {
        this.$$.ptr || Tt(this),
            this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && vt("Object already scheduled for deletion"),
            Pt(this),
            At(this.$$),
            this.$$.preservePointerOnDelete || (this.$$.smartPtr = void 0,
                this.$$.ptr = void 0)
    }

    function St() {
        return !this.$$.ptr
    }
    var Ot = void 0,
        kt = [];

    function Wt() {
        for (; kt.length;) {
            var t = kt.pop();
            t.$$.deleteScheduled = !1,
                t.delete()
        }
    }

    function jt() {
        return this.$$.ptr || Tt(this),
            this.$$.deleteScheduled && !this.$$.preservePointerOnDelete && vt("Object already scheduled for deletion"),
            kt.push(this),
            1 === kt.length && Ot && Ot(Wt),
            this.$$.deleteScheduled = !0,
            this
    }

    function Rt() {}
    var Mt = {};

    function It(t, e, r) {
        if (void 0 === t[e].overloadTable) {
            var n = t[e];
            t[e] = function() {
                    return t[e].overloadTable.hasOwnProperty(arguments.length) || vt("Function '" + r + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + t[e].overloadTable + ")!"),
                        t[e].overloadTable[arguments.length].apply(this, arguments)
                },
                t[e].overloadTable = [],
                t[e].overloadTable[n.argCount] = n
        }
    }

    function xt(t, e, r) {
        o.hasOwnProperty(t) ? ((void 0 === r || void 0 !== o[t].overloadTable && void 0 !== o[t].overloadTable[r]) && vt("Cannot register public name '" + t + "' twice"),
            It(o, t, t),
            o.hasOwnProperty(r) && vt("Cannot register multiple overloads of a function with the same number of arguments (" + r + ")!"),
            o[t].overloadTable[r] = e) : (o[t] = e,
            void 0 !== r && (o[t].numArguments = r))
    }

    function Ut(t, e, r, n, o, i, a, u) {
        this.name = t,
            this.constructor = e,
            this.instancePrototype = r,
            this.rawDestructor = n,
            this.baseClass = o,
            this.getActualType = i,
            this.upcast = a,
            this.downcast = u,
            this.pureVirtualFunctions = []
    }

    function Ht(t, e, r) {
        for (; e !== r;)
            e.upcast || vt("Expected null or instance of " + r.name + ", got an instance of " + e.name),
            t = e.upcast(t),
            e = e.baseClass;
        return t
    }

    function Yt(t, e) {
        if (null === e)
            return this.isReference && vt("null is not a valid " + this.name),
                0;
        e.$$ || vt('Cannot pass "' + ge(e) + '" as a ' + this.name),
            e.$$.ptr || vt("Cannot pass deleted object as a pointer of type " + this.name);
        var r = e.$$.ptrType.registeredClass;
        return Ht(e.$$.ptr, r, this.registeredClass)
    }

    function Vt(t, e) {
        var r;
        if (null === e)
            return this.isReference && vt("null is not a valid " + this.name),
                this.isSmartPointer ? (r = this.rawConstructor(),
                    null !== t && t.push(this.rawDestructor, r),
                    r) : 0;
        e.$$ || vt('Cannot pass "' + ge(e) + '" as a ' + this.name),
            e.$$.ptr || vt("Cannot pass deleted object as a pointer of type " + this.name),
            !this.isConst && e.$$.ptrType.isConst && vt("Cannot convert argument of type " + (e.$$.smartPtrType ? e.$$.smartPtrType.name : e.$$.ptrType.name) + " to parameter type " + this.name);
        var n = e.$$.ptrType.registeredClass;
        if (r = Ht(e.$$.ptr, n, this.registeredClass),
            this.isSmartPointer)
            switch (void 0 === e.$$.smartPtr && vt("Passing raw pointer to smart pointer is illegal"),
                this.sharingPolicy) {
                case 0:
                    e.$$.smartPtrType === this ? r = e.$$.smartPtr : vt("Cannot convert argument of type " + (e.$$.smartPtrType ? e.$$.smartPtrType.name : e.$$.ptrType.name) + " to parameter type " + this.name);
                    break;
                case 1:
                    r = e.$$.smartPtr;
                    break;
                case 2:
                    if (e.$$.smartPtrType === this)
                        r = e.$$.smartPtr;
                    else {
                        var o = e.clone();
                        r = this.rawShare(r, ve.toHandle((function() {
                                o.delete()
                            }))),
                            null !== t && t.push(this.rawDestructor, r)
                    }
                    break;
                default:
                    vt("Unsupporting sharing policy")
            }
        return r
    }

    function zt(t, e) {
        if (null === e)
            return this.isReference && vt("null is not a valid " + this.name),
                0;
        e.$$ || vt('Cannot pass "' + ge(e) + '" as a ' + this.name),
            e.$$.ptr || vt("Cannot pass deleted object as a pointer of type " + this.name),
            e.$$.ptrType.isConst && vt("Cannot convert argument of type " + e.$$.ptrType.name + " to parameter type " + this.name);
        var r = e.$$.ptrType.registeredClass;
        return Ht(e.$$.ptr, r, this.registeredClass)
    }

    function Bt(t) {
        return this.fromWireType(R[t >> 2])
    }

    function Lt(t) {
        return this.rawGetPointee && (t = this.rawGetPointee(t)),
            t
    }

    function Gt(t) {
        this.rawDestructor && this.rawDestructor(t)
    }

    function Nt(t) {
        null !== t && t.delete()
    }

    function qt(t, e, r) {
        if (e === r)
            return t;
        if (void 0 === r.baseClass)
            return null;
        var n = qt(t, e, r.baseClass);
        return null === n ? null : r.downcast(n)
    }

    function Jt() {
        return Object.keys(Kt).length
    }

    function Xt() {
        var t = [];
        for (var e in Kt)
            Kt.hasOwnProperty(e) && t.push(Kt[e]);
        return t
    }

    function Zt(t) {
        Ot = t,
            kt.length && Ot && Ot(Wt)
    }
    var Kt = {};

    function Qt(t, e) {
        return e = function(t, e) {
                for (void 0 === e && vt("ptr should not be undefined"); t.baseClass;)
                    e = t.upcast(e),
                    t = t.baseClass;
                return e
            }(t, e),
            Kt[e]
    }

    function te(t, e) {
        return e.ptrType && e.ptr || wt("makeClassHandle requires ptr and ptrType"),
            !!e.smartPtrType !== !!e.smartPtr && wt("Both smartPtrType and smartPtr must be specified"),
            e.count = {
                value: 1
            },
            Dt(Object.create(t, {
                $$: {
                    value: e
                }
            }))
    }

    function ee(t) {
        var e = this.getPointee(t);
        if (!e)
            return this.destructor(t),
                null;
        var r = Qt(this.registeredClass, e);
        if (void 0 !== r) {
            if (0 === r.$$.count.value)
                return r.$$.ptr = e,
                    r.$$.smartPtr = t,
                    r.clone();
            var n = r.clone();
            return this.destructor(t),
                n
        }

        function o() {
            return this.isSmartPointer ? te(this.registeredClass.instancePrototype, {
                ptrType: this.pointeeType,
                ptr: e,
                smartPtrType: this,
                smartPtr: t
            }) : te(this.registeredClass.instancePrototype, {
                ptrType: this,
                ptr: t
            })
        }
        var i, a = this.registeredClass.getActualType(e),
            u = Mt[a];
        if (!u)
            return o.call(this);
        i = this.isConst ? u.constPointerType : u.pointerType;
        var s = qt(e, this.registeredClass, i.registeredClass);
        return null === s ? o.call(this) : this.isSmartPointer ? te(i.registeredClass.instancePrototype, {
            ptrType: i,
            ptr: s,
            smartPtrType: this,
            smartPtr: t
        }) : te(i.registeredClass.instancePrototype, {
            ptrType: i,
            ptr: s
        })
    }

    function re(t, e, r, n, o, i, a, u, s, c, f) {
        this.name = t,
            this.registeredClass = e,
            this.isReference = r,
            this.isConst = n,
            this.isSmartPointer = o,
            this.pointeeType = i,
            this.sharingPolicy = a,
            this.rawGetPointee = u,
            this.rawConstructor = s,
            this.rawShare = c,
            this.rawDestructor = f,
            o || void 0 !== e.baseClass ? this.toWireType = Vt : n ? (this.toWireType = Yt,
                this.destructorFunction = null) : (this.toWireType = zt,
                this.destructorFunction = null)
    }

    function ne(t, e, r) {
        o.hasOwnProperty(t) || wt("Replacing nonexistant public symbol"),
            void 0 !== o[t].overloadTable && void 0 !== r ? o[t].overloadTable[r] = e : (o[t] = e,
                o[t].argCount = r)
    }

    function oe(t, e, r) {
        return t.includes("j") ? function(t, e, r) {
            var n = o["dynCall_" + t];
            return r && r.length ? n.apply(null, [e].concat(r)) : n.call(null, e)
        }(t, e, r) : it(e).apply(null, r)
    }

    function ie(t, e) {
        var r, n, o, i = (t = ct(t)).includes("j") ? (r = t,
            n = e,
            o = [],
            function() {
                o.length = arguments.length;
                for (var t = 0; t < arguments.length; t++)
                    o[t] = arguments[t];
                return oe(r, n, o)
            }
        ) : it(e);
        return "function" != typeof i && vt("unknown function pointer with signature " + t + ": " + e),
            i
    }
    var ae = void 0;

    function ue(t) {
        var e = je(t),
            r = ct(e);
        return We(e),
            r
    }

    function se(t, e) {
        var r = [],
            n = {};
        throw e.forEach((function t(e) {
                n[e] || lt[e] || (pt[e] ? pt[e].forEach(t) : (r.push(e),
                    n[e] = !0))
            })),
            new ae(t + ": " + r.map(ue).join([", "]))
    }

    function ce(t, e) {
        for (var r = [], n = 0; n < t; n++)
            r.push(j[(e >> 2) + n]);
        return r
    }

    function fe(t) {
        for (; t.length;) {
            var e = t.pop();
            t.pop()(e)
        }
    }

    function le(t, e, r, n, o) {
        var i = e.length;
        i < 2 && vt("argTypes array size mismatch! Must at least get return value and 'this' types!");
        for (var a = null !== e[1] && null !== r, u = !1, s = 1; s < e.length; ++s)
            if (null !== e[s] && void 0 === e[s].destructorFunction) {
                u = !0;
                break
            }
        var c = "void" !== e[0].name,
            f = "",
            l = "";
        for (s = 0; s < i - 2; ++s)
            f += (0 !== s ? ", " : "") + "arg" + s,
            l += (0 !== s ? ", " : "") + "arg" + s + "Wired";
        var p = "return function " + dt(t) + "(" + f + ") {\nif (arguments.length !== " + (i - 2) + ") {\nthrowBindingError('function " + t + " called with ' + arguments.length + ' arguments, expected " + (i - 2) + " args!');\n}\n";
        u && (p += "var destructors = [];\n");
        var d = u ? "destructors" : "null",
            h = ["throwBindingError", "invoker", "fn", "runDestructors", "retType", "classParam"],
            y = [vt, n, o, fe, e[0], e[1]];
        a && (p += "var thisWired = classParam.toWireType(" + d + ", this);\n");
        for (s = 0; s < i - 2; ++s)
            p += "var arg" + s + "Wired = argType" + s + ".toWireType(" + d + ", arg" + s + "); // " + e[s + 2].name + "\n",
            h.push("argType" + s),
            y.push(e[s + 2]);
        if (a && (l = "thisWired" + (l.length > 0 ? ", " : "") + l),
            p += (c ? "var rv = " : "") + "invoker(fn" + (l.length > 0 ? ", " : "") + l + ");\n",
            u)
            p += "runDestructors(destructors);\n";
        else
            for (s = a ? 1 : 2; s < e.length; ++s) {
                var m = 1 === s ? "thisWired" : "arg" + (s - 2) + "Wired";
                null !== e[s].destructorFunction && (p += m + "_dtor(" + m + "); // " + e[s].name + "\n",
                    h.push(m + "_dtor"),
                    y.push(e[s].destructorFunction))
            }
        return c && (p += "var ret = retType.fromWireType(rv);\nreturn ret;\n"),
            p += "}\n",
            h.push(p),
            function(t, e) {
                if (!(t instanceof Function))
                    throw new TypeError("new_ called with constructor type " + typeof t + " which is not a function");
                var r = ht(t.name || "unknownFunctionName", (function() {}));
                r.prototype = t.prototype;
                var n = new r,
                    o = t.apply(n, e);
                return o instanceof Object ? o : n
            }(Function, h).apply(null, y)
    }
    var pe = [],
        de = [{}, {
            value: void 0
        }, {
            value: null
        }, {
            value: !0
        }, {
            value: !1
        }];

    function he(t) {
        t > 4 && 0 == --de[t].refcount && (de[t] = void 0,
            pe.push(t))
    }

    function ye() {
        for (var t = 0, e = 5; e < de.length; ++e)
            void 0 !== de[e] && ++t;
        return t
    }

    function me() {
        for (var t = 5; t < de.length; ++t)
            if (void 0 !== de[t])
                return de[t];
        return null
    }
    var ve = {
        toValue: function(t) {
            return t || vt("Cannot use deleted val. handle = " + t),
                de[t].value
        },
        toHandle: function(t) {
            switch (t) {
                case void 0:
                    return 1;
                case null:
                    return 2;
                case !0:
                    return 3;
                case !1:
                    return 4;
                default:
                    var e = pe.length ? pe.pop() : de.length;
                    return de[e] = {
                            refcount: 1,
                            value: t
                        },
                        e
            }
        }
    };

    function ge(t) {
        if (null === t)
            return "null";
        var e = typeof t;
        return "object" === e || "array" === e || "function" === e ? t.toString() : "" + t
    }

    function we(t, e) {
        switch (e) {
            case 2:
                return function(t) {
                    return this.fromWireType(M[t >> 2])
                };
            case 3:
                return function(t) {
                    return this.fromWireType(I[t >> 3])
                };
            default:
                throw new TypeError("Unknown float type: " + t)
        }
    }

    function be(t, e, r) {
        switch (e) {
            case 0:
                return r ? function(t) {
                        return S[t]
                    } :
                    function(t) {
                        return O[t]
                    };
            case 1:
                return r ? function(t) {
                        return k[t >> 1]
                    } :
                    function(t) {
                        return W[t >> 1]
                    };
            case 2:
                return r ? function(t) {
                        return j[t >> 2]
                    } :
                    function(t) {
                        return R[t >> 2]
                    };
            default:
                throw new TypeError("Unknown integer type: " + t)
        }
    }
    var Te = {
        mappings: {},
        buffers: [null, [],
            []
        ],
        printChar: function(t, e) {
            var r = Te.buffers[t];
            0 === e || 10 === e ? ((1 === t ? v : g)(UTF8ArrayToString(r, 0)),
                r.length = 0) : r.push(e)
        },
        varargs: void 0,
        get: function() {
            return Te.varargs += 4,
                j[Te.varargs - 4 >> 2]
        },
        getStr: function(t) {
            return UTF8ToString(t)
        },
        get64: function(t, e) {
            return t
        }
    };

    function $e(t) {
        return t % 4 == 0 && (t % 100 != 0 || t % 400 == 0)
    }

    function Pe(t, e) {
        for (var r = 0, n = 0; n <= e; r += t[n++])
        ;
        return r
    }
    var Ae = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        De = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    function Fe(t, e) {
        for (var r = new Date(t.getTime()); e > 0;) {
            var n = $e(r.getFullYear()),
                o = r.getMonth(),
                i = (n ? Ae : De)[o];
            if (!(e > i - r.getDate()))
                return r.setDate(r.getDate() + e),
                    r;
            e -= i - r.getDate() + 1,
                r.setDate(1),
                o < 11 ? r.setMonth(o + 1) : (r.setMonth(0),
                    r.setFullYear(r.getFullYear() + 1))
        }
        return r
    }

    for (var t = new Array(256), e = 0; e < 256; ++e)
        t[e] = String.fromCharCode(e);
    st = t

    mt = o.BindingError = yt(Error, "BindingError"),
    gt = o.InternalError = yt(Error, "InternalError"),
    Rt.prototype.isAliasOf = Ct,
    Rt.prototype.clone = Ft,
    Rt.prototype.delete = Et,
    Rt.prototype.isDeleted = St,
    Rt.prototype.deleteLater = jt,
    re.prototype.getPointee = Lt,
    re.prototype.destructor = Gt,
    re.prototype.argPackAdvance = 8,
    re.prototype.readValueFromPointer = Bt,
    re.prototype.deleteObject = Nt,
    re.prototype.fromWireType = ee,
    o.getInheritedInstanceCount = Jt,
    o.getLiveInheritedInstances = Xt,
    o.flushPendingDeletes = Wt,
    o.setDelayFunction = Zt,
    ae = o.UnboundTypeError = yt(Error, "UnboundTypeError"),
    o.count_emval_handles = ye,
    o.get_first_emval = me;
    var Se, import_table_impl = {
            d: function(t, e, r, n) {
                abort("Assertion failed: " + UTF8ToString(t) + ", at: " + [e ? UTF8ToString(e) : "unknown filename", r, n ? UTF8ToString(n) : "unknown function"])
            },
            g: function(t) {
                return ke(t + 16) + 16
            },
            f: function(t, e, r) {
                throw new ExceptionInfo(t).init(e, r),t,t
            },
            p: function(t, e, r, n, o) {},
            y: function(t, e, r, n, o) {
                var i = ut(r);
                _t(t, {
                    name: e = ct(e),
                    fromWireType: function(t) {
                        return !!t
                    },
                    toWireType: function(t, e) {
                        return e ? n : o
                    },
                    argPackAdvance: 8,
                    readValueFromPointer: function(t) {
                        var n;
                        if (1 === r)
                            n = S;
                        else if (2 === r)
                            n = k;
                        else {
                            if (4 !== r)
                                throw new TypeError("Unknown boolean type size: " + e);
                            n = j
                        }
                        return this.fromWireType(n[t >> i])
                    },
                    destructorFunction: null
                })
            },
            A: function(t, e, r, n, o, i, a, u, s, c, f, l, p) {
                f = ct(f),
                    i = ie(o, i),
                    u && (u = ie(a, u)),
                    c && (c = ie(s, c)),
                    p = ie(l, p);
                var d = dt(f);
                xt(d, (function() {
                        se("Cannot construct " + f + " due to unbound types", [n])
                    })),
                    bt([t, e, r], n ? [n] : [], (function(e) {
                        var r, o;
                        e = e[0],
                            o = n ? (r = e.registeredClass).instancePrototype : Rt.prototype;
                        var a = ht(d, (function() {
                                if (Object.getPrototypeOf(this) !== s)
                                    throw new mt("Use 'new' to construct " + f);
                                if (void 0 === l.constructor_body)
                                    throw new mt(f + " has no accessible constructor");
                                var t = l.constructor_body[arguments.length];
                                if (void 0 === t)
                                    throw new mt("Tried to invoke ctor of " + f + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(l.constructor_body).toString() + ") parameters instead!");
                                return t.apply(this, arguments)
                            })),
                            s = Object.create(o, {
                                constructor: {
                                    value: a
                                }
                            });
                        a.prototype = s;
                        var l = new Ut(f, a, s, p, r, i, u, c),
                            h = new re(f, l, !0, !1, !1),
                            y = new re(f + "*", l, !1, !1, !1),
                            m = new re(f + " const*", l, !1, !0, !1);
                        return Mt[t] = {
                                pointerType: y,
                                constPointerType: m
                            },
                            ne(d, a),
                            [h, y, m]
                    }))
            },
            w: function(t, e, r, n, o, i) {
                T(e > 0);
                var a = ce(e, r);
                o = ie(n, o),
                    bt([], [t], (function(t) {
                        var r = "constructor " + (t = t[0]).name;
                        if (void 0 === t.registeredClass.constructor_body && (t.registeredClass.constructor_body = []),
                            void 0 !== t.registeredClass.constructor_body[e - 1])
                            throw new mt("Cannot register multiple constructors with identical number of parameters (" + (e - 1) + ") for class '" + t.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
                        return t.registeredClass.constructor_body[e - 1] = function() {
                                se("Cannot construct " + t.name + " due to unbound types", a)
                            },
                            bt([], a, (function(n) {
                                return n.splice(1, 0, null),
                                    t.registeredClass.constructor_body[e - 1] = le(r, n, null, o, i),
                                    []
                            })),
                            []
                    }))
            },
            c: function(t, e, r, n, o, i, a, u) {
                var s = ce(r, n);
                e = ct(e),
                    i = ie(o, i),
                    bt([], [t], (function(t) {
                        var n = (t = t[0]).name + "." + e;

                        function o() {
                            se("Cannot call " + n + " due to unbound types", s)
                        }
                        e.startsWith("@@") && (e = Symbol[e.substring(2)]),
                            u && t.registeredClass.pureVirtualFunctions.push(e);
                        var c = t.registeredClass.instancePrototype,
                            f = c[e];
                        return void 0 === f || void 0 === f.overloadTable && f.className !== t.name && f.argCount === r - 2 ? (o.argCount = r - 2,
                                o.className = t.name,
                                c[e] = o) : (It(c, e, n),
                                c[e].overloadTable[r - 2] = o),
                            bt([], s, (function(o) {
                                var u = le(n, o, t, i, a);
                                return void 0 === c[e].overloadTable ? (u.argCount = r - 2,
                                        c[e] = u) : c[e].overloadTable[r - 2] = u,
                                    []
                            })),
                            []
                    }))
            },
            x: function(t, e) {
                _t(t, {
                    name: e = ct(e),
                    fromWireType: function(t) {
                        var e = ve.toValue(t);
                        return he(t),
                            e
                    },
                    toWireType: function(t, e) {
                        return ve.toHandle(e)
                    },
                    argPackAdvance: 8,
                    readValueFromPointer: Bt,
                    destructorFunction: null
                })
            },
            j: function(t, e, r) {
                var n = ut(r);
                _t(t, {
                    name: e = ct(e),
                    fromWireType: function(t) {
                        return t
                    },
                    toWireType: function(t, e) {
                        if ("number" != typeof e && "boolean" != typeof e)
                            throw new TypeError('Cannot convert "' + ge(e) + '" to ' + this.name);
                        return e
                    },
                    argPackAdvance: 8,
                    readValueFromPointer: we(e, n),
                    destructorFunction: null
                })
            },
            l: function(t, e, r, n, o, i) {

                var a = ce(e, r);
                t = ct(t),
                    o = ie(n, o),
                    xt(t, (function() {
                        se("Cannot call " + t + " due to unbound types", a)
                    }), e - 1),
                    bt([], a, (function(r) {
                        var n = [r[0], null].concat(r.slice(1));
                        return ne(t, le(t, n, null, o, i), e - 1),
                            []
                    }))
            },
            b: function(t, e, r, n, o) {
                e = ct(e),
                    -1 === o && (o = 4294967295);
                var i = ut(r),
                    a = function(t) {
                        return t
                    };
                if (0 === n) {
                    var u = 32 - 8 * r;
                    a = function(t) {
                        return t << u >>> u
                    }
                }
                var s = e.includes("unsigned");
                _t(t, {
                    name: e,
                    fromWireType: a,
                    toWireType: function(t, r) {
                        if ("number" != typeof r && "boolean" != typeof r)
                            throw new TypeError('Cannot convert "' + ge(r) + '" to ' + this.name);
                        if (r < n || r > o)
                            throw new TypeError('Passing a number "' + ge(r) + '" from JS side to C/C++ side to an argument of type "' + e + '", which is outside the valid range [' + n + ", " + o + "]!");
                        return s ? r >>> 0 : 0 | r
                    },
                    argPackAdvance: 8,
                    readValueFromPointer: be(e, i, 0 !== n),
                    destructorFunction: null
                })
            },
            a: function(t, e, r) {
                var n = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][e];

                function o(t) {
                    var e = R,
                        r = e[t >>= 2],
                        o = e[t + 1];
                    return new n(E, o, r)
                }
                _t(t, {
                    name: r = ct(r),
                    fromWireType: o,
                    argPackAdvance: 8,
                    readValueFromPointer: o
                }, {
                    ignoreDuplicateRegistrations: !0
                })
            },
            k: function(t, e) {
                var r = "std::string" === (e = ct(e));
                _t(t, {
                    name: e,
                    fromWireType: function(t) {
                        var e, n = R[t >> 2];
                        if (r)
                            for (var o = t + 4, i = 0; i <= n; ++i) {
                                var a = t + 4 + i;
                                if (i == n || 0 == O[a]) {
                                    var u = UTF8ToString(o, a - o);
                                    void 0 === e ? e = u : (e += String.fromCharCode(0),
                                            e += u),
                                        o = a + 1
                                }
                            }
                        else {
                            var s = new Array(n);
                            for (i = 0; i < n; ++i)
                                s[i] = String.fromCharCode(O[t + 4 + i]);
                            e = s.join("")
                        }
                        return We(t),
                            e
                    },
                    toWireType: function(t, e) {
                        e instanceof ArrayBuffer && (e = new Uint8Array(e));
                        var n = "string" == typeof e;
                        n || e instanceof Uint8Array || e instanceof Uint8ClampedArray || e instanceof Int8Array || vt("Cannot pass non-string to std::string");
                        var o = (r && n ? function() {
                                    return UTF8CharCount(e)
                                } :
                                function() {
                                    return e.length
                                }
                            )(),
                            i = ke(4 + o + 1);
                        if (R[i >> 2] = o,
                            r && n)
                            stringToUTF8Array(e, O, i + 4, o + 1);
                        else if (n)
                            for (var a = 0; a < o; ++a) {
                                var u = e.charCodeAt(a);
                                u > 255 && (We(i),
                                        vt("String has UTF-16 code units that do not fit in 8 bits")),
                                    O[i + 4 + a] = u
                            }
                        else
                            for (a = 0; a < o; ++a)
                                O[i + 4 + a] = e[a];
                        return null !== t && t.push(We, i),
                            i
                    },
                    argPackAdvance: 8,
                    readValueFromPointer: Bt,
                    destructorFunction: function(t) {
                        We(t)
                    }
                })
            },
            e: function(t, e, r) {
                var n, o, i, a, u;
                r = ct(r),
                    2 === e ? (n = UTF16ArrayToString,
                        o = H,
                        a = Y,
                        i = function() {
                            return W
                        },
                        u = 1) : 4 === e && (n = V,
                        o = z,
                        a = B,
                        i = function() {
                            return R
                        },
                        u = 2),
                    _t(t, {
                        name: r,
                        fromWireType: function(t) {
                            for (var r, o = R[t >> 2], a = i(), s = t + 4, c = 0; c <= o; ++c) {
                                var f = t + 4 + c * e;
                                if (c == o || 0 == a[f >> u]) {
                                    var l = n(s, f - s);
                                    void 0 === r ? r = l : (r += String.fromCharCode(0),
                                            r += l),
                                        s = f + e
                                }
                            }
                            return We(t),
                                r
                        },
                        toWireType: function(t, n) {
                            "string" != typeof n && vt("Cannot pass non-string to C++ string type " + r);
                            var i = a(n),
                                s = ke(4 + i + e);
                            return R[s >> 2] = i >> u,
                                o(n, s + 4, i + e),
                                null !== t && t.push(We, s),
                                s
                        },
                        argPackAdvance: 8,
                        readValueFromPointer: Bt,
                        destructorFunction: function(t) {
                            We(t)
                        }
                    })
            },
            z: function(t, e) {
                _t(t, {
                    isVoid: !0,
                    name: e = ct(e),
                    argPackAdvance: 0,
                    fromWireType: function() {},
                    toWireType: function(t, e) {}
                })
            },
            m: he,
            n: function(t) {
                t > 4 && (de[t].refcount += 1)
            },
            o: function(t, e) {
                var r, n, o;
                n = "_emval_take_value",
                    void 0 === (o = lt[r = t]) && vt(n + " has unknown type " + ue(r));
                var i = (t = o).readValueFromPointer(e);
                return ve.toHandle(i)
            },
            h: function() {
                abort("")
            },
            r: function(t, e, r) {
                O.copyWithin(t, e, e + r)
            },
            s: function(t) {
                O.length,
                    abort("OOM")
            },
            u: function(t, e) {},
            v: function(t, e) {},
            i: function(t, e, r, n) {
                for (var o = 0, i = 0; i < r; i++) {
                    var a = j[e >> 2],
                        u = j[e + 4 >> 2];
                    e += 8;
                    for (var s = 0; s < u; s++)
                        Te.printChar(t, O[a + s]);
                    o += u
                }
                return j[n >> 2] = o,
                    0
            },
            q: function(t) {
                t
            },
            t: function(t, e, r, n) {
                return Ee(t, e, r, n)
            }
        },
        ke = (function() {
                var import_table = {
                    a: import_table_impl
                };

                function updateGlobalBufferAndViews(t, e) {
                    var r, n, exports = t.exports;
                    o.asm = exports;
                    b = o.asm.B;
                    r = b.buffer
                    E = r
                    o.HEAP8 = S = new Int8Array(r),
                    o.HEAP16 = k = new Int16Array(r),
                    o.HEAP32 = j = new Int32Array(r),
                    o.HEAPU8 = O = new Uint8Array(r),
                    o.HEAPU16 = W = new Uint16Array(r),
                    o.HEAPU32 = R = new Uint32Array(r),
                    o.HEAPF32 = M = new Float32Array(r),
                    o.HEAPF64 = I = new Float64Array(r),
                    L = o.asm.D
                    n = o.asm.C
                    N.unshift(n),
                        function(t) {
                            if (J--,
                                o.monitorRunDependencies && o.monitorRunDependencies(J),
                                0 == J && (null !== X && (clearInterval(X),
                                        X = null),
                                    Z)) {
                                var e = Z;
                                Z = null,
                                    e()
                            }
                        }()
                }

                function load_wasm(t) {
                    updateGlobalBufferAndViews(t.instance)
                }

                function getBinaryPromise(e) {
                    return function() {
                        if (!w) {
                            if (readSync)
                                return new Promise((function(t, e) {
                                    readSync(Q, (function(e) {
                                        t(new Uint8Array(e))
                                    }), e)
                                }))
                        }
                        return Promise.resolve().then((function() {
                            return getBinary(Q)
                        }))
                    }().then((function(e) {
                        return WebAssembly.instantiate(e, import_table)
                    })).then((function(t) {
                        return t
                    })).then(e, (function(t) {
                        g("failed to asynchronously prepare wasm: " + t,Q),
                            abort(t)
                    }))
                }
                if (J++,
                    o.monitorRunDependencies && o.monitorRunDependencies(J),
                    o.instantiateWasm)
                    try {
                        return o.instantiateWasm(import_table, updateGlobalBufferAndViews)
                    } catch (t) {
                        return g("Module.instantiateWasm callback failed with error: " + t),
                            !1
                    }
                w || "function" != typeof WebAssembly.instantiate || isDataURI(Q) || isFileURI(Q) || getBinaryPromise(load_wasm)
            }(),
            o.___wasm_call_ctors = function() {
                return (o.___wasm_call_ctors = o.asm.C).apply(null, arguments)
            },
            o._malloc = function() {
                return (ke = o._malloc = o.asm.E).apply(null, arguments)
            }
        ),
        We = o._free = function() {
            return (We = o._free = o.asm.F).apply(null, arguments)
        },
        je = o.___getTypeName = function() {
            return (je = o.___getTypeName = o.asm.G).apply(null, arguments)
        };
    o.___embind_register_native_and_builtin_types = function() {
            return (o.___embind_register_native_and_builtin_types = o.asm.H).apply(null, arguments)
        },
        o.dynCall_jiji = function() {
            return (o.dynCall_jiji = o.asm.I).apply(null, arguments)
        },
        o.dynCall_iiiiij = function() {
            return (o.dynCall_iiiiij = o.asm.J).apply(null, arguments)
        },
        o.dynCall_iiiiijj = function() {
            return (o.dynCall_iiiiijj = o.asm.K).apply(null, arguments)
        },
        o.dynCall_iiiiiijj = function() {
            return (o.dynCall_iiiiiijj = o.asm.L).apply(null, arguments)
        },
        o.dynCall_viijii = function() {
            return (o.dynCall_viijii = o.asm.M).apply(null, arguments)
        };

    function ExitStatus(t) {
        this.name = "ExitStatus",
            this.message = "Program terminated with exit(" + t + ")",
            this.status = t
    }

    function doRun(t) {
        function postRun() {
            Se || (Se = !0,o.calledRun = !0,C || (!0,
                    callRuntimeCallbacks(N),
                    o.onRuntimeInitialized && o.onRuntimeInitialized(),
                    function() {
                        if (o.postRun)
                            for ("function" == typeof o.postRun && (o.postRun = [o.postRun]); o.postRun.length;)
                                t = o.postRun.shift(),
                                q.unshift(t);
                        var t;
                        callRuntimeCallbacks(q)
                    }()))
        }
        t = t || l
        J > 0 || (! function preRun() {
                    if (o.preRun)
                        for ("function" == typeof o.preRun && (o.preRun = [o.preRun]); o.preRun.length;)
                            t = o.preRun.shift(),
                            G.unshift(t);
                    var t;
                    callRuntimeCallbacks(G)
                }(),
                J > 0 || (o.setStatus ? (o.setStatus("Running..."),
                    setTimeout((function() {
                        setTimeout((function() {
                                o.setStatus("")
                            }), 1),
                            postRun()
                    }), 1)) : postRun()))
    }
    if (Z = function t() {
            Se || doRun(),
                Se || (Z = t)
        },
        o.run = doRun,
        o.preInit)
        for ("function" == typeof o.preInit && (o.preInit = [o.preInit]); o.preInit.length > 0;)
            o.preInit.pop()();
    doRun();
    return o;
})

function instantiateRuntime(){
    return new Promise((resolve, reject) => {
        var fpRuntime = AudioFingerprintRuntime()
        var monitor = setInterval(() => {
            if (typeof fpRuntime.ExtractQueryFP == "function")
                clearInterval(monitor) || resolve(fpRuntime)
        })
    })
}

function GenerateFP(floatArray) {
    let PCMBuffer = Float32Array.from(floatArray)

    return instantiateRuntime().then((fpRuntime) => {

        let fp_vector = fpRuntime.ExtractQueryFP(PCMBuffer.buffer)
        let result_buf = new Uint8Array(fp_vector.size());
        for (let t = 0; t < fp_vector.size(); t++)
            result_buf[t] = fp_vector.get(t);
        return nicoB64.encode(result_buf)
    });
}

return {GenerateFP:GenerateFP,WASM_BINARY:WASM_BINARY};
})();


/* ===== 对外 API / 热更新钩子 ===== */
var nicoTeardown = [];
function nicoOnTeardown(fn){ if(typeof fn === "function") nicoTeardown.push(fn); }
var nicoDestroyed = false;
var nicoHookMap = {};
var nicoAPI = {
    version: "1.88.68",
    panelId: PANEL_ID,
    cssId: CSS_ID,
    panel: panel,
    destroy: function(){ return nicoDestroy(); },
    on: function(name, fn){
        name = String(name || "");
        if(!name || typeof fn !== "function") return function(){};
        (nicoHookMap[name] = nicoHookMap[name] || []).push(fn);
        return function(){ var a = nicoHookMap[name] || []; var i = a.indexOf(fn); if(i >= 0) a.splice(i, 1); };
    },
    emit: function(name, payload){
        var a = nicoHookMap[String(name || "")] || [], i;
        for(i = 0; i < a.length; i++){ try{ a[i](payload); }catch(e){} }
    },
    search: function(q, tab){
        try{
            if(q && sIn) sIn.value = q;
            if(tab === "song" || tab === "pl") nicoSrchTab = tab;
            nicoNeSearchRun();
        }catch(e){}
    },
    collapse: function(){ try{ nicoNeCollapse(true); }catch(e){} },
    localPing: function(){ return nicoLocalReset().then(function(ok){ nicoShowToast(ok ? "本地解灰引擎已连接" : "本地解灰引擎未启动"); return ok; }); },
    play: function(){ try{ pPlay(); }catch(e){} },
    pause: function(){ try{ au.pause(); uIcon(false); }catch(e){} },
    setCssVars: function(obj){
        try{
            var el = document.getElementById(CSS_ID) || document.documentElement;
            for(var k in obj){
                if(!obj.hasOwnProperty(k)) continue;
                el.style.setProperty(k.indexOf("--") === 0 ? k : ("--" + k), String(obj[k]));
            }
        }catch(e){}
    }
};
function nicoDestroy(){
    if(nicoDestroyed) return true;
    nicoDestroyed = true;
    var i;
    for(i = nicoTeardown.length - 1; i >= 0; i--){ try{ nicoTeardown[i](); }catch(e){} }
    nicoTeardown.length = 0;
    try{ if(nicoKaTimer){ clearInterval(nicoKaTimer); nicoKaTimer = null; } }catch(e){}
    try{ if(nicoKA){ nicoKA.onended = null; nicoKA.pause(); nicoKA.removeAttribute("src"); try{ nicoKA.load(); }catch(e){} } }catch(e){}
    try{ if(window.__nico_ka_audio) window.__nico_ka_audio = null; }catch(e){}
    try{ if(nicoKaOsc){ nicoKaOsc.stop(); } }catch(e){}
    try{ if(nicoKaCtx && nicoKaCtx.state !== "closed"){ nicoKaCtx.close(); } }catch(e){}
    try{ if(au){ au.onended = null; au.pause(); au.removeAttribute("src"); try{ au.load(); }catch(e){} } }catch(e){}
    try{
        document.removeEventListener("touchstart", handlers.ts);
        document.removeEventListener("touchmove", handlers.tm);
        document.removeEventListener("mousedown", handlers.md);
        document.removeEventListener("mousemove", handlers.mm);
        document.removeEventListener("mouseup", handlers.mu);
        if(document._nicoDrawPanelHandlers === handlers) document._nicoDrawPanelHandlers = null;
    }catch(e){}
    try{ if(document._nicoVisHandler){ document.removeEventListener("visibilitychange", document._nicoVisHandler); document._nicoVisHandler = null; } }catch(e){}
    try{ var st = document.getElementById(CSS_ID); if(st && st.parentNode) st.parentNode.removeChild(st); }catch(e){}
    try{
        if(panel){
            panel.removeAttribute("id");
            if(panel.parentNode) panel.parentNode.removeChild(panel);
        }
    }catch(e){}
    try{ document.documentElement.classList.remove("nico-panel-open"); }catch(e){}
    try{ if(window.__nicoPanelHost === nicoAPI){ window.__nicoPanelHost = null; } }catch(e){}
    try{ if(window.nicoDrawPanel === nicoAPI){ window.nicoDrawPanel = null; } }catch(e){}
    try{ if(window.__nicoLyrTick){ clearTimeout(window.__nicoLyrTick); window.__nicoLyrTick = 0; } }catch(e){}
    try{ if(window.__nicoLyrHealT){ clearInterval(window.__nicoLyrHealT); window.__nicoLyrHealT = 0; } }catch(e){}
    try{ if(typeof nicoGuardT !== "undefined" && nicoGuardT){ clearTimeout(nicoGuardT); nicoGuardT = 0; } }catch(e){}
    try{ if(typeof nicoPlayRetryT !== "undefined" && nicoPlayRetryT){ clearTimeout(nicoPlayRetryT); nicoPlayRetryT = null; } }catch(e){}
    try{ if(typeof nicoCloudTimer !== "undefined" && nicoCloudTimer){ clearTimeout(nicoCloudTimer); nicoCloudTimer = null; } }catch(e){}
    try{ nicoLyrRafTok++; nicoLyrRafOn = false; }catch(e){}
    try{ if(typeof nicoStopMarq === "function") nicoStopMarq(); }catch(e){}
    try{
        var _tb = document.getElementById("nico-lyr-tb");
        if(_tb && _tb.parentNode) _tb.parentNode.removeChild(_tb);
        var _th = document.getElementById("top-settings-holder");
        if(_th){ _th.classList.remove("nico-lyr-tb-on"); _th.classList.remove("nico-lyr-tb-icons-off"); }
        _th = null;
    }catch(e){}
    try{ console.log("[Nico-Draw-Panel] 旧实例已销毁，可安全重建"); }catch(e){}
    return true;
}
nicoOnTeardown(function(){ try{ if(nicoKaTimer){ clearInterval(nicoKaTimer); nicoKaTimer = null; } }catch(e){} });
window.nicoDrawPanel = nicoAPI;
window.__nicoPanelHost = nicoAPI;

/* ===== 装扮备份 / 恢复（控制台可用，不影响界面） =====
   浏览器换地址、清站点数据、换设备都会导致本地的资料与相册读不到。
   在控制台执行 nicoBackup.export() 导出成 json，到新环境执行 nicoBackup.import() 选这个文件即可搬过去。 */
try{
    var nicoBK_LS = ['nico-prof-v171','nico-quick-v171','nico-gal-order-v190','nico-galava-v180','nico-galname-v180','nico-playlist','nico-favs','nico-keepalive','nico-volume'];
    function nicoBKOpen(){
        return new Promise(function(res, rej){
            var r = window.indexedDB.open('nicoDrawPanel', 5);
            r.onsuccess = function(){ res(r.result); };
            r.onerror = function(){ rej(r.error); };
        });
    }
    function nicoBKStore(db, name, mode){
        return new Promise(function(res, rej){
            var out = { keys: [], vals: [] };
            try{
                var tx = db.transaction(name, mode);
                var os2 = tx.objectStore(name);
                var kq = os2.getAllKeys(), vq = os2.getAll();
                tx.oncomplete = function(){ out.keys = kq.result || []; out.vals = vq.result || []; res(out); };
                tx.onerror = function(){ rej(tx.error); };
            }catch(e){ rej(e); }
        });
    }
    window.nicoBackup = {
        export: function(){
            var dump = { app: 'nicoDrawPanel', v: 1, at: new Date().toISOString(), origin: location.origin, ls: {}, idb: {} };
            for(var i = 0; i < nicoBK_LS.length; i++){
                var k = nicoBK_LS[i];
                try{ var v = localStorage.getItem(k); if(v !== null) dump.ls[k] = v; }catch(e){}
            }
            return nicoBKOpen().then(function(db){
                var names = ['images','gallery','profile','playlists'];
                return names.reduce(function(chain, nm){
                    return chain.then(function(){
                        return nicoBKStore(db, nm, 'readonly').then(function(r){
                            dump.idb[nm] = r.vals.map(function(val, idx){ return { k: r.keys[idx], v: val }; });
                        }).catch(function(){ dump.idb[nm] = []; });
                    });
                }, Promise.resolve());
            }).then(function(){
                var blob = new Blob([JSON.stringify(dump)], { type: 'application/json' });
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'nico-backup-' + dump.at.slice(0, 10) + '.json';
                document.body.appendChild(a);
                a.click();
                setTimeout(function(){ try{ URL.revokeObjectURL(a.href); a.remove(); }catch(e){} }, 4000);
                console.log('[Nico-Draw-Panel] 装扮已导出', dump);
                return dump;
            });
        },
        import: function(){
            var inp = document.createElement('input');
            inp.type = 'file';
            inp.accept = '.json,application/json';
            inp.style.display = 'none';
            document.body.appendChild(inp);
            inp.onchange = function(){
                var f = inp.files && inp.files[0];
                if(!f){ inp.remove(); return; }
                var rd = new FileReader();
                rd.onload = function(){
                    var dump = null;
                    try{ dump = JSON.parse(String(rd.result || '{}')); }catch(e){ alert('这个文件不是装扮备份'); inp.remove(); return; }
                    if(!dump || dump.app !== 'nicoDrawPanel' || !dump.idb){ alert('这个文件不是装扮备份'); inp.remove(); return; }
                    var ks = Object.keys(dump.ls || {});
                    for(var i = 0; i < ks.length; i++){ try{ localStorage.setItem(ks[i], dump.ls[ks[i]]); }catch(e){} }
                    try{ localStorage.setItem('nico-reset-171', '1'); }catch(e){}
                    nicoBKOpen().then(function(db){
                        var names = Object.keys(dump.idb);
                        return names.reduce(function(chain, nm){
                            return chain.then(function(){
                                return new Promise(function(res){
                                    try{
                                        var tx = db.transaction(nm, 'readwrite');
                                        var os3 = tx.objectStore(nm);
                                        os3.clear();
                                        var arr = dump.idb[nm] || [];
                                        for(var j = 0; j < arr.length; j++){
                                            try{ os3.put(arr[j].v, arr[j].k); }catch(e){}
                                        }
                                        tx.oncomplete = function(){ res(); };
                                        tx.onerror = function(){ res(); };
                                        tx.onabort = function(){ res(); };
                                    }catch(e){ res(); }
                                });
                            });
                        }, Promise.resolve());
                    }).then(function(){
                        console.log('[Nico-Draw-Panel] 装扮已恢复，刷新页面即可看到');
                        alert('装扮已恢复，刷新页面就能看到');
                        inp.remove();
                    }).catch(function(err){
                        console.warn('[Nico-Draw-Panel] 恢复失败', err);
                        alert('恢复失败：' + ((err && err.message) || err));
                        inp.remove();
                    });
                };
                rd.readAsText(f);
            };
            inp.click();
        },
        info: function(){
            var o2 = { origin: location.origin };
            for(var i = 0; i < nicoBK_LS.length; i++){
                try{ var v = localStorage.getItem(nicoBK_LS[i]); if(v !== null) o2[nicoBK_LS[i]] = String(v).length + ' 字符'; }catch(e){}
            }
            return nicoBKOpen().then(function(db){
                var names = ['images','gallery','profile','playlists'];
                return names.reduce(function(chain, nm){
                    return chain.then(function(){
                        return nicoBKStore(db, nm, 'readonly').then(function(r){ o2[nm] = r.keys.length + ' 条'; }).catch(function(){ o2[nm] = '读取失败'; });
                    });
                }, Promise.resolve());
            }).then(function(){ console.log('[Nico-Draw-Panel] 本地存档情况', o2); return o2; });
        }
    };
}catch(e){}
try{ nicoAPI.emit("ready", nicoAPI); }catch(e){}
return nicoAPI;
})();

/* ===== 装扮云存档：把资料/头像/快拍/相册/歌单/收藏存到酒馆服务器 =====
   服务端插件 nico-cloud-server.js 装好后（详见该文件开头说明），这里会自动生效：
   进面板时若本地是空的，就自动从服务器读回；改动后自动回传。
   没装服务端插件也不会报错，照旧只用本地存档。
   控制台：nicoCloud.status() / push() / pull() / on() / off() */
var NICO_CLOUD_BASE = '/api/plugins/nicoDrawPanel';
var NICO_CLOUD_LS = ['nico-prof-v171','nico-quick-v171','nico-gal-order-v190','nico-galava-v180','nico-galname-v180','nico-playlist','nico-favs','nico-keepalive','nico-volume'];
var nicoCloudOn = true;
try{ var _ncv = localStorage.getItem('nico-cloud'); if(_ncv !== null) nicoCloudOn = (_ncv === '1'); }catch(e){}
var nicoCloudAvail = false, nicoCloudBusy = false, nicoCloudTimer = null, nicoCloudLastAt = 0;

function nicoCloudReq(p, opt){
    var o = opt || {};
    o.credentials = 'same-origin';
    o.cache = 'no-store';
    return fetch(NICO_CLOUD_BASE + p, o);
}
function nicoCloudDbOpen(){
    return new Promise(function(res, rej){
        try{
            var r = window.indexedDB.open('nicoDrawPanel', 5);
            r.onsuccess = function(){ res(r.result); };
            r.onerror = function(){ rej(r.error); };
        }catch(e){ rej(e); }
    });
}
function nicoCloudDbRead(db, name){
    return new Promise(function(res, rej){
        try{
            var tx = db.transaction(name, 'readonly');
            var os4 = tx.objectStore(name);
            var kq = os4.getAllKeys(), vq = os4.getAll();
            tx.oncomplete = function(){ res({ keys: kq.result || [], vals: vq.result || [] }); };
            tx.onerror = function(){ rej(tx.error); };
        }catch(e){ rej(e); }
    });
}
function nicoCloudLsDump(){
    var out = {};
    for(var i = 0; i < NICO_CLOUD_LS.length; i++){
        var k = NICO_CLOUD_LS[i];
        try{ var v = localStorage.getItem(k); if(v !== null) out[k] = v; }catch(e){}
    }
    return out;
}
function nicoCloudProbe(){
    return nicoCloudReq('/info').then(function(r){ return r.ok ? r.json() : null; })
        .then(function(j){ nicoCloudAvail = !!(j && j.ok); return nicoCloudAvail; })
        .catch(function(){ nicoCloudAvail = false; return false; });
}
function nicoCloudPush(){
    if(nicoCloudBusy) return Promise.resolve(false);
    nicoCloudBusy = true;
    var stores = ['images','gallery','profile','playlists'];
    return nicoCloudDbOpen().then(function(db){
        var dumps = {};
        return stores.reduce(function(chain, st){
            return chain.then(function(){
                return nicoCloudDbRead(db, st).then(function(r){
                    /* 方案（presets）里塞着整套图片，单独本地保存，不跟着云存档上传，免得把存档撑到几十 MB */
                    dumps[st] = r.vals.map(function(v, i){ return { k: r.keys[i], v: v }; })
                        .filter(function(it){ return !(st === 'profile' && String(it.k) === 'presets'); });
                }).catch(function(){ dumps[st] = []; });
            });
        }, Promise.resolve()).then(function(){ return dumps; });
    }).then(function(dumps){
        return nicoCloudReq('/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }).then(function(){
            /* 逐条上传：单条就是一张压缩图，不会撞上请求体积上限，也不会一次占满连接数 */
            var flat = [];
            stores.forEach(function(st){ (dumps[st] || []).forEach(function(it){ flat.push({ st: st, it: it }); }); });
            return flat.reduce(function(chain, item){
                return chain.then(function(){
                    return nicoCloudReq('/item', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ store: item.st, key: String(item.it.k), val: item.it.v })
                    }).catch(function(){});
                });
            }, Promise.resolve());
        }).then(function(){
            return nicoCloudReq('/ls', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ls: nicoCloudLsDump() }) });
        }).then(function(){
            nicoCloudLastAt = Date.now();
            return true;
        });
    }).catch(function(err){
        console.warn('[Nico-Draw-Panel] 装扮上传失败', err);
        return false;
    }).then(function(ok){ nicoCloudBusy = false; return ok; });
}
/* 云端与本地的收藏 / 播放列表只做并集：以前这里直接拿云端覆盖本地，
   只要云端是旧的、或本机新存的歌还没推上去，一次同步就少几首。 */
function nicoLsArr(v){ try{ var a = JSON.parse(v || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
function nicoLsUnion(local, cloud, keyFn){
    var out = [], seen = {}, i, k, x;
    for(i = 0; i < (local || []).length; i++){
        x = local[i]; if(!x) continue;
        k = keyFn(x); if(!k || seen[k]) continue;
        seen[k] = 1; out.push(x);
    }
    for(i = 0; i < (cloud || []).length; i++){
        x = cloud[i]; if(!x) continue;
        k = keyFn(x); if(!k || seen[k]) continue;
        seen[k] = 1; out.push(x);
    }
    return out;
}
function nicoFavKeyOf(x){
    if(!x) return '';
    if(x.sid) return 's|' + String(x.src || '') + '|' + String(x.sid);
    if(x.id) return 'i|' + String(x.id);
    return 'n|' + String(x.name || '') + '|' + String(x.artist || '');
}
function nicoPlKeyOf(x){
    if(!x) return '';
    if(x.sid) return 's|' + String(x.src || '') + '|' + String(x.sid);
    return 'n|' + String(x.name || '') + '|' + String(x.artist || '') + '|' + String(x.url || '');
}
function nicoCloudMergeLs(ls){
    var ks = Object.keys(ls || {}), i, k, v;
    for(i = 0; i < ks.length; i++){
        k = ks[i]; v = ls[k];
        try{
            if(k === 'nico-favs'){
                localStorage.setItem(k, JSON.stringify(nicoLsUnion(nicoLsArr(localStorage.getItem(k)), nicoLsArr(v), nicoFavKeyOf)));
                continue;
            }
            if(k === 'nico-playlist'){
                localStorage.setItem(k, JSON.stringify(nicoLsUnion(nicoLsArr(localStorage.getItem(k)), nicoLsArr(v), nicoPlKeyOf)));
                continue;
            }
            localStorage.setItem(k, v);
        }catch(e){}
    }
    try{
        var nf = nicoLsArr(localStorage.getItem('nico-favs'));
        if(nf.length && typeof nicoFavs !== 'undefined') nicoFavs = nf;
    }catch(e){}
}
function nicoCloudPull(silent){
    if(nicoCloudBusy) return Promise.resolve(false);
    nicoCloudBusy = true;
    return nicoCloudReq('/snapshot').then(function(r){ return r.ok ? r.json() : null; }).then(function(snap){
        if(!snap || snap.app !== 'nicoDrawPanel') return false;
        nicoCloudMergeLs(snap.ls || {});
        try{ localStorage.setItem('nico-reset-171', '1'); }catch(e){}
        return nicoCloudDbOpen().then(function(db){
            var stores = Object.keys(snap.idb || {});
            return stores.reduce(function(chain, st){
                return chain.then(function(){
                    return new Promise(function(res){
                        try{
                            var tx = db.transaction(st, 'readwrite');
                            var os5 = tx.objectStore(st);
                            var entries = (snap.idb[st] || []).filter(function(it){ return !(st === 'profile' && String(it.k) === 'presets'); });
                            var putAll = function(){ entries.forEach(function(it){ try{ os5.put(it.v, it.k); }catch(e){} }); };
                            if(st === 'profile'){
                                /* 云端不存方案：清 profile 时必须把本地 presets 留下来，否则拉一次方案全没了 */
                                var kqP = os5.getAllKeys();
                                kqP.onsuccess = function(){
                                    (kqP.result || []).forEach(function(k){ if(String(k) !== 'presets'){ try{ os5.delete(k); }catch(e){} } });
                                    putAll();
                                };
                            }else{
                                try{ os5.clear(); }catch(e){}
                                putAll();
                            }
                            tx.oncomplete = function(){ res(); };
                            tx.onerror = function(){ res(); };
                            tx.onabort = function(){ res(); };
                        }catch(e){ res(); }
                    });
                });
            }, Promise.resolve());
        }).then(function(){
            var n = 0;
            for(var st2 in (snap.idb || {})) n += (snap.idb[st2] || []).length;
            nicoCloudLastAt = Date.now();
            console.log('[Nico-Draw-Panel] 已从服务器读回装扮 ' + n + ' 条');
            if(silent !== false){
                try{
                    var busyEl = document.querySelector('#mes_stop');
                    var busy = !!(busyEl && busyEl.offsetParent !== null);
                    nicoShowToast(busy ? '装扮已从服务器找回，这一轮回复结束后刷新页面即可看到' : '装扮已从服务器找回，正在刷新…');
                    if(!busy) setTimeout(function(){ try{ location.reload(); }catch(e){} }, 1200);
                }catch(e){}
            }
            return true;
        });
    }).catch(function(err){
        console.warn('[Nico-Draw-Panel] 从服务器读取失败', err);
        return false;
    }).then(function(ok){ nicoCloudBusy = false; return ok; });
}
function nicoCloudLocalEmpty(){
    return nicoCloudDbOpen().then(function(db){
        return Promise.all([
            nicoCloudDbRead(db, 'gallery').then(function(r){ return (r && Array.isArray(r.keys)) ? r.keys.length : null; }).catch(function(){ return null; }),
            nicoCloudDbRead(db, 'images').then(function(r){ return (r && Array.isArray(r.keys)) ? r.keys.length : null; }).catch(function(){ return null; }),
            nicoCloudDbRead(db, 'profile').then(function(r){ return (r && Array.isArray(r.keys)) ? r.keys.length : null; }).catch(function(){ return null; })
        ]).then(function(a){
            /* 只要有一项读不出来（null）就当作「不确定」，绝不误判成本地为空去拉云端覆盖 */
            for(var i = 0; i < a.length; i++){ if(a[i] === null) return false; }
            return (a[0] + a[1] + a[2]) === 0;
        });
    }).catch(function(){ return false; });
}
function nicoCloudBoot(){
    if(!nicoCloudOn) return;
    nicoCloudProbe().then(function(ok){
        if(!ok) return;
        var hasLsProf = false;
        try{ hasLsProf = !!localStorage.getItem('nico-prof-v171'); }catch(e){}
        return nicoCloudLocalEmpty().then(function(empty){
            if(empty && !hasLsProf) return nicoCloudPull(true);
            return nicoCloudPush();
        });
    }).catch(function(){});
}
function nicoCloudTouch(){
    if(!nicoCloudOn || !nicoCloudAvail || nicoCloudBusy) return;
    if(nicoCloudTimer) return;
    nicoCloudTimer = setTimeout(function(){ nicoCloudTimer = null; nicoCloudPush(); }, 9000);
}
/* 换图、改资料后 9 秒内就把浏览器关了 / 切走，防抖还没到点，那次改动就漏同步。
   页面一藏起来就把待发的同步立刻打出去。 */
function nicoCloudFlushNow(){
    try{
        if(!(nicoCloudOn && nicoCloudAvail)) return;
        if(nicoCloudTimer){ clearTimeout(nicoCloudTimer); nicoCloudTimer = null; }
        nicoCloudPush();
    }catch(e){}
}
try{
    document.addEventListener('visibilitychange', function(){
        if(document.visibilityState === 'hidden') nicoCloudFlushNow();
    });
}catch(e){}
try{ window.addEventListener('pagehide', nicoCloudFlushNow); }catch(e){}

/* ===== 站点存储持久化：让浏览器别在磁盘紧张时自动清掉图片库 =====
   存在 IndexedDB / localStorage 里的头像、背景、相册、歌单，属于「站点数据」，
   不是能被清掉的 HTTP 缓存。Chrome 在存储吃紧时会把没被标记为 persistent 的站点
   整体淘汰；申请通过后就不会被自动清，但仍挡不住你自己手动点「清除浏览数据」。 */
var nicoPersistState = { supported: false, persisted: null, at: 0, asked: false };
function nicoStorageGuard(){
    try{
        if(!(navigator.storage && navigator.storage.persist)) return Promise.resolve(null);
        nicoPersistState.supported = true;
        return navigator.storage.persisted().then(function(has){
            if(has){ nicoPersistState.persisted = true; nicoPersistState.at = Date.now(); return true; }
            if(nicoPersistState.asked && nicoPersistState.persisted === false) return false;
            nicoPersistState.asked = true;
            return navigator.storage.persist().then(function(ok){
                nicoPersistState.persisted = !!ok;
                nicoPersistState.at = Date.now();
                try{
                    if(ok) console.log('[Nico-Draw-Panel] 站点存储已设为持久化，浏览器不会在存储紧张时自动清掉图片与歌单');
                    else console.warn('[Nico-Draw-Panel] 浏览器暂未授予持久化存储：把酒馆地址加进书签、多在本站正常使用几次，Chrome 才会授予；在此之前请关掉「关闭浏览器时清除站点数据」');
                }catch(e){}
                return !!ok;
            });
        }).catch(function(){ return null; });
    }catch(e){ return Promise.resolve(null); }
}
try{
    window.nicoStorage = {
        status: function(){
            var p = nicoPersistState;
            var o = { supported: p.supported, persisted: p.persisted, checkedAt: p.at ? new Date(p.at).toLocaleString() : '未检查' };
            console.log('[Nico-Draw-Panel] 存储保护状态', o);
            return o;
        },
        ask: function(){ nicoPersistState.asked = false; nicoPersistState.persisted = null; return nicoStorageGuard(); },
        usage: function(){
            try{
                if(!(navigator.storage && navigator.storage.estimate)) return Promise.resolve(null);
                return navigator.storage.estimate().then(function(u){
                    var mb = function(b){ return Math.round((b || 0) / 1048576 * 10) / 10; };
                    var o = { usedMB: mb(u.usage), totalMB: mb(u.quota), usedBytes: u.usage, quotaBytes: u.quota, persisted: nicoPersistState.persisted };
                    console.log('[Nico-Draw-Panel] 存储占用', o);
                    return o;
                });
            }catch(e){ return Promise.resolve(null); }
        }
    };
}catch(e){}
try{
    window.nicoCloud = {
        status: function(){
            var o3 = { enabled: nicoCloudOn, available: nicoCloudAvail, busy: nicoCloudBusy, lastSyncAt: nicoCloudLastAt ? new Date(nicoCloudLastAt).toLocaleString() : '从未' };
            console.log('[Nico-Draw-Panel] 云存档状态', o3);
            return o3;
        },
        probe: nicoCloudProbe,
        push: nicoCloudPush,
        pull: function(){ return nicoCloudPull(false); },
        on: function(){ nicoCloudOn = true; try{ localStorage.setItem('nico-cloud','1'); }catch(e){} return nicoCloudBoot(); },
        off: function(){ nicoCloudOn = false; try{ localStorage.setItem('nico-cloud','0'); }catch(e){} return true; }
    };
}catch(e){}
setTimeout(function(){ try{ nicoCloudBoot(); }catch(e){} }, 2400);
setTimeout(function(){ try{ nicoStorageGuard(); }catch(e){} }, 1200);

/* ===== 模块导出：供无刷新热更新（nicoQuickCommands 热更页）调用 ===== */
export function onActivate(){
    try{ return !!(nicoModuleApi && nicoModuleApi.panel); }catch(e){ return false; }
}

export function onDisable(){
    try{ return nicoModuleApi ? nicoModuleApi.destroy() : true; }catch(e){ return true; }
}


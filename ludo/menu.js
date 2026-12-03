(function(){
var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;upd()});
var inst=matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone;

var fit=document.createElement('style');fit.textContent='html,body{height:100%;overflow:hidden!important}body{min-height:0!important}header{padding-top:4px!important;padding-bottom:4px!important}footer{display:none!important}#stage{padding:2px 6px!important}#boardWrap{width:min(96vw,560px,calc(100vh - 190px),calc(100dvh - 190px))!important}#controls{width:min(96vw,560px,calc(100vh - 190px),calc(100dvh - 190px))!important;margin-top:6px!important}';document.head.appendChild(fit);
var ua=navigator.userAgent;var inApp=/FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)|Snapchat|TikTok|Telegram/i.test(ua);
var chromeUrl='intent://'+location.host+location.pathname+'#Intent;scheme=https;package=com.android.chrome;end';
if(inApp&&!inst){var bn=document.createElement('div');bn.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:99997;background:#b8860b;color:#fff;font:700 14px sans-serif;padding:10px;text-align:center;direction:rtl';bn.innerHTML='لتثبيت اللعبة افتحها في كروم: <a href="'+chromeUrl+'" style="color:#fff;text-decoration:underline">افتح في كروم</a> <span id="lm-x" style="margin-inline-start:12px">✕</span>';document.body.appendChild(bn);bn.querySelector('#lm-x').onclick=function(){bn.remove()}}
var st=document.createElement('style');st.textContent='#lm-btn{position:fixed;top:8px;left:8px;z-index:99998;background:#000a;color:#fff;border:1px solid #fff5;border-radius:10px;padding:8px 12px;font:700 14px sans-serif}#lm-ov{position:fixed;inset:0;z-index:99999;background:#000c;display:none;align-items:center;justify-content:center;direction:rtl}#lm-ov.on{display:flex}#lm-box{background:#14232b;color:#fff;border-radius:16px;padding:18px;min-width:260px;max-width:86vw;font:600 16px sans-serif;text-align:center}#lm-box button{display:block;width:100%;margin:8px 0;padding:12px;border:0;border-radius:10px;background:#2a9d6a;color:#fff;font:700 16px sans-serif}#lm-box button.g{background:#445}#lm-msg{font-size:13px;font-weight:500;line-height:1.6;margin-top:8px;color:#cde}';document.head.appendChild(st);
var b=document.createElement('button');b.id='lm-btn';b.textContent='☰ القائمة';document.body.appendChild(b);
var o=document.createElement('div');o.id='lm-ov';o.innerHTML='<div id="lm-box"><div style="font-size:18px;margin-bottom:6px">ليدو مصر</div><button id="lm-res">▶ كمّل اللعب</button><button id="lm-fs" class="g"></button><button id="lm-in"></button><button id="lm-ex" class="g">✖ خروج</button><div id="lm-msg"></div></div>';document.body.appendChild(o);
function $(i){return document.getElementById(i)}
function isFs(){return !!document.fullscreenElement}
function upd(){$('lm-fs').textContent=isFs()?'⤢ إلغاء ملء الشاشة':'⛶ ملء الشاشة';$('lm-in').style.display=inst?'none':'block';$('lm-in').textContent=dp?'📲 تثبيت اللعبة':'📲 تثبيت اللعبة (طريقة يدوية)'}
function open(){upd();$('lm-msg').textContent='';o.classList.add('on')}
function close(){o.classList.remove('on')}
b.onclick=open;$('lm-res').onclick=close;o.onclick=function(e){if(e.target===o)close()};
$('lm-fs').onclick=function(){try{if(isFs())document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){}setTimeout(upd,300)};
$('lm-in').onclick=function(){if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;upd()})}else{$('lm-msg').innerHTML=(inApp?'أنت فاتح اللعبة جوه متصفح تطبيق. <a href="'+chromeUrl+'" style="color:#7fd">افتح في كروم</a> الأول، وبعدين: ':'')+'في كروم: دوس على النقط التلاتة فوق ← "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق" ← تثبيت. لو الشريط مش ظاهر: اسحب من فوق الشاشة لتحت، أو اضغط زر الرجوع.'}};
$('lm-ex').onclick=function(){try{if(isFs())document.exitFullscreen()}catch(e){}close();if(inst){$('lm-msg').textContent='';o.classList.add('on');$('lm-msg').textContent='للخروج من التطبيق: إيماءة الرجوع أو زر الهوم.'}else{try{history.back()}catch(e){}$('lm-msg').textContent='اقفل التبويب أو ارجع بزر الرجوع.';o.classList.add('on')}};
document.addEventListener('fullscreenchange',upd);window.addEventListener('appinstalled',function(){inst=true;upd()});
})();

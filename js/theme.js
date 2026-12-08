// زر تبديل الوضع الفاتح/الداكن. الافتراضي فاتح (لا نتبع إعداد الجهاز)،
// ويُحفظ اختيار الطالب في متصفحه. التطبيق المبكر (بدون وميض) في <head> لكل صفحة.
(function(){
  var KEY='alc_theme',root=document.documentElement;
  function isDark(){return root.getAttribute('data-theme')==='dark'}
  function apply(dark){
    if(dark)root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');
  }
  function mount(){
    if(document.querySelector('.theme-tgl'))return;
    var st=document.createElement('style');
    st.textContent=
      '.theme-tgl{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;'+
      'border-radius:50%;border:1.5px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);'+
      'color:#fff;font-size:1rem;line-height:1;cursor:pointer;padding:0;transition:.15s;flex-shrink:0;'+
      '-webkit-tap-highlight-color:transparent}'+
      '.theme-tgl:hover{background:rgba(255,255,255,.22)}'+
      '.hero>nav .theme-tgl{margin-inline-start:auto}'+
      '.theme-tgl.floating{position:fixed;top:12px;left:12px;z-index:300;background:#1A2744;'+
      'border-color:#1A2744;box-shadow:0 2px 10px rgba(0,0,0,.25)}';
    document.head.appendChild(st);
    var b=document.createElement('button');
    b.type='button';b.className='theme-tgl';
    function label(){
      var d=isDark();
      b.textContent=d?'☀️':'🌙';
      b.title=d?'الوضع الفاتح':'الوضع الداكن';
      b.setAttribute('aria-label',b.title);
    }
    label();
    b.addEventListener('click',function(e){
      e.stopPropagation();e.preventDefault();
      var d=!isDark();apply(d);
      try{localStorage.setItem(KEY,d?'dark':'light')}catch(err){}
      label();
    });
    b.addEventListener('keydown',function(e){e.stopPropagation()});
    var pills=document.querySelector('.nav-pills'),hn=document.querySelector('.hero>nav');
    if(pills)pills.insertBefore(b,pills.firstChild);
    else if(hn)hn.appendChild(b);
    else{b.classList.add('floating');document.body.appendChild(b);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();

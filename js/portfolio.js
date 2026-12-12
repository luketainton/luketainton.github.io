const themeButton=document.querySelector('.theme-toggle');
const root=document.documentElement;
const media=window.matchMedia('(prefers-color-scheme: dark)');
function currentTheme(){return root.dataset.theme|| (media.matches?'dark':'light')}
function updateThemeButton(){
  const dark=currentTheme()==='dark';
  themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  themeButton.querySelector('svg').innerHTML=dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
    : '<path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/>';
  document.querySelector('meta[name="theme-color"]').content=dark?'#111b1e':'#f8f9f8';
}
themeButton.addEventListener('click',()=>{const next=currentTheme()==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(e){}updateThemeButton()});
media.addEventListener?.('change',updateThemeButton);
updateThemeButton();
document.querySelector('#year').textContent=new Date().getFullYear();

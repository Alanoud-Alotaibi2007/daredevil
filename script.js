document.body.classList.add('themed');

const cursorEl = document.getElementById('cursor');
let currentCursorTheme = 'dd';

const progressBar = document.getElementById('scroll-progress');
const navDots = document.querySelectorAll('.section-nav .dot');

const THEME_COLORS = {
    dd:   { color: '#ff1e1e', glow: 'rgba(255,30,30,.6)' },
    pun:  { color: '#e9e6dd', glow: 'rgba(233,230,221,.5)' },
    bull: { color: '#00b4d8', glow: 'rgba(0,180,216,.6)' }
};

// مراقبة الأقسام لتحديث الماوس، شريط التقدم، والنقاط الجانبية
const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-cursor');
            if (theme) {
                currentCursorTheme = theme;
                cursorEl.className = theme + ' show';
                
                // تحديث لون شريط التقدم
                const t = THEME_COLORS[theme];
                if (t && progressBar) {
                    progressBar.style.background = t.color;
                    progressBar.style.boxShadow = `0 0 10px 1px ${t.glow}`;
                }
            }
            
            // تحديث النقطة النشطة
            const id = entry.target.id;
            if (id) {
                navDots.forEach(dot => {
                    dot.classList.toggle('active', dot.dataset.target === id);
                });
            }
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('section').forEach(sec => navObserver.observe(sec));

// حركة الماوس المخصص
document.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    if (currentCursorTheme) {
        cursorEl.classList.add('show');
        cursorEl.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    } else {
        cursorEl.classList.remove('show');
    }
});

// تحديث نسبة التقدم أثناء التمرير
function updateScrollProgress(){
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// التمرير السلس عند الضغط على نقطة جانبية
navDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const target = document.getElementById(dot.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// رفع الصور محلياً
function loadPhoto(input, imgId, promptId){
    const file = input.files[0]; if(!file) return;
    const url = URL.createObjectURL(file);
    const img = document.getElementById(imgId);
    img.src = url; img.style.display = 'block';
    const prompt = document.getElementById(promptId);
    if(prompt) prompt.style.display = 'none';
}

// تفعيل أشرطة الإحصائيات
const statIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
        if(e.isIntersecting){
            e.target.querySelectorAll('.fill').forEach(f=> f.style.width = f.dataset.w + '%');
            statIO.unobserve(e.target);
        }
    });
}, {threshold:0.3});
document.querySelectorAll('section').forEach(s => statIO.observe(s));

// خلفية الرادار لديرديفل
function buildRadar(containerId){
    const el = document.getElementById(containerId);
    if (!el) return;
    
    [220, 380, 540].forEach(size => {
        const c = document.createElement('div');
        c.className = 'grid-circ';
        c.style.width = size + 'px'; 
        c.style.height = size + 'px';
        el.appendChild(c);
    });
    
    const beam = document.createElement('div');
    beam.className = 'sweep-beam';
    el.appendChild(beam);
    
    for(let i = 0; i < 10; i++){
        const b = document.createElement('div');
        b.className = 'blip';
        const angle = Math.random() * Math.PI * 2, r = 60 + Math.random() * 380;
        b.style.left = `calc(50% + ${Math.cos(angle) * r}px)`;
        b.style.top = `calc(50% + ${Math.sin(angle) * r}px)`;
        b.style.animationDelay = (Math.random() * 2) + 's';
        el.appendChild(b);
    }
}

buildRadar('radar-bg-1');
buildRadar('radar-bg-2');
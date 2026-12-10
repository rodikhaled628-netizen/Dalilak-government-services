const servicesData = [
    {
        category: "الأحوال المدنية",
        title: "استخراج بطاقة الرقم القومي",
        desc: "تجديد أو استخراج بدل فاقد من غير ما تروح السجل المدني.",
        details: "<b>الأوراق المطلوبة:</b><br>• صورة شهادة الميلاد<br>• استمارة بطاقة<br>• صورة ضوئية من المؤهل"
    },
    {
        category: "الأحوال المدنية",
        title: "استخراج شهادة ميلاد",
        desc: "طلب شهادة ميلاد كمبيوتر مميكنة وتستلمها في البيت.",
        details: "<b>الخطوات:</b><br>1. دفع الرسوم أونلاين<br>2. اختيار عدد النسخ<br>3. تحديد مكان الاستلام"
    },
    {
        category: "المرور",
        title: "تجديد رخصة القيادة",
        desc: "خطوات الفحص الطبي وسداد الرسوم أونلاين بسهولة.",
        details: "<b>المتطلبات:</b><br>• شهادة فحص طبي<br>• صورة البطاقة الشخصية<br>• سداد الرسوم عبر فوري"
    }
];

function normalizeArabic(text) {
    return text
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .toLowerCase()
        .trim();
}

function renderServices(dataToRender) {
    const grid = document.getElementById('servicesGrid'); 
    
    if (grid) {
        if (dataToRender.length === 0) {
            grid.innerHTML = `<p style="text-align:center; padding:20px; color:#64748b; width:100%;">مفيش خدمة بالاسم ده، جربي تكتبي كلمة تانية.. 🔍</p>`;
            return;
        }

        grid.innerHTML = dataToRender.map((item, index) => `
            <div class="service-card" onclick="showDetails(${index})">
                <div class="service-info">
                    <span class="category-tag">${item.category}</span>
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                </div>
                <div class="arrow-btn">←</div>
            </div>
        `).join('');
    }
}

function showDetails(index) {
    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('modalBody');
    const service = servicesData[index];

    modalBody.innerHTML = `
        <h2 style="color:#3b82f6; margin-bottom:15px;">${service.title}</h2>
        <div style="font-size:1.15rem; line-height:1.8; color:#1e293b; text-align:right;">
            ${service.details}
        </div>
        <button class="sign-btn" style="width:100%; margin-top:25px; height:50px;">ابدأ الخدمة الآن</button>
    `;
    modal.style.display = "block";
}

const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const value = normalizeArabic(e.target.value);
        
        const filteredServices = servicesData.filter(service => {
            const cleanTitle = normalizeArabic(service.title);
            const cleanDesc = normalizeArabic(service.desc);
            return cleanTitle.includes(value) || cleanDesc.includes(value);
        });

        renderServices(filteredServices); 
    });
}

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    renderServices(servicesData);
    
    const modal = document.getElementById('serviceModal');
    const closeBtn = document.querySelector('.close-btn');

    if(closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }

    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    }
});
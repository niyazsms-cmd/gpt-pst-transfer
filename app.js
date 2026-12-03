const SUB_URL = "https://rpbbkjadwuxmgaocrzmw.supabase.co"; 
const SUB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwYmJramFkd3V4bWdhb2Nyem13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTA3NjMsImV4cCI6MjExMTg4Njc2M30.ZBJQ2KMmGctBX_RK3tT9sdmJYEuQFqeTK3HzK5NoIyA";

let sbClient = null;
try {
    if (window.supabase) {
        sbClient = window.supabase.createClient(SUB_URL, SUB_KEY);
    }
} catch (err) {
    console.error("Supabase init error:", err);
}

const districtsData = {
    "Bagalkot": ["Badami", "Bagalkot", "Bilgi", "Hunagund", "Jamkhandi", "Mudhol", "Guledgudda", "Ilkal", "Rabkavi Banhatti"],
    "Ballari": ["Ballari", "Siruguppa", "Kampli", "Kurugodu", "Sandur"],
    "Belagavi": ["Athani", "Bailhongal", "Belagavi", "Chikodi", "Gokak", "Hukkeri", "Khanapur", "Mudalgi", "Nippani", "Ramdurg", "Raybag", "Saundatti"],
    "Bengaluru Urban": ["Bengaluru East", "Bengaluru North", "Bengaluru South", "Anekal"],
    "Bengaluru Rural": ["Devanahalli", "Doddaballapura", "Hosakote", "Nelamangala"],
    "Bidar": ["Bhalki", "Bidar", "Humnabad", "Aurad", "Basavakalyan", "Kamalnagar"],
    "Chamarajanagar": ["Chamarajanagar", "Gundlupet", "Kollegal", "Yelandur", "Hanur"],
    "Chikkaballapur": ["Bagepalli", "Chikkaballapur", "Gauribidanur", "Gudibanda", "Sidlaghatta", "Chintamani"],
    "Chikkamagaluru": ["Chikkamagaluru", "Kadur", "Koppa", "Mudigere", "Narasimharajapura", "Sringeri", "Tarikere"],
    "Chitradurga": ["Challakere", "Chitradurga", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru"],
    "Dakshina Kannada": ["Bantwal", "Mangaluru", "Belthangady", "Puttur", "Sullia", "Moodabidri", "Kadaba"],
    "Davanagere": ["Channagiri", "Davanagere", "Harihar", "Harapanahalli", "Honnali", "Jagalur"],
    "Dharwad": ["Alnavar", "Annigeri", "Dharwad", "Hubballi", "Hubballi Rural", "Kundgol", "Navalgund", "Kalghatgi"],
    "Gadag": ["Gadag", "Mundargi", "Nargund", "Ron", "Shirahatti", "Gajendragad", "Lakshmeshwar"],
    "Kalaburagi": ["Afzalpur", "Aland", "Chincholi", "Chitapur", "Kalaburagi", "Jevargi", "Sedam", "Shahabad", "Kalgi", "Kamalapur"],
    "Hassan": ["Alur", "Arkalgud", "Arsikere", "Belur", "Channarayapatna", "Hassan", "Holenarasipur", "Sakleshpur"],
    "Haveri": ["Byadgi", "Hangal", "Haveri", "Hirekerur", "Ranebennur", "Savanur", "Shiggaon", "Rattihalli"],
    "Kodagu": ["Madikeri", "Somwarpet", "Virajpet"],
    "Kolar": ["Bangarapet", "Kolar", "Malur", "Mulbagal", "Srinivaspur", "KGF"],
    "Koppal": ["Gangavathi", "Kanakagiri", "Karatagi", "Koppal", "Kushtagi", "Yelburga", "Kuknoor"],
    "Mandya": ["KR Pet", "Maddur", "Malavalli", "Mandya", "Nagamangala", "Pandavapura", "Srirangapatna"],
    "Mysuru": ["Hunsur", "KR Nagar", "Mysuru", "Nanjangud", "HD Kote", "Piriyapatna", "T Narasipura", "Saragur"],
    "Raichur": ["Raichur", "Manvi", "Sindhanur", "Devadurga", "Lingsugur", "Maski", "Sirwar"],
    "Ramanagara": ["Channapatna", "Kanakapura", "Ramanagara", "Magadi"],
    "Shivamogga": ["Bhadravathi", "Hosanagara", "Sagar", "Shikaripur", "Shivamogga", "Soraba", "Thirthahalli"],
    "Tumakuru": ["Chiknayakanhalli", "Gubbi", "Koratagere", "Kunigal", "Madhugiri", "Pavagada", "Sira", "Tiptur", "Tumakuru", "Turuvekere"],
    "Udupi": ["Udupi", "Kundapura", "Karkala", "Byndoor", "Brahmavara", "Kaup", "Hebri"],
    "Uttara Kannada": ["Ankola", "Bhatkal", "Haliyal", "Honnavar", "Karwar", "Kumta", "Mundgod", "Siddapur", "Sirsi", "Yellapur", "Dandeli"],
    "Vijayapura": ["Vijayapura", "Almel", "Babaleshwar", "Basavana Bagewadi", "Chadchan", "Devar Hippargi", "Indi", "Kolhar", "Muddebihal", "Nidgundi", "Sindagi", "Talikoti"],
    "Vijayanagara": ["Hosapete", "Harapanahalli", "Hagaribommanahalli", "Hoovina Hadagali", "Kotturu", "Kudligi"],
    "Yadgir": ["Yadgir", "Shahapur", "Shorapur", "Gurmitkal", "Hunsagi", "Vadagera"]
};

const gptSubjects = ["Language Kannada", "Language English", "Language Hindi", "Language Urdu", "Social Science", "PCM Maths & Science", "CBZ Science"];
const pstSubjects = ["Kannada", "English", "Maths", "EVS", "Urdu"];

let teachersData = [];
let selectedTeacherForAction = null;

document.addEventListener("DOMContentLoaded", () => {
    populateDistricts();
    handleTypeChange('reg');
    handleTypeChange('search');
    fetchTeachers();

    const regForm = document.getElementById("reg-form");
    if (regForm) {
        regForm.addEventListener("submit", handleRegister);
    }
});

function switchTab(tab) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

    if (tab === 'register') {
        document.getElementById("tab-reg").classList.add("active");
        document.getElementById("register-tab").classList.add("active");
    } else {
        document.getElementById("tab-src").classList.add("active");
        document.getElementById("search-tab").classList.add("active");
        fetchTeachers();
    }
}

function handleTypeChange(context) {
    if (context === 'reg') {
        const checkedRadio = document.querySelector('input[name="teacher_type"]:checked');
        const type = checkedRadio ? checkedRadio.value : 'GPT';
        const subSelect = document.getElementById("subject");
        subSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';
        
        const subjects = (type === 'GPT') ? gptSubjects : pstSubjects;
        subjects.forEach(sub => {
            subSelect.add(new Option(sub, sub));
        });
    } else {
        const type = document.getElementById("search_type").value;
        const subSelect = document.getElementById("search_subject");
        subSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select Subject)</option>';

        const subjects = (type === 'GPT') ? gptSubjects : pstSubjects;
        subjects.forEach(sub => {
            subSelect.add(new Option(sub, sub));
        });
        filterData();
    }
}

function populateDistricts() {
    const regCurr = document.getElementById("current_district");
    const regPref = document.getElementById("preferred_district");
    const srcCurr = document.getElementById("search_current");
    const srcPref = document.getElementById("search_preferred");

    srcCurr.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select Current District)</option>';
    srcPref.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select Preferred District)</option>';

    Object.keys(districtsData).sort().forEach(dist => {
        regCurr.add(new Option(dist, dist));
        regPref.add(new Option(dist, dist));
        srcCurr.add(new Option(dist, dist));
        srcPref.add(new Option(dist, dist));
    });
}

function populateTaluks(distId, talukId) {
    const distVal = document.getElementById(distId).value;
    const talukSelect = document.getElementById(talukId);
    talukSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';

    if (districtsData[distVal]) {
        districtsData[distVal].sort().forEach(taluk => {
            talukSelect.add(new Option(taluk, taluk));
        });
    }
}

async function handleRegister(e) {
    e.preventDefault();
    if (!sbClient) return alert("Database connection error!");
    
    const teacherData = {
        teacher_type: document.querySelector('input[name="teacher_type"]:checked').value,
        name: document.getElementById("teacher_name").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        current_school: document.getElementById("current_school").value.trim(),
        batch_year: document.getElementById("batch_year").value,
        medium: document.getElementById("medium").value,
        subject: document.getElementById("subject").value,
        current_district: document.getElementById("current_district").value,
        current_taluk: document.getElementById("current_taluk").value,
        preferred_district: document.getElementById("preferred_district").value,
        preferred_taluk: document.getElementById("preferred_taluk").value,
        edit_pin: document.getElementById("edit_pin").value
    };

    const { error } = await sbClient.from('teachers').insert([teacherData]);

    if (error) {
        alert("ಅಪಯಶಸ್ವಿ / Fail: " + error.message);
    } else {
        alert("ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ! Registered Successfully!");
        document.getElementById("reg-form").reset();
        handleTypeChange('reg');
        fetchTeachers();
        switchTab('search');
    }
}

async function fetchTeachers() {
    if (!sbClient) return;
    const { data, error } = await sbClient.from('teachers').select('*').order('created_at', { ascending: false });
    if (!error && data) {
        teachersData = data;
        document.getElementById("total-teachers").textContent = data.length;
        filterData();
    }
}

function filterData() {
    const type = document.getElementById("search_type").value;
    const curr = document.getElementById("search_current").value;
    const pref = document.getElementById("search_preferred").value;
    const sub = document.getElementById("search_subject").value;

    const container = document.getElementById("teachers-list");

    if (!curr && !pref && !sub) {
        container.innerHTML = "<p style='text-align:center; color:#666;'>ದಯವಿಟ್ಟು ಜಿಲ್ಲೆ ಅಥವಾ ವಿಷಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ (Please select District or Subject to search)</p>";
        return;
    }

    const filtered = teachersData.filter(t => {
        return t.teacher_type === type &&
               (!curr || t.current_district === curr) &&
               (!pref || t.preferred_district === pref) &&
               (!sub || t.subject === sub);
    });

    displayTeachers(filtered);
}

function displayTeachers(list) {
    const container = document.getElementById("teachers-list");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>ಯಾವುದೇ ಶಿಕ್ಷಕರು ಸಿಗಲಿಲ್ಲ (No teachers found)</p>";
        return;
    }

    list.forEach(t => {
        const card = document.createElement("div");
        card.className = "teacher-card";
        card.innerHTML = `
            <div class="card-header">
                <h3>${t.name} <span class="badge ${t.teacher_type}">${t.teacher_type}</span></h3>
                <span class="edit-link" onclick="openActionModal('${t.id}', '${t.name}')">✏️ Delete</span>
            </div>
            <div class="card-details">
                <p>📍 <b>Current:</b> ${t.current_district}, ${t.current_taluk} (${t.current_school})</p>
                <p>🎯 <b>Preferred:</b> ${t.preferred_district}, ${t.preferred_taluk}</p>
                <p>📚 <b>Subject/Medium:</b> ${t.subject} (${t.medium} Medium)</p>
                ${t.batch_year ? `<p>📅 <b>Batch Year:</b> ${t.batch_year}</p>` : ''}
            </div>
            <a href="https://wa.me/91${t.whatsapp}?text=Hello%20${encodeURIComponent(t.name)},%20saw%20your%20transfer%20request" target="_blank" class="whatsapp-btn">
                💬 WhatsApp Chat
            </a>
        `;
        container.appendChild(card);
    });
}

function openActionModal(id, name) {
    selectedTeacherForAction = id;
    document.getElementById("action-teacher-name").textContent = name;
    document.getElementById("action-modal").style.display = "block";
}

function closeModal() {
    document.getElementById("action-modal").style.display = "none";
    document.getElementById("input_pin").value = "";
    selectedTeacherForAction = null;
}

async function handleDelete() {
    const pin = document.getElementById("input_pin").value;
    if (!pin) return alert("PIN ಹಾಕಿ (Enter PIN)");

    const { data } = await sbClient.from('teachers').select('edit_pin').eq('id', selectedTeacherForAction).single();
    if (data && data.edit_pin === pin) {
        const { error } = await sbClient.from('teachers').delete().eq('id', selectedTeacherForAction);
        if (!error) {
            alert("ಅಳಿಸಲಾಗಿದೆ / Deleted Successfully!");
            closeModal();
            fetchTeachers();
        } else {
            alert("ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ / Delete Failed.");
        }
    } else {
        alert("ತಪ್ಪು PIN (Incorrect PIN!)");
    }
}

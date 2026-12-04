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
    "Bengaluru Urban": ["Bengaluru East", "Bengaluru North", "Bengaluru South", "Anekal", "Yelahanka"],
    "Bengaluru Rural": ["Devanahalli", "Doddaballapura", "Hosakote", "Nelamangala"],
    "Bidar": ["Bhalki", "Bidar", "Humnabad", "Aurad", "Basavakalyan", "Kamalnagar", "Chitguppa", "Hulsoor"],
    "Chamarajanagar": ["Chamarajanagar", "Gundlupet", "Kollegal", "Yelandur", "Hanur"],
    "Chikkaballapur": ["Bagepalli", "Chikkaballapur", "Gauribidanur", "Gudibanda", "Sidlaghatta", "Chintamani"],
    "Chikkamagaluru": ["Chikkamagaluru", "Kadur", "Koppa", "Mudigere", "Narasimharajapura", "Sringeri", "Tarikere", "Ajjampura"],
    "Chitradurga": ["Challakere", "Chitradurga", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru"],
    "Dakshina Kannada": ["Bantwal", "Mangaluru", "Belthangady", "Puttur", "Sullia", "Moodabidri", "Kadaba", "Mulki", "Ullal"],
    "Davanagere": ["Channagiri", "Davanagere", "Harihar", "Harapanahalli", "Honnali", "Jagalur", "Nyamathi"],
    "Dharwad": ["Alnavar", "Annigeri", "Dharwad", "Hubballi", "Hubballi Urban", "Kundgol", "Navalgund", "Kalghatgi"],
    "Gadag": ["Gadag", "Mundargi", "Nargund", "Ron", "Shirahatti", "Gajendragad", "Lakshmeshwar"],
    "Kalaburagi": ["Afzalpur", "Aland", "Chincholi", "Chittapur", "Kalaburagi", "Jevargi", "Sedam", "Shahabad", "Kalgi", "Kamalapur", "Yadrami"],
    "Hassan": ["Alur", "Arkalgud", "Arsikere", "Belur", "Channarayapatna", "Hassan", "Holenarasipur", "Sakleshpur"],
    "Haveri": ["Byadgi", "Hangal", "Haveri", "Hirekerur", "Ranebennur", "Savanur", "Shiggaon", "Rattihalli"],
    "Kodagu": ["Madikeri", "Somwarpet", "Virajpet", "Kushalnagar", "Ponnampet"],
    "Kolar": ["Bangarapet", "Kolar", "Malur", "Mulbagal", "Srinivaspur", "KGF"],
    "Koppal": ["Gangavathi", "Kanakagiri", "Karatagi", "Koppal", "Kushtagi", "Yelburga", "Kuknoor"],
    "Mandya": ["KR Pet", "Maddur", "Malavalli", "Mandya", "Nagamangala", "Pandavapura", "Srirangapatna"],
    "Mysuru": ["Hunsur", "KR Nagar", "Mysuru", "Nanjangud", "HD Kote", "Piriyapatna", "T Narasipura", "Saragur", "Saligrama"],
    "Raichur": ["Raichur", "Manvi", "Sindhanur", "Devadurga", "Lingsugur", "Maski", "Sirwar"],
    "Ramanagara": ["Channapatna", "Kanakapura", "Ramanagara", "Magadi", "Harohalli"],
    "Shivamogga": ["Bhadravathi", "Hosanagara", "Sagar", "Shikaripur", "Shivamogga", "Soraba", "Thirthahalli"],
    "Tumakuru": ["Chiknayakanhalli", "Gubbi", "Koratagere", "Kunigal", "Madhugiri", "Pavagada", "Sira", "Tiptur", "Tumakuru", "Turuvekere"],
    "Udupi": ["Udupi", "Kundapura", "Karkala", "Byndoor", "Brahmavara", "Kaup", "Hebri"],
    "Uttara Kannada": ["Ankola", "Bhatkal", "Haliyal", "Honnavar", "Karwar", "Kumta", "Mundgod", "Siddapur", "Sirsi", "Yellapur", "Dandeli", "Joida"],
    "Vijayapura": ["Vijayapura", "Almel", "Babaleshwar", "Basavana Bagewadi", "Chadchan", "Devar Hippargi", "Indi", "Kolhar", "Muddebihal", "Nidgundi", "Sindagi", "Talikoti", "Tikota"],
    "Vijayanagara": ["Hosapete", "Harapanahalli", "Hagaribommanahalli", "Hoovina Hadagali", "Kotturu", "Kudligi"],
    "Yadgir": ["Yadgir", "Shahapur", "Shorapur", "Gurmitkal", "Hunsagi", "Vadagera"]
};

const gptSubjects = [
    { value: "GPT Kannada", label: "GPT KANNADA (ಕನ್ನಡ)" },
    { value: "GPT English", label: "GPT ENGLISH (ಇಂಗ್ಲಿಷ್)" },
    { value: "GPT Hindi", label: "GPT HINDI (ಹಿಂದಿ)" },
    { value: "GPT Urdu", label: "GPT URDU (ಉರ್ದು)" },
    { value: "GPT Social Science", label: "GPT SOCIAL SCIENCE (ಸಮಾಜ ವಿಜ್ಞಾನ)" },
    { value: "GPT Maths Science", label: "GPT MATHS SCIENCE (ಗಣಿತ ಮತ್ತು ವಿಜ್ಞಾನ)" },
    { value: "GPT Biology", label: "GPT BIOLOGY (ಜೀವ ವಿಜ್ಞಾನ)" }
];

const pstSubjects = [
    { value: "PST Kannada", label: "PST KANNADA (ಕನ್ನಡ)" },
    { value: "PST English", label: "PST ENGLISH (ಇಂಗ್ಲಿಷ್)" },
    { value: "PST Maths", label: "PST MATHS (ಗಣಿತ)" },
    { value: "PST EVS", label: "PST EVS (ಪರಿಸರ ಅಧ್ಯಯನ)" },
    { value: "PST Urdu", label: "PST URDU (ಉರ್ದು)" }
];

let teachersData = [];
let myEntries = JSON.parse(localStorage.getItem("my_transfer_entries") || "[]");

document.addEventListener("DOMContentLoaded", () => {
    populateDistricts();
    handleTypeChange('reg');
    handleTypeChange('search');
    renderMyEntries();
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
        const type = document.getElementById("teacher_type").value;
        const fieldset = document.getElementById("reg-fields-lock");
        const subSelect = document.getElementById("subject");
        subSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';
        
        if (!type) {
            fieldset.disabled = true;
            return;
        }
        
        fieldset.disabled = false;
        const subjects = (type === 'GPT') ? gptSubjects : pstSubjects;
        subjects.forEach(sub => {
            subSelect.add(new Option(sub.label, sub.value));
        });
    } else {
        const type = document.getElementById("search_type").value;
        const fieldset = document.getElementById("search-fields-lock");
        const subSelect = document.getElementById("search_subject");
        subSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';

        if (!type) {
            fieldset.disabled = true;
            filterData();
            return;
        }

        fieldset.disabled = false;
        const subjects = (type === 'GPT') ? gptSubjects : pstSubjects;
        subjects.forEach(sub => {
            subSelect.add(new Option(sub.label, sub.value));
        });
        filterData();
    }
}

function validateBatchYear(input) {
    const errEl = document.getElementById("batch-error");
    const valStr = input.value.trim();
    if (!valStr) {
        errEl.style.display = "none";
        return false;
    }
    const yr = parseInt(valStr, 10);
    if (valStr.length !== 4 || isNaN(yr) || yr < 1998 || yr > 2025) {
        errEl.style.display = "block";
        return false;
    } else {
        errEl.style.display = "none";
        return true;
    }
}

function populateDistricts() {
    const regCurr = document.getElementById("current_district");
    const regPref = document.getElementById("preferred_district");
    const srcCurr = document.getElementById("search_current");
    const srcPref = document.getElementById("search_preferred");

    srcCurr.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';
    srcPref.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';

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
    
    if (talukId === 'preferred_taluk') {
        talukSelect.innerHTML = '<option value="All">ಎಲ್ಲಾ (All)</option>';
    } else {
        talukSelect.innerHTML = '<option value="">ಆಯ್ಕೆ ಮಾಡಿ (Select)</option>';
    }

    if (districtsData[distVal]) {
        districtsData[distVal].sort().forEach(taluk => {
            talukSelect.add(new Option(taluk, taluk));
        });
    }
}

function formatTaluk(tName) {
    if (!tName || tName === "All") return "";
    return tName.includes("ತಾಲೂಕು") ? tName : `${tName} ತಾಲೂಕು`;
}

function formatDistrict(dName) {
    if (!dName) return "";
    return dName.includes("ಜಿಲ್ಲೆ") ? dName : `${dName} ಜಿಲ್ಲೆ`;
}

async function handleRegister(e) {
    e.preventDefault();
    if (!sbClient) return alert("Database connection error!");

    const typeVal = document.getElementById("teacher_type").value;
    if (!typeVal) {
        alert("ಮೊದಲು PST ಅಥವಾ GPT ಆಯ್ಕೆ ಮಾಡಿ!");
        return;
    }

    const batchInput = document.getElementById("batch_year");
    if (!validateBatchYear(batchInput)) {
        alert("Invalid Year! ದಯವಿಟ್ಟು 1998 ರಿಂದ 2025 ರ ಒಳಗೆ ಸರಿಯಾದ ವರ್ಷ ನಮೂದಿಸಿ.");
        batchInput.focus();
        return;
    }
    
    const teacherData = {
        teacher_type: typeVal,
        name: document.getElementById("teacher_name").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        current_school: document.getElementById("current_school").value.trim(),
        batch_year: batchInput.value.trim(),
        medium: document.getElementById("medium").value,
        subject: document.getElementById("subject").value,
        current_district: document.getElementById("current_district").value,
        current_taluk: document.getElementById("current_taluk").value,
        preferred_district: document.getElementById("preferred_district").value,
        preferred_taluk: document.getElementById("preferred_taluk").value || "All",
        edit_pin: "0000"
    };

    const { data, error } = await sbClient.from('teachers').insert([teacherData]).select().single();

    if (error) {
        alert("ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ: " + error.message);
    } else {
        const savedEntry = data || teacherData;
        savedEntry.isMatched = false;
        myEntries.unshift(savedEntry);
        localStorage.setItem("my_transfer_entries", JSON.stringify(myEntries));
        
        renderMyEntries();
        document.getElementById("reg-form").reset();
        document.getElementById("batch-error").style.display = "none";
        handleTypeChange('reg');
        fetchTeachers();

        const section = document.getElementById("my-entries-section");
        if (section) section.scrollIntoView({ behavior: "smooth" });
    }
}

function getSubjectDisplayLabel(subValue) {
    const all = [...gptSubjects, ...pstSubjects];
    const found = all.find(s => s.value.toLowerCase() === (subValue || "").toLowerCase());
    return found ? found.label : (subValue || "").toUpperCase();
}

function getKannadaMedium(med) {
    if (med === "Kannada") return "ಕನ್ನಡ";
    if (med === "English") return "ಇಂಗ್ಲಿಷ್";
    if (med === "Urdu") return "ಉರ್ದು";
    return med || "";
}

function renderMyEntries() {
    const section = document.getElementById("my-entries-section");
    const list = document.getElementById("my-entries-list");
    if (!section || !list) return;

    if (myEntries.length === 0) {
        section.style.display = "none";
        return;
    }

    section.style.display = "block";
    list.innerHTML = "";

    myEntries.forEach((t, idx) => {
        const subLabel = getSubjectDisplayLabel(t.subject);
        const currTaluk = formatTaluk(t.current_taluk);
        const currDist = formatDistrict(t.current_district);
        const prefDist = formatDistrict(t.preferred_district);
        const prefTaluk = (t.preferred_taluk && t.preferred_taluk !== "All") ? ` - ${formatTaluk(t.preferred_taluk)}` : "";

        const card = document.createElement("div");
        card.className = "my-entry-card";
        card.innerHTML = `
            <h3>${t.name}</h3>
            <p class="my-entry-sub">${subLabel} • Batch ${t.batch_year || '-'}</p>
            <p class="my-entry-sub">📱 ಮೊಬೈಲ್: ${t.whatsapp || '-'}</p>
            <p class="my-entry-sub">🏫 ಶಾಲೆ: ${t.current_school || '-'}</p>
            <p class="my-entry-sub">📍 ${currTaluk}, ${currDist} → ${prefDist}${prefTaluk}</p>
            <div class="entry-actions">
                <button type="button" class="matched-btn ${t.isMatched ? 'is-matched' : ''}" onclick="toggleMarkMatched(${idx})">
                    ${t.isMatched ? '✓ Matched ಆಗಿದೆ' : '✓ Mark as Matched'}
                </button>
                <button type="button" class="delete-entry-btn" onclick="deleteMyEntry(${idx})">
                    🗑️ ಅಳಿಸಿ (Delete)
                </button>
            </div>
        `;
        list.appendChild(card);
    });
}

function toggleMarkMatched(idx) {
    myEntries[idx].isMatched = !myEntries[idx].isMatched;
    localStorage.setItem("my_transfer_entries", JSON.stringify(myEntries));
    renderMyEntries();
}

async function deleteMyEntry(idx) {
    const entry = myEntries[idx];
    if (!confirm(`"${entry.name}" ಅವರ ನೋಂದಣಿಯನ್ನು ಅಳಿಸಬೇಕೇ?`)) return;

    if (entry.id && sbClient) {
        const { error } = await sbClient.from('teachers').delete().eq('id', entry.id);
        if (error) {
            alert("ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: " + error.message);
            return;
        }
    }

    myEntries.splice(idx, 1);
    localStorage.setItem("my_transfer_entries", JSON.stringify(myEntries));
    renderMyEntries();
    fetchTeachers();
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
    const sub = document.getElementById("search_subject").value.trim().toLowerCase();
    const med = document.getElementById("search_medium").value.trim().toLowerCase();
    const myCurr = document.getElementById("search_current").value.trim().toLowerCase();
    const myPref = document.getElementById("search_preferred").value.trim().toLowerCase();

    const container = document.getElementById("teachers-list");
    const resultsHeader = document.getElementById("results-header");

    if (!type) {
        resultsHeader.style.display = "none";
        container.innerHTML = "<p style='text-align:center; font-weight:bold; color:#555;'>ಮೊದಲು ಶಿಕ್ಷಕರ ಶ್ರೇಣಿ (PST / GPT) ಆಯ್ಕೆ ಮಾಡಿ</p>";
        return;
    }

    if (!sub && !med && !myCurr && !myPref) {
        resultsHeader.style.display = "none";
        container.innerHTML = "<p style='text-align:center; font-weight:bold; color:#555;'>ದಯವಿಟ್ಟು ವಿಷಯ ಅಥವಾ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ</p>";
        return;
    }

    const filtered = teachersData.filter(t => {
        if (t.teacher_type !== type) return false;

        const tSub = (t.subject || "").trim().toLowerCase();
        const tMed = (t.medium || "").trim().toLowerCase();
        const tCurr = (t.current_district || "").trim().toLowerCase();
        const tPref = (t.preferred_district || "").trim().toLowerCase();

        const subMatch = !sub || tSub === sub;
        const medMatch = !med || tMed === med;
        const matchIncoming = !myCurr || tPref === myCurr;
        const matchOutgoing = !myPref || tCurr === myPref;

        return subMatch && medMatch && matchIncoming && matchOutgoing;
    });

    resultsHeader.style.display = "block";
    resultsHeader.textContent = `ಫಲಿತಾಂಶಗಳು (Results): ${filtered.length}`;
    displayTeachers(filtered, myCurr, myPref);
}

function displayTeachers(list, myCurr, myPref) {
    const container = document.getElementById("teachers-list");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p style='text-align:center; font-weight:bold; color:#555;'>ಯಾವುದೇ ಶಿಕ್ಷಕರು ಸಿಗಲಿಲ್ಲ (No teachers found)</p>";
        return;
    }

    list.forEach(t => {
        const isDirectMutual = myCurr && myPref &&
            (t.preferred_district || "").trim().toLowerCase() === myCurr &&
            (t.current_district || "").trim().toLowerCase() === myPref;

        const cleanSub = (t.subject || "").replace(/^GPT\s+|^PST\s+/i, "");
        const kanMed = getKannadaMedium(t.medium);
        
        const currTalukFormatted = formatTaluk(t.current_taluk);
        const currDistFormatted = formatDistrict(t.current_district);
        const prefDistFormatted = formatDistrict(t.preferred_district);
        
        let prefTalukFormatted = "";
        if (t.preferred_taluk && t.preferred_taluk !== "All") {
            const talukParts = t.preferred_taluk.split(",").map(item => formatTaluk(item.trim())).filter(Boolean);
            if (talukParts.length > 0) {
                prefTalukFormatted = ` - ${talukParts.join(", ")}`;
            }
        }

        const card = document.createElement("div");
        card.className = "teacher-card";
        card.innerHTML = `
            <span class="match-badge ${isDirectMutual ? '' : 'partial'}">
                ${isDirectMutual ? '✨ Direct Mutual Match' : '✨ Transfer Match'}
            </span>
            <h3>${t.name}</h3>
            <div class="card-details">
                <p class="muted-line">ವಿಷಯ: ${cleanSub} | ಮಾಧ್ಯಮ: ${kanMed} • Batch ${t.batch_year || '-'}</p>
                <p>🏫 ಶಾಲೆ / ಕ್ಲಸ್ಟರ್: ${t.current_school || '-'}</p>
                <p>ಪ್ರಸ್ತುತ: ${currTalukFormatted}, ${currDistFormatted}</p>
                <p>ಬಯಸುವ: ${prefDistFormatted}${prefTalukFormatted}</p>
            </div>
            <a href="https://wa.me/91${t.whatsapp}?text=ನಮಸ್ಕಾರ%20${encodeURIComponent(t.name)},%20ಪರಸ್ಪರ%20ವರ್ಗಾವಣೆ%20(Mutual%20Transfer)%20ಪೋರ್ಟಲ್%20ಮೂಲಕ%20ನಿಮ್ಮ%20ವಿವರಗಳನ್ನು%20ನೋಡಿದೆ." target="_blank" class="whatsapp-btn">
                WhatsApp ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ
            </a>
        `;
        container.appendChild(card);
    });
}

// ============================================================================
// ========== BẢNG TRA CỨU QUỐC GIA TĨNH (STATIC COUNTRY LOOKUP TABLE) ==========
// ============================================================================
// Thay thế API restcountries.com bị chặn CORS. Chứa thông tin: cca2 -> cca3, tên tiếng Việt, tọa độ.

var COUNTRY_DATA = {
    // --- Châu Á (Asia) ---
    "VN": { cca3: "VNM", nameVi: "Việt Nam", nameEn: "Vietnam", latlng: [16.1667, 107.8333] },
    "JP": { cca3: "JPN", nameVi: "Nhật Bản", nameEn: "Japan", latlng: [36.0, 138.0] },
    "KR": { cca3: "KOR", nameVi: "Hàn Quốc", nameEn: "South Korea", latlng: [37.0, 127.5] },
    "KP": { cca3: "PRK", nameVi: "Triều Tiên", nameEn: "North Korea", latlng: [40.0, 127.0] },
    "CN": { cca3: "CHN", nameVi: "Trung Quốc", nameEn: "China", latlng: [35.0, 105.0] },
    "TW": { cca3: "TWN", nameVi: "Đài Loan", nameEn: "Taiwan", latlng: [23.5, 121.0] },
    "TH": { cca3: "THA", nameVi: "Thái Lan", nameEn: "Thailand", latlng: [15.0, 100.0] },
    "LA": { cca3: "LAO", nameVi: "Lào", nameEn: "Laos", latlng: [18.0, 105.0] },
    "KH": { cca3: "KHM", nameVi: "Campuchia", nameEn: "Cambodia", latlng: [13.0, 105.0] },
    "MM": { cca3: "MMR", nameVi: "Myanmar", nameEn: "Myanmar", latlng: [22.0, 98.0] },
    "MY": { cca3: "MYS", nameVi: "Malaysia", nameEn: "Malaysia", latlng: [2.5, 112.5] },
    "SG": { cca3: "SGP", nameVi: "Singapore", nameEn: "Singapore", latlng: [1.3667, 103.8] },
    "ID": { cca3: "IDN", nameVi: "Indonesia", nameEn: "Indonesia", latlng: [-5.0, 120.0] },
    "PH": { cca3: "PHL", nameVi: "Philippines", nameEn: "Philippines", latlng: [13.0, 122.0] },
    "IN": { cca3: "IND", nameVi: "Ấn Độ", nameEn: "India", latlng: [20.0, 77.0] },
    "PK": { cca3: "PAK", nameVi: "Pakistan", nameEn: "Pakistan", latlng: [30.0, 70.0] },
    "BD": { cca3: "BGD", nameVi: "Bangladesh", nameEn: "Bangladesh", latlng: [24.0, 90.0] },
    "LK": { cca3: "LKA", nameVi: "Sri Lanka", nameEn: "Sri Lanka", latlng: [7.0, 81.0] },
    "NP": { cca3: "NPL", nameVi: "Nepal", nameEn: "Nepal", latlng: [28.0, 84.0] },
    "MN": { cca3: "MNG", nameVi: "Mông Cổ", nameEn: "Mongolia", latlng: [46.0, 105.0] },
    "AF": { cca3: "AFG", nameVi: "Afghanistan", nameEn: "Afghanistan", latlng: [33.0, 65.0] },
    "IQ": { cca3: "IRQ", nameVi: "Iraq", nameEn: "Iraq", latlng: [33.0, 44.0] },
    "IR": { cca3: "IRN", nameVi: "Iran", nameEn: "Iran", latlng: [32.0, 53.0] },
    "SA": { cca3: "SAU", nameVi: "Ả Rập Xê Út", nameEn: "Saudi Arabia", latlng: [25.0, 45.0] },
    "AE": { cca3: "ARE", nameVi: "UAE", nameEn: "United Arab Emirates", latlng: [24.0, 54.0] },
    "IL": { cca3: "ISR", nameVi: "Israel", nameEn: "Israel", latlng: [31.5, 34.75] },
    "TR": { cca3: "TUR", nameVi: "Thổ Nhĩ Kỳ", nameEn: "Turkey", latlng: [39.0, 35.0] },
    "KZ": { cca3: "KAZ", nameVi: "Kazakhstan", nameEn: "Kazakhstan", latlng: [48.0, 68.0] },
    "UZ": { cca3: "UZB", nameVi: "Uzbekistan", nameEn: "Uzbekistan", latlng: [41.0, 64.0] },

    // --- Châu Âu (Europe) ---
    "GB": { cca3: "GBR", nameVi: "Anh", nameEn: "United Kingdom", latlng: [54.0, -2.0] },
    "FR": { cca3: "FRA", nameVi: "Pháp", nameEn: "France", latlng: [46.0, 2.0] },
    "DE": { cca3: "DEU", nameVi: "Đức", nameEn: "Germany", latlng: [51.0, 9.0] },
    "IT": { cca3: "ITA", nameVi: "Ý", nameEn: "Italy", latlng: [42.8333, 12.8333] },
    "ES": { cca3: "ESP", nameVi: "Tây Ban Nha", nameEn: "Spain", latlng: [40.0, -4.0] },
    "PT": { cca3: "PRT", nameVi: "Bồ Đào Nha", nameEn: "Portugal", latlng: [39.5, -8.0] },
    "NL": { cca3: "NLD", nameVi: "Hà Lan", nameEn: "Netherlands", latlng: [52.5, 5.75] },
    "BE": { cca3: "BEL", nameVi: "Bỉ", nameEn: "Belgium", latlng: [50.8333, 4.0] },
    "CH": { cca3: "CHE", nameVi: "Thụy Sĩ", nameEn: "Switzerland", latlng: [47.0, 8.0] },
    "AT": { cca3: "AUT", nameVi: "Áo", nameEn: "Austria", latlng: [47.3333, 13.3333] },
    "PL": { cca3: "POL", nameVi: "Ba Lan", nameEn: "Poland", latlng: [52.0, 20.0] },
    "CZ": { cca3: "CZE", nameVi: "Séc", nameEn: "Czech Republic", latlng: [49.75, 15.5] },
    "SE": { cca3: "SWE", nameVi: "Thụy Điển", nameEn: "Sweden", latlng: [62.0, 15.0] },
    "NO": { cca3: "NOR", nameVi: "Na Uy", nameEn: "Norway", latlng: [62.0, 10.0] },
    "FI": { cca3: "FIN", nameVi: "Phần Lan", nameEn: "Finland", latlng: [64.0, 26.0] },
    "DK": { cca3: "DNK", nameVi: "Đan Mạch", nameEn: "Denmark", latlng: [56.0, 10.0] },
    "IE": { cca3: "IRL", nameVi: "Ireland", nameEn: "Ireland", latlng: [53.0, -8.0] },
    "GR": { cca3: "GRC", nameVi: "Hy Lạp", nameEn: "Greece", latlng: [39.0, 22.0] },
    "UA": { cca3: "UKR", nameVi: "Ukraine", nameEn: "Ukraine", latlng: [49.0, 32.0] },
    "RO": { cca3: "ROU", nameVi: "Romania", nameEn: "Romania", latlng: [46.0, 25.0] },
    "HU": { cca3: "HUN", nameVi: "Hungary", nameEn: "Hungary", latlng: [47.0, 20.0] },
    "RU": { cca3: "RUS", nameVi: "Nga", nameEn: "Russia", latlng: [60.0, 100.0] },
    "RS": { cca3: "SRB", nameVi: "Serbia", nameEn: "Serbia", latlng: [44.0, 21.0] },
    "HR": { cca3: "HRV", nameVi: "Croatia", nameEn: "Croatia", latlng: [45.1667, 15.5] },
    "BG": { cca3: "BGR", nameVi: "Bulgaria", nameEn: "Bulgaria", latlng: [43.0, 25.0] },
    "SK": { cca3: "SVK", nameVi: "Slovakia", nameEn: "Slovakia", latlng: [48.6667, 19.5] },
    "IS": { cca3: "ISL", nameVi: "Iceland", nameEn: "Iceland", latlng: [65.0, -18.0] },

    // --- Châu Mỹ (Americas) ---
    "US": { cca3: "USA", nameVi: "Hoa Kỳ", nameEn: "United States", latlng: [38.0, -97.0] },
    "CA": { cca3: "CAN", nameVi: "Canada", nameEn: "Canada", latlng: [60.0, -95.0] },
    "MX": { cca3: "MEX", nameVi: "Mexico", nameEn: "Mexico", latlng: [23.0, -102.0] },
    "BR": { cca3: "BRA", nameVi: "Brazil", nameEn: "Brazil", latlng: [-10.0, -55.0] },
    "AR": { cca3: "ARG", nameVi: "Argentina", nameEn: "Argentina", latlng: [-34.0, -64.0] },
    "CL": { cca3: "CHL", nameVi: "Chile", nameEn: "Chile", latlng: [-30.0, -71.0] },
    "CO": { cca3: "COL", nameVi: "Colombia", nameEn: "Colombia", latlng: [4.0, -72.0] },
    "PE": { cca3: "PER", nameVi: "Peru", nameEn: "Peru", latlng: [-10.0, -76.0] },
    "VE": { cca3: "VEN", nameVi: "Venezuela", nameEn: "Venezuela", latlng: [8.0, -66.0] },
    "EC": { cca3: "ECU", nameVi: "Ecuador", nameEn: "Ecuador", latlng: [-2.0, -77.5] },
    "CU": { cca3: "CUB", nameVi: "Cuba", nameEn: "Cuba", latlng: [21.5, -80.0] },
    "PA": { cca3: "PAN", nameVi: "Panama", nameEn: "Panama", latlng: [9.0, -80.0] },
    "UY": { cca3: "URY", nameVi: "Uruguay", nameEn: "Uruguay", latlng: [-33.0, -56.0] },
    "PY": { cca3: "PRY", nameVi: "Paraguay", nameEn: "Paraguay", latlng: [-23.0, -58.0] },
    "BO": { cca3: "BOL", nameVi: "Bolivia", nameEn: "Bolivia", latlng: [-17.0, -65.0] },

    // --- Châu Phi (Africa) ---
    "EG": { cca3: "EGY", nameVi: "Ai Cập", nameEn: "Egypt", latlng: [27.0, 30.0] },
    "ZA": { cca3: "ZAF", nameVi: "Nam Phi", nameEn: "South Africa", latlng: [-29.0, 24.0] },
    "NG": { cca3: "NGA", nameVi: "Nigeria", nameEn: "Nigeria", latlng: [10.0, 8.0] },
    "KE": { cca3: "KEN", nameVi: "Kenya", nameEn: "Kenya", latlng: [1.0, 38.0] },
    "MA": { cca3: "MAR", nameVi: "Morocco", nameEn: "Morocco", latlng: [32.0, -5.0] },
    "DZ": { cca3: "DZA", nameVi: "Algeria", nameEn: "Algeria", latlng: [28.0, 3.0] },
    "TN": { cca3: "TUN", nameVi: "Tunisia", nameEn: "Tunisia", latlng: [34.0, 9.0] },
    "GH": { cca3: "GHA", nameVi: "Ghana", nameEn: "Ghana", latlng: [8.0, -2.0] },
    "ET": { cca3: "ETH", nameVi: "Ethiopia", nameEn: "Ethiopia", latlng: [8.0, 38.0] },
    "TZ": { cca3: "TZA", nameVi: "Tanzania", nameEn: "Tanzania", latlng: [-6.0, 35.0] },
    "CD": { cca3: "COD", nameVi: "Congo", nameEn: "DR Congo", latlng: [0.0, 25.0] },
    "AO": { cca3: "AGO", nameVi: "Angola", nameEn: "Angola", latlng: [-12.5, 18.5] },
    "LY": { cca3: "LBY", nameVi: "Libya", nameEn: "Libya", latlng: [25.0, 17.0] },
    "SD": { cca3: "SDN", nameVi: "Sudan", nameEn: "Sudan", latlng: [15.0, 30.0] },

    // --- Châu Đại Dương (Oceania) ---
    "AU": { cca3: "AUS", nameVi: "Úc", nameEn: "Australia", latlng: [-27.0, 133.0] },
    "NZ": { cca3: "NZL", nameVi: "New Zealand", nameEn: "New Zealand", latlng: [-42.0, 174.0] },
    "FJ": { cca3: "FJI", nameVi: "Fiji", nameEn: "Fiji", latlng: [-18.0, 175.0] },
    "PG": { cca3: "PNG", nameVi: "Papua New Guinea", nameEn: "Papua New Guinea", latlng: [-6.0, 147.0] }
};

/**
 * Tìm kiếm quốc gia theo tên (hỗ trợ cả tiếng Việt và tiếng Anh, tìm kiếm mờ)
 * @param {string} name - Tên quốc gia người dùng nhập
 * @returns {Object|null} Đối tượng chứa thông tin quốc gia hoặc null nếu không tìm thấy
 */
function findCountryByName(name) {
    const searchName = name.trim().toLowerCase();
    
    // Tìm kiếm chính xác trước (exact match)
    for (const [cca2, data] of Object.entries(COUNTRY_DATA)) {
        if (
            data.nameEn.toLowerCase() === searchName ||
            data.nameVi.toLowerCase() === searchName ||
            cca2.toLowerCase() === searchName ||
            data.cca3.toLowerCase() === searchName
        ) {
            return { cca2, ...data };
        }
    }
    
    // Tìm kiếm mờ (fuzzy/partial match)
    for (const [cca2, data] of Object.entries(COUNTRY_DATA)) {
        if (
            data.nameEn.toLowerCase().includes(searchName) ||
            data.nameVi.toLowerCase().includes(searchName) ||
            searchName.includes(data.nameEn.toLowerCase()) ||
            searchName.includes(data.nameVi.toLowerCase())
        ) {
            return { cca2, ...data };
        }
    }
    
    return null;
}

/**
 * Tìm quốc gia theo mã cca2 (2 ký tự)
 * @param {string} code - Mã quốc gia 2 ký tự (VD: 'VN', 'JP')
 * @returns {Object|null}
 */
function findCountryByCode(code) {
    const upperCode = code.toUpperCase();
    if (COUNTRY_DATA[upperCode]) {
        return { cca2: upperCode, ...COUNTRY_DATA[upperCode] };
    }
    return null;
}

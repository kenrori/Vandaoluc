// PROTOTYPE - NOT FOR PRODUCTION
// Question: Hành trình Luyện Khí → Tiên có giữ người chơi chơi tiếp khi mỗi vùng mở kỳ ngộ, người, tông môn và một boss buộc phối hợp mọi thứ đã học?
// Date: 2026-11-30
// The game's content: realms and their regions, the 10 Đạo, 10 weapon schools (weapons are
// generated from these tables), manuals, companions, sects and encounters. Numbers that a
// designer tunes live in config.js; these are names, kinds and multipliers of shape.
'use strict';

// Elements: one per Đạo, plus 'none' for neutral weapons and enemies' plain hits.
// color: swatch (art bible §4) · glow: for effects and text on dark when the swatch is dark · glyph: the
// Hán character shown with numbers and icons (colourblind backup) · ink: text on parchment.
const ELEMENTS = {
  kim: { name: 'Kim', color: '#dcdfe4', glyph: '金', ink: '#5a6068' }, moc: { name: 'Mộc', color: '#6cc26a', glyph: '木', ink: '#2f7a32' },
  thuy: { name: 'Thủy', color: '#4aa8e8', glyph: '水', ink: '#1f6aa8' }, hoa: { name: 'Hỏa', color: '#f0643c', glyph: '火', ink: '#b8401c' },
  tho: { name: 'Thổ', color: '#c29455', glyph: '土', ink: '#7a5426' }, loi: { name: 'Lôi', color: '#b48cff', glyph: '雷', ink: '#6a3ab8' },
  phong: { name: 'Phong', color: '#7fe3cf', glyph: '風', ink: '#1a7a6a' }, bang: { name: 'Băng', color: '#bfeaff', glyph: '冰', ink: '#3a7aa0' },
  sat: { name: 'Sát', color: '#b8203e', glyph: '殺', ink: '#9a1a32' }, khong: { name: 'Hư Không', color: '#4a3f6b', glow: '#d6b8ff', glyph: '空', ink: '#4a3f6b' },
  none: { name: 'Vô', color: '#e8e2d0', glyph: '', ink: '#6a5a4a' },
};

const REALMS = ['Luyện Khí', 'Trúc Cơ', 'Kim Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Độ Kiếp'];
const LAYER_NAMES = ['Nhất', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Lục', 'Thất', 'Bát', 'Cửu'];

// ---- Skills ---------------------------------------------------------------------------------
// A skill: name, cd (turns), target 'one' | 'all' | 'rand' | 'self', mult (× attack), hits,
// and effects. eff on the target(s), self on the cultivator. Effects:
//   defDown/atkDown [turns, share] · burn/poison [turns, share of atk per turn] · stun [chance]
//   slow [charge removed] · shield [share of max HP] · heal [share of max HP] · regen [turns, share]
//   atkUp/defUp [turns, share] · cut [turns, damage taken cut] · haste [turns] · gauge [amount]
//   pierce [share of def ignored] · crit [added chance] · trueDmg (ignores resist and def)
//   execute [mult when target under 30% HP] · lifesteal [share] · cleanse · selfDmg [share max HP]
//   detonate (burn left × 1.0 dealt now) · freezeIfSlowed · defScale (adds def×2 to the hit)
const DAOS = [
  { id: 'kim', name: 'Kim Đạo', way: 'Phá giáp — xé phòng thủ, chí mạng xuyên giáp',
    passive: 'Chí mạng +10%, xuyên 15% phòng thủ (+2%/ngộ)',
    skills: [
      { name: 'Canh Kim Phá Giáp', cd: 3, target: 'one', mult: 1.8, hits: 1, eff: { defDown: [3, 0.3] } },
      { name: 'Vạn Kim Quy Tông', cd: 4, target: 'one', mult: 3.0, hits: 1, eff: { crit: 0.5 } },
    ] },
  { id: 'moc', name: 'Mộc Đạo', way: 'Sinh trưởng — hồi phục bền bỉ, gai phản đòn',
    passive: 'Hồi 2% máu mỗi lượt, phản 10% sát thương nhận',
    skills: [
      { name: 'Khô Mộc Phùng Xuân', cd: 4, target: 'self', self: { heal: 0.16, regen: [3, 0.05] } },
      { name: 'Đằng Mạn Triền Thân', cd: 3, target: 'all', mult: 1.1, hits: 1, eff: { atkDown: [2, 0.25] } },
    ] },
  { id: 'thuy', name: 'Thủy Đạo', way: 'Nhu thắng cương — khiên nước, hút máu',
    passive: 'Hút 6% sát thương gây ra',
    skills: [
      { name: 'Thủy Kính Hộ Thân', cd: 4, target: 'self', self: { shield: 0.25 } },
      { name: 'Thiên Hà Đảo Quyển', cd: 3, target: 'all', mult: 1.4, hits: 1, eff: { lifesteal: 0.3 } },
    ] },
  { id: 'hoa', name: 'Hỏa Đạo', way: 'Thiêu đốt — chồng lửa rồi kích nổ',
    passive: 'Đòn thường 30% gây bỏng; bỏng mạnh hơn 20%',
    skills: [
      { name: 'Liệt Diễm Phần Thiên', cd: 3, target: 'all', mult: 1.2, hits: 1, eff: { burn: [3, 0.35] } },
      { name: 'Hỏa Long Thôn Thiên', cd: 4, target: 'one', mult: 2.2, hits: 1, eff: { detonate: 1 } },
    ] },
  { id: 'tho', name: 'Thổ Đạo', way: 'Vững như núi — phòng thủ thành sức đánh',
    passive: 'Phòng thủ +20%',
    skills: [
      { name: 'Hậu Thổ Kim Thân', cd: 4, target: 'self', self: { defUp: [3, 0.6], cut: [3, 0.2] } },
      { name: 'Sơn Băng Địa Liệt', cd: 3, target: 'one', mult: 1.5, hits: 1, eff: { defScale: 1, stun: 0.3 } },
    ] },
  { id: 'loi', name: 'Lôi Đạo', way: 'Bùng nổ — đánh nhiều lần, làm tê liệt',
    passive: 'Đòn thường 30% đánh thêm một lần',
    skills: [
      { name: 'Cửu Tiêu Lôi Phạt', cd: 3, target: 'rand', mult: 0.6, hits: 4, eff: { stun: 0.18 } },
      { name: 'Lôi Đình Vạn Quân', cd: 4, target: 'one', mult: 2.4, hits: 1, self: { gauge: 20 } },
    ] },
  { id: 'phong', name: 'Phong Đạo', way: 'Tốc độ — hành động thêm, né tránh',
    passive: 'Né 12% đòn đánh',
    skills: [
      { name: 'Phong Hành Thuật', cd: 5, target: 'self', self: { haste: [2] } },
      { name: 'Phong Nhận Loạn Vũ', cd: 3, target: 'rand', mult: 0.42, hits: 6 },
    ] },
  { id: 'bang', name: 'Băng Đạo', way: 'Đóng băng — làm chậm đòn tụ lực của địch',
    passive: 'Đòn đánh 20% làm địch mất 1 tụ lực',
    skills: [
      { name: 'Băng Phong Thiên Lý', cd: 3, target: 'all', mult: 1.1, hits: 1, eff: { slow: 1 } },
      { name: 'Hàn Băng Kiếm Trận', cd: 4, target: 'one', mult: 2.0, hits: 1, eff: { freezeIfSlowed: 1 } },
    ] },
  { id: 'sat', name: 'Sát Đạo', way: 'Sát phạt — đổi máu lấy sát thương, kết liễu',
    passive: 'Sát thương chí mạng +30%, chí mạng +5%',
    skills: [
      { name: 'Sát Ý Ngưng Thần', cd: 4, target: 'self', self: { atkUp: [2, 0.5], selfDmg: 0.08 } },
      { name: 'Đoạt Mệnh Nhất Kích', cd: 3, target: 'one', mult: 2.4, hits: 1, eff: { execute: 2 } },
    ] },
  { id: 'khong', name: 'Hư Không Đạo', way: 'Hư không — xuyên mọi kháng tính, khóa không gian',
    passive: 'Thanh tuyệt kỹ tăng nhanh hơn 30%',
    skills: [
      { name: 'Hư Không Trảm', cd: 3, target: 'one', mult: 1.9, hits: 1, eff: { trueDmg: 1 } },
      { name: 'Không Gian Phong Tỏa', cd: 6, target: 'all', mult: 0.5, hits: 1, eff: { stun: 1 } },
    ] },
];
const DAO_BY_ID = Object.fromEntries(DAOS.map(d => [d.id, d]));

// ---- Weapon schools: each makes 36 weapons (9 tiers × 4: three Đạo-bound and one Vô Cực) ----
const SCHOOLS = [
  { id: 'kiem', name: 'Kiếm', noun: 'Kiếm', daos: ['kim', 'phong', 'bang'],
    skill: { name: 'Kiếm Khí Tam Liên', cd: 2, target: 'one', mult: 0.7, hits: 3 } },
  { id: 'dao', name: 'Đao', noun: 'Đao', daos: ['sat', 'tho', 'hoa'],
    skill: { name: 'Khai Sơn Trảm', cd: 3, target: 'one', mult: 2.2, hits: 1, eff: { defDown: [2, 0.2] } } },
  { id: 'thuong', name: 'Thương', noun: 'Thương', daos: ['kim', 'loi', 'sat'],
    skill: { name: 'Xuyên Vân Thứ', cd: 2, target: 'one', mult: 1.8, hits: 1, eff: { pierce: 0.6 } } },
  { id: 'cung', name: 'Cung', noun: 'Cung', daos: ['phong', 'loi', 'moc'],
    skill: { name: 'Liên Châu Tiễn', cd: 2, target: 'rand', mult: 0.36, hits: 5, eff: { crit: 0.2 } } },
  { id: 'quyen', name: 'Quyền Sáo', noun: 'Quyền Sáo', daos: ['tho', 'hoa', 'kim'],
    skill: { name: 'Băng Sơn Quyền', cd: 3, target: 'one', mult: 1.5, hits: 1, self: { gauge: 30 } } },
  { id: 'phien', name: 'Phiến', noun: 'Phiến', daos: ['phong', 'thuy', 'hoa'],
    skill: { name: 'Phong Tỏa Phiến', cd: 3, target: 'all', mult: 0.6, hits: 1, eff: { atkDown: [2, 0.3] } } },
  { id: 'cam', name: 'Cầm', noun: 'Cầm', daos: ['thuy', 'moc', 'bang'],
    skill: { name: 'Thanh Tâm Khúc', cd: 4, target: 'self', self: { heal: 0.12, cleanse: 1, atkUp: [2, 0.2] } } },
  { id: 'phu', name: 'Phù Lục', noun: 'Phù', daos: ['hoa', 'loi', 'khong'],
    skill: { name: 'Liệt Hỏa Phù', cd: 3, target: 'all', mult: 0.8, hits: 1, eff: { burn: [3, 0.3] } } },
  { id: 'tran', name: 'Trận Kỳ', noun: 'Trận Kỳ', daos: ['tho', 'bang', 'khong'],
    skill: { name: 'Hộ Sơn Đại Trận', cd: 4, target: 'self', self: { shield: 0.2, defUp: [2, 0.3] } } },
  { id: 'am', name: 'Ám Khí', noun: 'Châm', daos: ['sat', 'thuy', 'moc'],
    skill: { name: 'Đoạn Hồn Độc Châm', cd: 2, target: 'one', mult: 1.0, hits: 1, eff: { poison: [4, 0.3] } } },
];
const SCHOOL_BY_ID = Object.fromEntries(SCHOOLS.map(s => [s.id, s]));
// tier materials (one per realm) and the Đạo prefix of a bound weapon
const MATERIALS = ['Mộc', 'Thanh Đồng', 'Huyền Thiết', 'Hàn Ngọc', 'Xích Kim', 'Tinh Thần', 'Long Cốt', 'Hỗn Nguyên', 'Thái Hư'];
const DAO_PREFIX = { kim: 'Canh Kim', moc: 'Thanh Mộc', thuy: 'Huyền Thủy', hoa: 'Liệt Diễm', tho: 'Hậu Thổ',
  loi: 'Lôi Văn', phong: 'Lưu Phong', bang: 'Hàn Sương', sat: 'Huyết Sát', khong: 'Hư Không' };
const RARITIES = [
  { name: 'Phàm', mult: 1.0, color: '#d8d2c0', weight: 50 },
  { name: 'Linh', mult: 1.2, color: '#7fd18b', weight: 28 },
  { name: 'Bảo', mult: 1.45, color: '#6fb7ff', weight: 14 },
  { name: 'Huyền', mult: 1.75, color: '#c48bff', weight: 6 },
  { name: 'Tiên', mult: 2.15, color: '#ffcf4a', weight: 2 },
];
// The 360 base weapons: id = school:tier:variant (variant 0..2 bound to school.daos, 3 = Vô Cực)
function weaponBase(schoolId, tier, variant) {
  const s = SCHOOL_BY_ID[schoolId];
  const dao = variant < 3 ? s.daos[variant] : 'all';
  const name = variant < 3
    ? `${DAO_PREFIX[dao]} ${MATERIALS[tier]} ${s.noun}`
    : `Vô Cực ${MATERIALS[tier]} ${s.noun}`;
  return { school: schoolId, tier, variant, dao, name };
}
const WEAPON_COUNT = SCHOOLS.length * MATERIALS.length * 4;

// ---- Manuals (công pháp): two found in each region, one known from the start ------------
// bonus per level: hp, atk, def, crit, tuvi, gauge, lifesteal, stones (shares)
const MANUALS = [
  { id: 'danKhi', name: 'Dẫn Khí Quyết', tier: 0, bonus: { tuvi: 0.05, hp: 0.02 },
    skill: { name: 'Vận Khí Điều Tức', cd: 4, target: 'self', self: { gauge: 25, shield: 0.08 } } },
  { id: 'thanhVan', name: 'Thanh Vân Kiếm Quyết', tier: 0, bonus: { atk: 0.04 },
    skill: { name: 'Thanh Vân Nhất Kiếm', cd: 3, target: 'one', mult: 2.0, hits: 1 } },
  { id: 'kimCuong', name: 'Kim Cương Thể Quyết', tier: 1, bonus: { def: 0.05, hp: 0.03 },
    skill: { name: 'Kim Cương Hộ Thể', cd: 4, target: 'self', self: { cut: [2, 0.4] } } },
  { id: 'huyenThuy', name: 'Huyền Thủy Chân Kinh', tier: 1, bonus: { hp: 0.05 },
    skill: { name: 'Huyền Thủy Hộ Tâm', cd: 4, target: 'self', self: { heal: 0.1, cleanse: 1 } } },
  { id: 'vongTinh', name: 'Thái Thượng Vong Tình Lục', tier: 2, bonus: { crit: 0.02 },
    skill: { name: 'Vong Tình Nhất Chỉ', cd: 4, target: 'one', mult: 2.4, hits: 1, eff: { crit: 1 } } },
  { id: 'huyetMa', name: 'Huyết Ma Công', tier: 2, bonus: { atk: 0.05, lifesteal: 0.015 },
    skill: { name: 'Huyết Tế', cd: 6, target: 'self', self: { selfDmg: 0.1, gauge: 100 } } },
  { id: 'cuuChuyen', name: 'Cửu Chuyển Huyền Công', tier: 3, bonus: { hp: 0.025, atk: 0.025, def: 0.025 },
    skill: { name: 'Cửu Chuyển Kim Thân', cd: 5, target: 'self', self: { defUp: [2, 0.8] } } },
  { id: 'uMinh', name: 'U Minh Quỷ Lục', tier: 3, bonus: { atk: 0.04 },
    skill: { name: 'U Minh Quỷ Trảo', cd: 3, target: 'all', mult: 1.3, hits: 1, eff: { poison: [3, 0.25] } } },
  { id: 'daiNhat', name: 'Đại Nhật Như Lai Kinh', tier: 4, bonus: { hp: 0.06 },
    skill: { name: 'Đại Nhật Phổ Chiếu', cd: 4, target: 'all', mult: 1.8, hits: 1 } },
  { id: 'thienDien', name: 'Thiên Diễn Thần Toán', tier: 4, bonus: { gauge: 0.05 },
    skill: { name: 'Thiên Cơ Diễn Toán', cd: 5, target: 'all', mult: 0.3, hits: 1, eff: { slow: 2 } } },
  { id: 'huKhong', name: 'Hư Không Tàng Kinh', tier: 5, bonus: { def: 0.04, gauge: 0.03 },
    skill: { name: 'Thuấn Tức Thiên Lý', cd: 4, target: 'self', self: { cut: [1, 0.9], gauge: 20 } } },
  { id: 'vanKiem', name: 'Vạn Kiếm Quy Tông Quyết', tier: 5, bonus: { atk: 0.06 },
    skill: { name: 'Vạn Kiếm Tề Phát', cd: 4, target: 'rand', mult: 0.4, hits: 8 } },
  { id: 'batDiet', name: 'Bất Diệt Thánh Thể', tier: 6, bonus: { hp: 0.07, def: 0.03 },
    skill: { name: 'Bất Diệt Kim Quang', cd: 5, target: 'self', self: { shield: 0.4 } } },
  { id: 'truTien', name: 'Tru Tiên Kiếm Quyết', tier: 6, bonus: { atk: 0.05, crit: 0.015 },
    skill: { name: 'Tru Tiên Nhất Kiếm', cd: 5, target: 'one', mult: 3.6, hits: 1 } },
  { id: 'honDon', name: 'Hỗn Độn Đạo Kinh', tier: 7, bonus: { hp: 0.03, atk: 0.03, def: 0.03, tuvi: 0.03 },
    skill: { name: 'Hỗn Độn Khai Thiên', cd: 5, target: 'all', mult: 2.5, hits: 1, eff: { trueDmg: 1 } } },
  { id: 'luanHoi', name: 'Luân Hồi Ấn', tier: 7, bonus: { lifesteal: 0.02, atk: 0.03 },
    skill: { name: 'Lục Đạo Luân Hồi', cd: 5, target: 'one', mult: 2.8, hits: 1, eff: { lifesteal: 0.5 } } },
  { id: 'thaiSo', name: 'Thái Sơ Bất Diệt Kinh', tier: 8, bonus: { hp: 0.08 },
    skill: { name: 'Thái Sơ Quy Nguyên', cd: 6, target: 'self', self: { heal: 0.3, cleanse: 1 } } },
  { id: 'thienDao', name: 'Thiên Đạo Chân Giải', tier: 8, bonus: { atk: 0.04, crit: 0.02, gauge: 0.03 },
    skill: { name: 'Thiên Đạo Phán Quyết', cd: 5, target: 'all', mult: 3.0, hits: 1 } },
];
const MANUAL_BY_ID = Object.fromEntries(MANUALS.map(m => [m.id, m]));

// ---- Enemy shapes: each kind has its own silhouette (art.js draws the archetype) -------------
// behavior: 'hit' one hit · 'multi' 2-3 small hits · 'poison' hit + poison · 'guard' high def,
// shields its allies · 'heal' heals the weakest ally · 'drain' steals life · 'charge' charges fast
// boss mech: 'enrage' (atk +50% under half) · 'shield' (absorbs every 3 turns) · 'armor' (def ×4
// until defDown) · 'summon' (calls wisps, heals) · 'rebirth' (rises once) · 'evade' (50% miss
// unless Lôi / Phong / Hư Không) · 'healblock' (no healing for 2 turns after its special)
// · 'rotate' (immune to a rotating element every 2 turns) · 'tribulation' (the final)
const REGIONS = [
  { realm: 0, name: 'Thanh Vân Sơn Cước', sky: ['#8fd3e6', '#e9f6f2'], hills: ['#5f9e8c', '#7db8a0', '#a8d4bd'], accent: '#e7b45a',
    grounds: ['Rừng Trúc Ngoại Vi', 'Lang Cốc', 'Hắc Phong Lĩnh'],
    enemies: [
      { name: 'Yêu Lang', shape: 'wolf', el: 'none', beh: 'hit', hp: 1, atk: 1, colors: ['#6d6a7a', '#3c3946'] },
      { name: 'Độc Thiềm', shape: 'toad', el: 'moc', beh: 'poison', hp: 0.9, atk: 0.8, colors: ['#7aa84a', '#3e5d22'] },
      { name: 'Thiết Bối Hầu', shape: 'ape', el: 'tho', beh: 'multi', hp: 1.2, atk: 0.9, colors: ['#9b7550', '#5a3f28'] },
    ],
    elite: { name: 'Huyết Nhãn Báo', shape: 'cat', el: 'sat', beh: 'charge', colors: ['#c0503a', '#4a1e18'] },
    boss: { name: 'Hắc Phong Lang Vương', shape: 'wolfking', el: 'phong', mech: 'enrage', weak: 'kim', resist: 'phong', colors: ['#2e2f45', '#a43c4f'] },
    town: 'Thanh Khê Trấn', mood: 'Gió núi thơm mùi trúc, tiếng suối reo dưới chân Thanh Vân.' },
  { realm: 1, name: 'Huyền Thủy Trạch', sky: ['#6fb2d6', '#d7eef5'], hills: ['#3f7f8f', '#5aa0a8', '#9bd0cc'], accent: '#7fd0ff',
    grounds: ['Lau Sậy Trạch', 'Đầm Sương', 'Long Uyên'],
    enemies: [
      { name: 'Thủy Xà', shape: 'serpent', el: 'thuy', beh: 'hit', hp: 1, atk: 1, colors: ['#3a8fb0', '#1d4b63'] },
      { name: 'Giáp Quy', shape: 'turtle', el: 'thuy', beh: 'guard', hp: 1.5, atk: 0.6, colors: ['#5f8f5a', '#2f4a2c'] },
      { name: 'Ngư Nhân', shape: 'fishman', el: 'thuy', beh: 'multi', hp: 1, atk: 1, colors: ['#4fb2a8', '#245a55'] },
    ],
    elite: { name: 'Tam Nhãn Thủy Quái', shape: 'squid', el: 'thuy', beh: 'drain', colors: ['#6a5fb0', '#2b2552'] },
    boss: { name: 'Hắc Giao', shape: 'dragon', el: 'thuy', mech: 'shield', weak: 'loi', resist: 'hoa', colors: ['#1c2c3c', '#56c2d8'] },
    town: 'Bích Ba Trấn', mood: 'Sương trắng phủ mặt nước, ngư thuyền neo dưới rặng liễu.' },
  { realm: 2, name: 'Xích Thạch Hoang Mạc', sky: ['#e8a868', '#f8e2c0'], hills: ['#b0663a', '#cf8a52', '#e8b884'], accent: '#ffb347',
    grounds: ['Cát Đỏ', 'Thạch Lâm', 'Phần Cốt Cốc'],
    enemies: [
      { name: 'Sa Hạt', shape: 'scorpion', el: 'tho', beh: 'poison', hp: 1, atk: 1, colors: ['#b5733a', '#5c3517'] },
      { name: 'Thạch Khôi', shape: 'golem', el: 'tho', beh: 'guard', hp: 1.6, atk: 0.8, colors: ['#8f8073', '#4a4038'] },
      { name: 'Hỏa Ưng', shape: 'bird', el: 'hoa', beh: 'multi', hp: 0.8, atk: 1.1, colors: ['#e0683a', '#7a2a12'] },
    ],
    elite: { name: 'Sa Mạc Ma Trùng', shape: 'worm', el: 'tho', beh: 'charge', colors: ['#c49a6a', '#5d3d22'] },
    boss: { name: 'Thiết Giáp Thạch Ma', shape: 'titan', el: 'tho', mech: 'armor', weak: 'moc', resist: 'tho', colors: ['#6b5d52', '#ff9a3c'] },
    town: 'Lạc Sa Trấn', mood: 'Gió cát rít qua những tháp đá đỏ, lạc đà nằm nghỉ dưới bóng thành.' },
  { realm: 3, name: 'U Minh Quỷ Lâm', sky: ['#4a3f6b', '#a99cc8'], hills: ['#2e2a48', '#453e68', '#6a5f8f'], accent: '#9fffc0',
    grounds: ['Rừng Đèn Lồng', 'Mộ Cổ', 'Âm Hồn Đàm'],
    enemies: [
      { name: 'Âm Hồn', shape: 'ghost', el: 'sat', beh: 'drain', hp: 0.9, atk: 1, colors: ['#bfe8ff', '#5a7fa8'] },
      { name: 'Thi Khôi', shape: 'zombie', el: 'none', beh: 'hit', hp: 1.3, atk: 1.1, colors: ['#7f9a7a', '#3d4a3a'] },
      { name: 'Quỷ Đằng', shape: 'plant', el: 'moc', beh: 'heal', hp: 1.1, atk: 0.7, colors: ['#4c7a4a', '#a23a6a'] },
    ],
    elite: { name: 'Huyết Biên Bức', shape: 'bat', el: 'sat', beh: 'drain', colors: ['#5a2a48', '#e04a6a'] },
    boss: { name: 'Quỷ Mẫu U Hồn', shape: 'witch', el: 'sat', mech: 'summon', weak: 'hoa', resist: 'sat', colors: ['#3a2a5a', '#9fffc0'] },
    town: 'Đăng Hỏa Trấn', mood: 'Đèn lồng xanh lập lòe giữa rừng, người trong trấn ít khi cười.' },
  { realm: 4, name: 'Viêm Hoàng Hỏa Sơn', sky: ['#d0503a', '#f7c08a'], hills: ['#5a2a22', '#8a3a28', '#c0603a'], accent: '#ffd25a',
    grounds: ['Dung Nham Lộ', 'Hỏa Diễm Cốc', 'Phượng Sào'],
    enemies: [
      { name: 'Hỏa Linh', shape: 'wisp', el: 'hoa', beh: 'multi', hp: 0.8, atk: 1.1, colors: ['#ffb03a', '#c0301a'] },
      { name: 'Nham Tích', shape: 'lizard', el: 'hoa', beh: 'hit', hp: 1.2, atk: 1, colors: ['#8a4030', '#ff7a3a'] },
      { name: 'Viêm Ma', shape: 'demon', el: 'hoa', beh: 'charge', hp: 1.1, atk: 1.2, colors: ['#5a1a1a', '#ff5a2a'] },
    ],
    elite: { name: 'Xích Diễm Sư', shape: 'lion', el: 'hoa', beh: 'multi', colors: ['#d86a2a', '#7a2a0a'] },
    boss: { name: 'Viêm Hoàng Phượng', shape: 'phoenix', el: 'hoa', mech: 'rebirth', weak: 'bang', resist: 'hoa', colors: ['#ff6a2a', '#ffd25a'] },
    town: 'Diễm Thành', mood: 'Mái ngói đen bóng vì tro, thợ rèn ở đây nổi danh khắp thiên hạ.' },
  { realm: 5, name: 'Hư Không Liệt Cốc', sky: ['#1a1c3a', '#5a5f9a'], hills: ['#2a2450', '#3a3270', '#5a4a9a'], accent: '#d6b8ff',
    grounds: ['Phù Thạch Hải', 'Liệt Không Đài', 'Tinh Hà Vực'],
    enemies: [
      { name: 'Hư Không Ngư', shape: 'voidfish', el: 'khong', beh: 'multi', hp: 0.9, atk: 1.1, colors: ['#8a7aff', '#2a1a6a'] },
      { name: 'Tinh Thạch Nhân', shape: 'crystal', el: 'kim', beh: 'guard', hp: 1.5, atk: 0.8, colors: ['#bfe8ff', '#4a6ab0'] },
      { name: 'Ảnh Ma', shape: 'shade', el: 'khong', beh: 'drain', hp: 1, atk: 1.1, colors: ['#3a2a5a', '#d6b8ff'] },
    ],
    elite: { name: 'Không Gian Trùng Mẫu', shape: 'beetle', el: 'khong', beh: 'charge', colors: ['#5a3a9a', '#ff8af0'] },
    boss: { name: 'Hư Không Ma Đồng', shape: 'eyeorb', el: 'khong', mech: 'evade', weak: 'loi', resist: 'khong', colors: ['#20183a', '#ff6ae0'] },
    town: 'Tinh Lạc Trấn', mood: 'Những hòn đảo đá trôi lơ lửng, đường đi là cầu ánh sao.' },
  { realm: 6, name: 'Huyết Hải Ma Vực', sky: ['#5a1a2a', '#c86a7a'], hills: ['#3a0a1a', '#5a1a2a', '#8a2a3a'], accent: '#ff5a6a',
    grounds: ['Huyết Sa Than', 'Cốt Lâm', 'Ma Tông Phế Tích'],
    enemies: [
      { name: 'Huyết Thi', shape: 'zombie2', el: 'sat', beh: 'drain', hp: 1.2, atk: 1, colors: ['#8a2a3a', '#2a0a10'] },
      { name: 'Cốt Long Ấu', shape: 'bonedrake', el: 'sat', beh: 'multi', hp: 1, atk: 1.1, colors: ['#e8dcc8', '#6a1a2a'] },
      { name: 'Ma Tu', shape: 'cultist', el: 'sat', beh: 'heal', hp: 1, atk: 1, colors: ['#2a1a2a', '#c0304a'] },
    ],
    elite: { name: 'Huyết Hải Yêu Cơ', shape: 'siren', el: 'thuy', beh: 'drain', colors: ['#c0304a', '#2a0a1a'] },
    boss: { name: 'Huyết Ma Lão Tổ', shape: 'bloodlord', el: 'sat', mech: 'healblock', weak: 'khong', resist: 'sat', colors: ['#3a0a10', '#ff3a4a'] },
    town: 'Hồng Liên Trấn', mood: 'Biển máu dậy sóng ngoài xa; trong trấn chỉ bán đan, không hỏi tên.' },
  { realm: 7, name: 'Cửu Thiên Long Cung', sky: ['#3a6ad8', '#e8f0ff'], hills: ['#c8a85a', '#e0c070', '#f4e4a8'], accent: '#ffe08a',
    grounds: ['Vân Hải Kiều', 'Long Môn', 'Cửu Long Điện'],
    enemies: [
      { name: 'Long Vệ', shape: 'dragonguard', el: 'kim', beh: 'guard', hp: 1.5, atk: 0.9, colors: ['#e0c070', '#6a4a1a'] },
      { name: 'Lôi Bằng', shape: 'thunderbird', el: 'loi', beh: 'multi', hp: 0.9, atk: 1.2, colors: ['#6a8aff', '#ffe85a'] },
      { name: 'Vân Lý', shape: 'koi', el: 'thuy', beh: 'heal', hp: 1, atk: 0.9, colors: ['#ff8a5a', '#ffffff'] },
    ],
    elite: { name: 'Kim Giáp Long Tướng', shape: 'dragonknight', el: 'kim', beh: 'charge', colors: ['#ffd24a', '#5a3a1a'] },
    boss: { name: 'Cửu Đầu Long Đế', shape: 'hydra', el: 'kim', mech: 'rotate', weak: 'none', resist: 'none', colors: ['#2a4a8a', '#ffd24a'] },
    town: 'Vân Đỉnh Thành', mood: 'Lầu ngọc trên mây, long ngâm vang vọng mỗi sáng sớm.' },
  { realm: 8, name: 'Thiên Kiếp Đài', sky: ['#20243a', '#8a90b8'], hills: ['#3a3e58', '#565a7a', '#8a8eaa'], accent: '#fff2a8',
    grounds: ['Lôi Vân Đạo', 'Tán Tiên Mộ', 'Thiên Môn Ngoại'],
    enemies: [
      { name: 'Lôi Linh', shape: 'lightningspirit', el: 'loi', beh: 'multi', hp: 0.9, atk: 1.2, colors: ['#fff2a8', '#6a6aff'] },
      { name: 'Tán Tiên Tàn Hồn', shape: 'wraith', el: 'khong', beh: 'drain', hp: 1.1, atk: 1.1, colors: ['#e8e8ff', '#5a5a8a'] },
      { name: 'Thiên Binh Khôi Lỗi', shape: 'puppet', el: 'kim', beh: 'guard', hp: 1.5, atk: 1, colors: ['#c8c8d8', '#4a4a6a'] },
    ],
    elite: { name: 'Kiếp Vân Thú', shape: 'cloudbeast', el: 'loi', beh: 'charge', colors: ['#4a4a6a', '#fff2a8'] },
    boss: { name: 'Tâm Kiếp Thiên Ma', shape: 'heavenlydemon', el: 'khong', mech: 'healblock', weak: 'none', resist: 'none', colors: ['#10101a', '#fff2a8'] },
    town: 'Tán Tiên Cư', mood: 'Mây sấm cuồn cuộn trên đỉnh đài; người đến đây không còn đường lui.' },
];

// ---- Companions (hồng nhan): one in each region; bound as đạo lữ at 100 affection ------------
const COMPANIONS = [
  { id: 'linhNhi', name: 'Tô Linh Nhi', title: 'Thiếu nữ hái thuốc', region: 0,
    hair: '#3a2418', robe: '#e8f4e0', trim: '#6cc26a', ornament: 'flower',
    buff: { alchemy: 0.15, pill: 0.1 }, buffText: 'Luyện đan +15% thành công, đan hồi máu +10%',
    lines: ['Đa tạ đạo hữu đã cứu mạng... thảo dược này, mong người nhận lấy.', 'Hôm nay ta tìm được một gốc linh chi, cho người đó.', 'Nếu người đi xa... nhớ quay về Thanh Khê.'] },
  { id: 'thanhTuyet', name: 'Lâm Thanh Tuyết', title: 'Thánh nữ Huyền Thủy Cung', region: 1,
    hair: '#1a1a2a', robe: '#dff2ff', trim: '#4aa8e8', ornament: 'pearl',
    buff: { hp: 0.08 }, buffText: 'Máu tối đa +8%',
    lines: ['Kiếm của ngươi còn thô, nhưng tâm thì không tệ.', 'Ngươi lại đến? ...Ngồi đi.', 'Sương trên hồ đẹp nhất lúc canh năm.'] },
  { id: 'moDungYen', name: 'Mộ Dung Yên', title: 'Kiếm tiên tử', region: 2,
    hair: '#5a1a1a', robe: '#fff4e8', trim: '#e0683a', ornament: 'pin',
    buff: { atk: 0.08 }, buffText: 'Công kích +8%',
    lines: ['Đấu với ta một trận, thắng thì ta nói tên.', 'Kiếm ý của ngươi tiến bộ rồi.', 'Cát sa mạc không giữ được dấu chân, nhưng ta nhớ.'] },
  { id: 'hoaMiNuong', name: 'Hoa Mị Nương', title: 'Hồ tộc công chúa', region: 3,
    hair: '#e8e0f0', robe: '#3a2a5a', trim: '#9fffc0', ornament: 'foxears',
    buff: { crit: 0.06 }, buffText: 'Chí mạng +6%',
    lines: ['Nhân loại... ngươi không sợ ta sao?', 'Đèn lồng ở đây là ta thắp đó.', 'Ở lại thêm chút nữa đi.'] },
  { id: 'hoaLinhNhi', name: 'Hỏa Linh Nhi', title: 'Phượng tộc thánh nữ', region: 4,
    hair: '#c0301a', robe: '#ffe8c8', trim: '#ffd25a', ornament: 'feather',
    buff: { tuvi: 0.12 }, buffText: 'Tu vi nhận được +12%',
    lines: ['Lửa của ta không đốt người tốt... chắc vậy.', 'Ngươi mạnh hơn lần trước rồi!', 'Cùng ta ngắm dung nham chảy ra biển nhé.'] },
  { id: 'nguyetHanSuong', name: 'Nguyệt Hàn Sương', title: 'Tinh Thần Các chủ', region: 5,
    hair: '#c8d8ff', robe: '#1a1c3a', trim: '#d6b8ff', ornament: 'moon',
    buff: { def: 0.1 }, buffText: 'Phòng thủ +10%',
    lines: ['Sao trời nói ngươi sẽ đến.', 'Mệnh số của ngươi... thú vị.', 'Ta đã tính, đêm nay không có sát kiếp.'] },
  { id: 'vanKhinhVu', name: 'Vân Khinh Vũ', title: 'Lạc phách ma nữ', region: 6,
    hair: '#1a0a10', robe: '#8a2a3a', trim: '#ff5a6a', ornament: 'veil',
    buff: { gauge: 0.1 }, buffText: 'Thanh tuyệt kỹ +10%',
    lines: ['Ta không phải người tốt. Ngươi chắc chưa?', 'Ở Huyết Hải, ngươi là người duy nhất không rút kiếm với ta.', 'Đi đâu thì mang ta theo.'] },
  { id: 'diepTuLang', name: 'Diệp Tử Lăng', title: 'Long cung công chúa', region: 7,
    hair: '#2a6a5a', robe: '#fff8e0', trim: '#ffd24a', ornament: 'horns',
    buff: { stones: 0.15 }, buffText: 'Linh thạch nhận được +15%',
    lines: ['Phụ vương bảo ta tránh xa người ngoài. Ta không nghe.', 'Ngọc này mang theo, gặp nguy thì bóp vỡ.', 'Mây ở Long Cung không bao giờ tan.'] },
  { id: 'thuongQuanDao', name: 'Thượng Quan Dao', title: 'Tán tiên thủ mộ', region: 8,
    hair: '#f0f0f8', robe: '#e8eaf8', trim: '#fff2a8', ornament: 'halo',
    buff: { all: 0.05 }, buffText: 'Mọi chỉ số +5%',
    lines: ['Ba nghìn năm, ngươi là người thứ hai bước lên đài này.', 'Thiên kiếp không đáng sợ. Đáng sợ là đi một mình.', 'Khi phi thăng... đừng quên nơi này.'] },
];

// ---- Sects: join one; rank buffs grow with contribution -----------------------------------------
const SECTS = [
  { id: 'thanhVan', name: 'Thanh Vân Tông', region: 0, color: '#4aa8e8', rival: 'Hắc Sát Môn',
    perRank: { atk: 0.04, tuvi: 0.04 }, perText: 'mỗi bậc: công +4%, tu vi +4%' },
  { id: 'huyenThuy', name: 'Huyền Thủy Cung', region: 1, color: '#7fd0ff', rival: 'Độc Long Bang',
    perRank: { hp: 0.05, alchemy: 0.03 }, perText: 'mỗi bậc: máu +5%, luyện đan +3%' },
  { id: 'vanPhap', name: 'Vạn Pháp Lâu', region: 2, color: '#ffb347', rival: 'Sa Đạo Minh',
    perRank: { gauge: 0.04, stones: 0.06 }, perText: 'mỗi bậc: tuyệt kỹ +4%, linh thạch +6%' },
];
const SECT_RANKS = ['Ngoại môn', 'Nội môn', 'Chân truyền', 'Hạch tâm', 'Chấp sự', 'Trưởng lão', 'Đại trưởng lão', 'Thái thượng', 'Lão tổ'];

// ---- Kỳ ngộ: templates shared by all regions, plus one of each region's own -------------------
// outcome keys: tuvi (share of layer need), stones (× region scale), herbs, page (a manual of the
// region), weapon (a weapon of the region), hp (share of max, negative = hurt), aff (to the region's
// companion), fight (a battle: 'ground' | 'elite'), chance (0..1 the good outcome happens, else 'bad')
const ENCOUNTERS = [
  { title: 'Động phủ cổ', text: 'Một động phủ bị dây leo che lấp, trên cửa còn cấm chế mờ nhạt.',
    choices: [{ label: 'Phá cấm chế vào trong', fight: 'elite', win: { page: 1, stones: 3 } },
      { label: 'Chép lại phù văn rồi đi', ok: { tuvi: 0.1 } }] },
  { title: 'Dược viên hoang', text: 'Một vườn thuốc bỏ hoang, linh thảo mọc chen giữa cỏ dại.',
    choices: [{ label: 'Hái thật nhiều', chance: 0.65, ok: { herbs: 5 }, bad: { herbs: 2, hp: -0.08, msg: 'Bị rắn độc cắn khi hái thuốc.' } },
      { label: 'Hái cẩn thận', ok: { herbs: 3 } }] },
  { title: 'Lão nhân hấp hối', text: 'Một lão tu sĩ thoi thóp bên đường, tay nắm chặt túi trữ vật.',
    choices: [{ label: 'Đút một viên đan cứu ông', cost: { pill: 1 }, ok: { tuvi: 0.35, page: 1, msg: 'Lão nhân truyền lại tâm đắc tu luyện rồi mỉm cười nhắm mắt.' } },
      { label: 'Lấy túi trữ vật', ok: { stones: 6, msg: 'Túi đầy linh thạch, nhưng lương tâm có chút nặng nề.' } }] },
  { title: 'Thương nhân bí ẩn', text: 'Kẻ đội nón rộng vành mở rương: "Bảo vật hữu duyên, giá hời."',
    choices: [{ label: 'Mua một món (linh thạch)', costStones: 8, ok: { weapon: 2 } },
      { label: 'Lắc đầu bỏ đi', ok: { msg: 'Ngươi đi qua. Sau lưng có tiếng cười khẽ.' } }] },
  { title: 'Linh tuyền', text: 'Một mạch suối linh khí phun lên từ khe đá, khí trời mát lạnh.',
    choices: [{ label: 'Ngồi xuống tu luyện', ok: { tuvi: 0.25 } },
      { label: 'Thu linh dịch luyện đan', ok: { herbs: 3 } }] },
  { title: 'Bẫy yêu thú', text: 'Tiếng kêu cứu vọng ra từ hẻm núi — có thể là bẫy.',
    choices: [{ label: 'Lao vào cứu', fight: 'ground', win: { stones: 4, tuvi: 0.1 } },
      { label: 'Quan sát từ xa', chance: 0.5, ok: { herbs: 2 }, bad: { hp: -0.06, msg: 'Yêu thú phát hiện, ngươi bị cào trúng khi rút lui.' } }] },
  { title: 'Đạo hữu luận đạo', text: 'Một tán tu ngồi bên vách đá mời ngươi luận đạo.',
    choices: [{ label: 'Luận đạo cả đêm', ok: { dao: 3, msg: 'Ngộ tính tăng lên.' } },
      { label: 'Tỷ thí một trận', fight: 'ground', win: { stones: 5 } }] },
  { title: 'Bí cảnh khai mở', text: 'Không gian rạn nứt, lộ ra lối vào một tiểu bí cảnh.',
    choices: [{ label: 'Vào bí cảnh', fight: 'elite', win: { weapon: 1, herbs: 3, tuvi: 0.15 } },
      { label: 'Đánh dấu rồi rời đi', ok: { stones: 2 } }] },
];
// one encounter that belongs to each region, met once
const REGION_EVENTS = [
  { title: 'Thiếu nữ bị vây', text: 'Một thiếu nữ ôm giỏ thuốc lùi sát vách đá, hai con yêu lang gầm gừ áp sát.',
    choices: [{ label: 'Rút kiếm cứu người', fight: 'ground', win: { page: 1, aff: 25, msg: 'Thiếu nữ đỏ mặt: "Ta là Tô Linh Nhi... đa tạ ân nhân."' } },
      { label: 'Ném đá dụ yêu lang đi', chance: 0.5, ok: { aff: 10, herbs: 2 }, bad: { hp: -0.1, aff: 10, msg: 'Yêu lang quay sang ngươi. Nàng chạy thoát.' } }] },
  { title: 'Hồ sương nguyệt ảnh', text: 'Giữa hồ, một nữ tử áo trắng luyện kiếm trên mặt nước.',
    choices: [{ label: 'Lặng lẽ quan sát kiếm ý', ok: { dao: 4, aff: 10 } },
      { label: 'Cất tiếng chào', ok: { aff: 15, msg: 'Nàng liếc nhìn, kiếm khí lạnh như sương: "Huyền Thủy Cung, Lâm Thanh Tuyết."' } }] },
  { title: 'Kiếm trủng sa mạc', text: 'Hàng nghìn thanh kiếm gãy cắm trên đồi cát, một thanh còn rung lên.',
    choices: [{ label: 'Rút thanh kiếm đang rung', fight: 'elite', win: { weapon: 3, aff: 15 } },
      { label: 'Cúi đầu bái tế', ok: { tuvi: 0.3 } }] },
  { title: 'Lễ hội đèn lồng quỷ', text: 'Đêm trăng máu, quỷ lâm mở chợ đèn lồng. Một hồ nữ mời ngươi đoán đố.',
    choices: [{ label: 'Đoán đố', chance: 0.6, ok: { aff: 25, page: 1 }, bad: { aff: 8, msg: 'Đoán sai. Nàng cười khúc khích bỏ đi.' } },
      { label: 'Đi chợ mua thảo dược', ok: { herbs: 6 } }] },
  { title: 'Phượng hoàng niết bàn', text: 'Trên miệng núi lửa, một quả trứng lửa nứt vỡ, bên cạnh là thiếu nữ tóc đỏ hôn mê.',
    choices: [{ label: 'Hộ pháp cho nàng', fight: 'elite', win: { aff: 25, tuvi: 0.3 } },
      { label: 'Lấy lông vũ phượng hoàng', ok: { stones: 10 } }] },
  { title: 'Tinh đồ thất lạc', text: 'Một tấm tinh đồ trôi giữa hư không, ánh sao chỉ về một hòn đảo đá.',
    choices: [{ label: 'Theo tinh đồ', fight: 'elite', win: { page: 1, aff: 20 } },
      { label: 'Nghiên cứu tinh đồ', ok: { dao: 5 } }] },
  { title: 'Ma nữ bị truy sát', text: 'Một ma nữ thương tích đầy mình chạy qua, phía sau là đám ma tu truy sát.',
    choices: [{ label: 'Cản đám ma tu', fight: 'ground', win: { aff: 30, stones: 6 } },
      { label: 'Làm như không thấy', ok: { msg: 'Nàng ngoái lại nhìn ngươi một lần, rồi biến mất.' } }] },
  { title: 'Long Môn thí luyện', text: 'Cá chép vàng nhảy qua Long Môn. Thủ vệ nói: vượt qua thí luyện sẽ được ban thưởng.',
    choices: [{ label: 'Tham gia thí luyện', fight: 'elite', win: { weapon: 3, aff: 20, stones: 8 } },
      { label: 'Xem náo nhiệt', ok: { tuvi: 0.2 } }] },
  { title: 'Mộ tán tiên', text: 'Bia mộ khắc: "Người đến sau, hãy học từ thất bại của ta."',
    choices: [{ label: 'Lĩnh ngộ di ngôn', ok: { dao: 6, aff: 20, tuvi: 0.3 } },
      { label: 'Tìm di vật', fight: 'elite', win: { page: 1, weapon: 3 } }] },
];

// ---- Breakthrough names and the final tribulation ------------------------------------------------
const TRIBULATION = [
  { name: 'Đạo Lôi Thứ Nhất', note: 'sấm sét thường' },
  { name: 'Đạo Lôi Thứ Hai', note: 'đánh hai lần' },
  { name: 'Đạo Lôi Thứ Ba', note: 'tụ lực nhanh' },
  { name: 'Tâm Hỏa Kiếp', note: 'thiêu đốt' },
  { name: 'Đạo Lôi Thứ Năm', note: 'giáp lôi' },
  { name: 'Phong Kiếp', note: 'khó đánh trúng' },
  { name: 'Đạo Lôi Thứ Bảy', note: 'hút sinh lực' },
  { name: 'Tâm Ma Kiếp', note: 'phong ấn hồi máu' },
  { name: 'Cửu Thiên Thần Lôi', note: 'tất cả' },
];

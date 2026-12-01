# Art Bible: Vạn Đạo Lục

> **Status**: Approved (9/9 sections)
> **Owned By**: art-director
> **Last Updated**: 2026-12-01
> **Art Director Sign-Off (AD-ART-BIBLE)**: SKIPPED 2026-12-01 — solo mode

`/art-bible` writes these nine sections in this order and replaces each
section's `[To be designed]` line as that section is approved. A section still
holding its placeholder is incomplete; a later run fills only those.

## 1. Visual Identity Statement

**Quy tắc một dòng:** *"Tranh thủy mặc tiên hiệp nhuộm nắng vàng: mềm như lụa, càng lên cảnh giới càng sáng ánh kim."*

- **Mềm như lụa:** nét mảnh, màu loang, viền ấm. Không cứng, không gắt.
- **Nắng vàng / ánh kim:** vàng là điểm nhấn quý, không phủ đầy.
- **Sáng dần theo cảnh giới:** quyết định mức linh quang, hào quang, độ "tiên" của mọi đối tượng.

### Nguyên tắc 1 — Nét mực ấm, không mực đen
- Phục vụ: "khám phá thế giới đầy kỳ ngộ" — thế giới phải trông vẽ tay, không vector phẳng.
- Line art nâu sepia hoặc mực son, mảnh, đậm nhạt thay đổi. Màu pastel trầm, chuyển kiểu loang nước. UI nền giấy dó / giấy da ấm.
- Bản vẽ bằng code: stroke sepia ~1–2 px, không `#000`; gradient mềm thay fill phẳng.
- **Phép thử:** khi viền hay độ tương phản mơ hồ → nét sepia mảnh + màu loang, không nét đen đậm hay màu bão hòa phẳng.

### Nguyên tắc 2 — Cảnh giới là thang ánh sáng
- Phục vụ: "từ phàm nhân thành Tiên" — người chơi phải *thấy* mình thăng tiến.
- Vùng 1–3 (Thanh Vân Sơn Cước → Xích Thạch Hoang Mạc): tông đất, xanh trúc, ít linh quang.
- Vùng 4–6 (U Minh Quỷ Lâm → Hư Không Liệt Cốc): màu riêng của vùng đậm hơn, linh khí hiện rõ.
- Vùng 8–9 (Cửu Thiên Long Cung, Thiên Kiếp Đài): mây trắng, vàng kim, ánh sáng như tự phát.
- Vùng 7 (Huyết Hải Ma Vực): ngoại lệ có chủ ý — đỏ tối, "bóng tối trước khi thành Tiên".
- Vàng kim chỉ cho thứ quý / cảnh giới cao: pháp bảo, boss, UI quan trọng, nhân vật cảnh giới cao.
- **Phép thử:** khi lượng vàng / hào quang mơ hồ → theo cảnh giới của đối tượng: phàm = tông đất, tiên = ánh kim.

### Nguyên tắc 3 — Phương Đông trước, fantasy sau
- Phục vụ: pitch tu tiên (Đạo × vũ khí × công pháp × thể chất) — bản sắc tiên hiệp, không fantasy phương Tây.
- Trang phục lớp áo kiểu Hán phục, dải lụa bay, ngọc bội, trâm cài. Họa tiết vân mây, phù lục, bát quái, hoa văn đồng cổ. Kiến trúc mái cong, đình đài, bậc đá trên mây.
- Tỷ lệ: sprite trận chibi ~2.5 đầu; chân dung hồng nhan cao ráo; boss to gấp nhiều lần người chơi.
- Ranh giới (đổi 2026-12-01, theo quyết định của người chơi — game chơi riêng, không phát hành): tranh Granblue Fantasy, kể cả từ GBFAL, **được dùng làm ảnh tham chiếu phong cách** cho công cụ tạo ảnh; tranh tạo ra được phép rất gần nét của Cygames. Nhân vật, trang phục, tên trong game vẫn là của Vạn Đạo Lục (tiên hiệp), không đặt nhân vật Granblue vào game. **Nếu sau này phát hành hay bán: phải thay toàn bộ tranh tạo từ tham chiếu Granblue.**
- **Phép thử:** khi chi tiết trang phục, kiến trúc, quái mơ hồ → mô-típ cổ Trung Hoa (lụa, ngọc, mây, phù), không giáp tấm, khiên tròn, rồng phương Tây.

> Brief không có pillar: các nguyên tắc neo vào pitch và dòng "what they feel". Khi có pillar, đối chiếu lại mục này.

## 2. Mood & Atmosphere

Quy tắc chung: mặc định ấm, tương phản thấp, viền mực nâu; độ sáng và độ kim tăng theo cảnh giới. Tương phản và màu son chỉ tăng khi có nguy hiểm thật.

| Trạng thái | Cảm xúc | Ánh sáng | Mô tả | Năng lượng | Yếu tố mang khí chất |
|---|---|---|---|---|---|
| Bản đồ vùng | Tò mò, an tâm | Ấm, tương phản thấp | Cuộn giấy, sương, lơ lửng, tĩnh | Thấp | Đường mực nối nút như nét bút đang vẽ |
| Trận thường (farm) | Nhịp đều, thư thái | Trung tính ấm, tương phản vừa | Gọn, nhẹ, lặp, sáng sủa | Vừa | Vòng pháp ấn xoay dưới chân |
| Trận boss | Áp lực, kính sợ | Lạnh hơn vùng 1 bậc, tương phản cao | Đồ sộ, tràn khung, tối viền, rung | Cao | Thân boss tràn khỏi khung |
| Cut-in tuyệt kỹ | Bùng nổ, sảng khoái | Tự phát sáng, màu Đạo bão hòa | Nét cọ quét, chéo, thư pháp, chớp | Đỉnh | Nét cọ chéo màn kèm tên chiêu |
| Tâm Ma | Bất an, tự nghi | Lạnh, giảm bão hòa, mực loang | Gương, đảo ngược, thì thầm, nhòe | Vừa → cao | Bóng gương của người chơi |
| Thiên Kiếp | Sinh tử, thăng hoa | Tím lạnh, chớp trắng, tương phản cực đại | Mây sấm, sét dọc, gió, trống | Đỉnh | Tầng mây sấm phủ nửa trên màn |
| Bảng thưởng | Thỏa mãn | Ấm, ánh kim | Rơi, đếm, lấp lánh, ngăn nắp | Vừa | Ấn triện đóng "Thắng" |
| Thua / trọng thương | Đau, tiếc | Xám nâu, mờ viền | Vết nứt, tàn, nặng | Thấp | Vết mực son loang ở viền |
| Màn tử vong | Tĩnh lặng, chấp nhận | Gần đơn sắc sepia | Trống, tro, giấy cháy mép | Rất thấp | Ngọn đèn tắt dần |
| Phi thăng | Siêu thoát | Trắng vàng tự phát sáng | Mây, kim quang, mở rộng, nhẹ bẫng | Cao rồi lắng | Cột kim quang thẳng đứng |
| Trấn / luyện đan | Ấm cúng, chăm chút | Ấm, ánh lò cam | Khói, gỗ, lò, sống động | Thấp | Ánh lửa lò đan |
| Thoại hồng nhan | Thân mật | Ấm hồng, nền nhòe sâu | Lụa, cánh hoa, mềm, gần | Thấp | Chân dung cao, nền nhòe |
| Menu | Rõ ràng, yên | Phẳng, giấy da | Ngăn nắp, cuộn trục, ấn triện | Rất thấp | Bảng giấy da |

**Nhiệt độ màu theo vùng**
1. Thanh Vân Sơn Cước — ấm, xanh trúc ngả vàng nắng sớm.
2. Huyền Thủy Trạch — hơi lạnh, xám lục sương, nắng khuếch tán.
3. Xích Thạch Hoang Mạc — nóng khô, đất đỏ và son nhạt, bóng đổ ngắn.
4. U Minh Quỷ Lâm — lạnh, chàm tối, đèn lồng lục là điểm sáng duy nhất.
5. Viêm Hoàng Hỏa Sơn — nóng gắt, cam đỏ hắt từ dưới lên, khói nâu.
6. Hư Không Liệt Cốc — lạnh tím nhạt, đảo lơ lửng, khoảng trống sáng.
7. Huyết Hải Ma Vực — ngoại lệ tối: đỏ máu sẫm, tương phản cao, không vàng.
8. Cửu Thiên Long Cung — trắng mây, ánh kim, tự phát sáng.
9. Thiên Kiếp Đài — trắng vàng pha tím sấm, chớp liên tục.

## 3. Shape Language

**Ngữ pháp hình**
- Tròn, cuộn mây — an toàn, thân thiện: hồng nhan, trấn, hồi phục.
- Vuông, chữ nhật — trật tự, cam kết: tông môn, Đạo Bia, phù lục, nút xác nhận.
- Tam giác, gai — đe dọa: quái, ma, vùng 7, đòn được báo trước.
- Thuôn dọc, chữ S — thăng tiến, tiên khí: người chơi, phi thăng.

**Silhouette** — nhận ra được ở thumbnail 48 px; mỗi kiểu một đặc điểm riêng:
- Người chơi: chibi 2.5 đầu, dải lụa dài bay chữ S phía sau.
- Hồng nhan: dáng cao chữ S; mỗi nàng một khối đầu riêng (trâm, mũ sa, búi đôi…).
- Quái thường: khối tròn, nặng phía dưới, thấp hơn người chơi.
- Tinh anh: khối quái thường + vương miện gai + viền aura.
- Boss: cao 40–70% chiều cao canvas, khối tam giác, được tràn khung.
- Đệ tử tông địch: tỷ lệ chibi như người chơi; mũ / áo choàng hình học cứng, đai màu tông môn.
- Tâm Ma: gương silhouette người chơi; lụa thành lửa mực rách bốc lên; màu đảo âm.
- Thiên Kiếp: khối mây ngang không mặt, sét răng cưa thẳng đứng, xoáy giữa như con mắt.

**Bối cảnh**
- 3–4 lớp ngang kiểu thủy mặc; lớp xa chỉ mảng loang, không viền.
- Chân trời trận đấu ở ~60% chiều cao; nhân vật đứng trên dải đất phẳng.
- Vùng 1–6 đường cong; vùng 7 mỏm nhọn; vùng 8–9 thẳng đứng, đối xứng, mái cong.

**Giao diện**
- Bảng giấy da, trục cuộn hai đầu, bo góc 6–10 px.
- Nút chính: ấn triện vuông bo góc màu son. Nút phụ: khung viền mảnh.
- Nút bản đồ: săn tròn · tinh anh tròn có gai · boss bát giác · trấn mái cong · kỳ ngộ đám mây · Đạo Bia chữ nhật đứng · hồng nhan hoa sen · tông môn ấn vuông · tông môn chiến ấn vuông kiếm chéo · cổng nguyệt môn (vòm).
- Hình dành riêng: hình thoi chỉ cho tụ lực của địch; vòng tròn kín chỉ cho vòng pháp ấn.

**Chính và phụ**
- Chủ thể: viền mực đầy đủ, bão hòa cao, tương phản mạnh.
- Phụ trợ: chỉ mảng loang, không viền, dải sáng tối hẹp.

## 4. Color System

**Màu nền**
- Giấy da `#efe6d0` — nền UI, bảng, panel.
- Mực / chữ `#3b2a1e` — nâu sepia, không đen; ≥7:1 trên giấy.
- Son `#c8463a` — nguy hiểm, nút chính, khí huyết.
- Trung tính `#e8e2d0` — đòn Vô thuộc tính.
- Vàng `#ffcf4a` — chỉ cho thưởng, phẩm Tiên, vòng pháp ấn đầy, vùng 8–9.

**Màu 10 Đạo** (chốt 2026-12-01)
| Đạo | Mã | Ghi chú |
|---|---|---|
| Kim | `#dcdfe4` bạc lạnh | Đổi từ `#f2d27a`: Kim = kim loại; giữ vàng cho đồ quý; tách khỏi Thổ và phẩm Tiên |
| Mộc | `#6cc26a` | Giữ |
| Thủy | `#4aa8e8` | Giữ |
| Hỏa | `#f0643c` | Giữ, ngả cam |
| Thổ | `#c29455` | Giữ |
| Lôi | `#b48cff` | Giữ |
| Phong | `#7fe3cf` | Giữ |
| Băng | `#bfeaff` | Giữ |
| Sát | `#b8203e` | Sẫm hơn `#e0304a` để tách khỏi Hỏa |
| Hư Không | lõi `#4a3f6b`, viền sáng `#d6b8ff` | Đổi để không trùng Lôi |

**Phẩm cấp vũ khí** — Phàm `#d8d2c0` · Linh `#7fd18b` · Bảo `#6fb7ff` · Huyền `#c48bff` · Tiên `#ffcf4a`. Không bao giờ chỉ dựa vào màu (Linh≈Mộc, Bảo≈Thủy, Huyền≈Lôi): số hoa văn ở góc khung (Phàm 0 → Tiên 4) + tên phẩm bằng chữ.

**Mù màu — tín hiệu dự phòng**
- Mộc / Hỏa / Sát (đỏ–lục): chữ Hán 木 火 殺 trên icon và số.
- Phong / Băng / Thủy (tritan): 風 冰 水, hạt khác hình.
- Hồi máu / độc: hình khác nhau (cánh hoa / giọt rỏ).

**Màu ngữ nghĩa**
| Nghĩa | Màu | Tín hiệu kèm |
|---|---|---|
| Sát thương nhận | `#c8463a` | Số trôi xuống, rung nhẹ |
| Sát thương gây | `#fffaf0` viền `#3b2a1e` | Số bật lên |
| Bạo kích | trắng, cỡ 1.5× | Ấn son "Bạo", tiếng chém |
| Khắc | màu Đạo | ▲ + chữ "Khắc" |
| Kháng | `#9a9384`, cỡ 0.8× | Chữ "Kháng" |
| Miễn | `#9a9384` | Chỉ chữ "Miễn", không số |
| Hồi máu | `#8fd9a8` | Dấu "+", cánh hoa bay lên |
| Khiên | `#cfe3e8` | Viền lục giác bát quái |
| Độc | `#9bbf3a` | Icon giọt rỏ, số tick ↓ |
| Bỏng | `#f0643c` | Icon ngọn lửa |
| Cảnh báo đòn lớn | `#c8463a` nhấp nháy 1 Hz | Phù lục "!", tiếng chiêng, tên chiêu |
| Thanh máu | son `#c8463a` (khí huyết), rãnh `#5a4636` | Số máu + vạch nứt ở 20% |
| Thanh tu vi | chàm → lam `#6fa8c8` | Hạt khí chảy |
| Vòng pháp ấn | màu Đạo khi nạp → `#ffcf4a` khi đầy | Đổi tốc độ xoay |
| Trọng thương (<20% máu) | viền màn sepia đỏ | Tiếng tim đập |

**Nhiệt độ theo vùng**: xem Mục 2.

## 5. Character Design Direction

**Tu sĩ (người chơi)** — phục vụ "từ phàm nhân thành Tiên"
- Chibi 2.5 đầu, áo nhiều lớp kiểu Hán phục, dải lụa bay chữ S; bên phải màn, mặt hướng trái, sáng ấm.
- Viền áo = màu Đạo đang dùng; vũ khí trên tay = trường phái đang trang bị.
- Trang phục lớn lên theo cảnh giới: Luyện Khí áo vải trơn → Trúc Cơ thêm đai ngọc → Kim Đan điểm sáng vàng ở ngực → Nguyên Anh bóng nguyên anh nhỏ trong hào quang → Hóa Thần áo choàng hai lớp vân mây → Luyện Hư viền áo nửa trong suốt → Hợp Thể lụa thành hai dải → Đại Thừa mão ngọc → Độ Kiếp vết sét trên áo → Tiên toàn thân kim quang.
- **Phép thử:** khi chưa rõ thêm chi tiết nào cho nhân vật → chọn chi tiết nói lên cảnh giới của nó.

**Phân biệt trong một liếc mắt**
- Quái: bên trái, mặt hướng phải, màu vùng + một màu nguyên tố.
- Hồng nhan: chỉ là chân dung cao 6–7 đầu trong khung thoại, không đứng trong trận.
- NPC (lão giả, thương nhân): áo xám nâu, ít màu, không hào quang.
- Đệ tử tông địch: chibi như người chơi, đai đỏ đen, mũ góc cạnh.

**Hồng nhan**
- Mỗi nàng một kiểu tóc, một món trang sức, một màu chủ đạo lấy từ vùng của nàng.
- Vẻ đẹp nằm ở gương mặt, mái tóc, lớp vải, trang sức. Trang phục tiên hiệp thanh lịch, kín đáo. Tất cả là người trưởng thành.

**Vũ khí**
- Mỗi trường phái một silhouette riêng, đọc được ở 32 px.
- Chất liệu theo cấp: Mộc (gỗ) → … → Thái Hư (trong suốt).
- Hợp Đạo: mép lưỡi phát sáng màu Đạo. Vô Cực: ánh cầu vồng nhạt.
- Độ hiếm: số hoa văn trên chuôi (0–4), kèm tên phẩm bằng chữ.

**Công pháp và cảnh giới**
- Công pháp: cuộn trục, màu dấu triện theo cấp; quyển cao cấp có dây ngọc.
- Huy hiệu cảnh giới (thanh tu vi, màn đột phá): lá trúc · ngọc bích · kim đan · hài nhi · mây · gương vỡ · đôi lụa · mão · tia sét.

**Tư thế và biểu cảm**
- Cường điệu, dễ đọc: lấy đà → ra đòn → thu về; đứng chờ thì nhún thở.
- Mắt to kiểu anime, má hồng nhẹ. Quái cũng có biểu cảm (gầm, nheo mắt).

**Độ chi tiết theo khoảng cách**
- Trận (nhân vật cao ~200 px): giữ silhouette, mắt, vũ khí, màu viền áo, số hoa văn; bỏ chỉ thêu nhỏ, ngón tay.
- Bản đồ (48 px): chỉ còn silhouette.

## 6. Environment Design Language

**Kiến trúc theo vùng** (phản ánh văn hóa vùng đó)
1. Thanh Vân Sơn Cước — nhà tre, cổng đá rêu.
2. Huyền Thủy Trạch — nhà sàn, cầu gỗ cong, thuyền câu.
3. Xích Thạch Hoang Mạc — thành đất nện, tháp đá đỏ.
4. U Minh Quỷ Lâm — miếu hoang, mộ cổ, đèn lồng.
5. Viêm Hoàng Hỏa Sơn — lò rèn mái đen ám tro.
6. Hư Không Liệt Cốc — đảo đá trôi, cầu ánh sao.
7. Huyết Hải Ma Vực — phế tích ma tông, cột xương.
8. Cửu Thiên Long Cung — lầu ngọc mái đỏ vàng trên mây.
9. Thiên Kiếp Đài — đàn tế đá đen, cột thu sét.

**Chất liệu** — vẽ tay kiểu màu nước, không PBR: hợp Mục 1 và rẻ khi vẽ bằng code. Tạo khối bằng mảng loang; một lớp vân giấy phủ toàn cảnh.

**Mật độ đồ vật**
- Trận: thưa, tối đa 3 đồ vật tiền cảnh; giữ trống vùng giữa nơi nhân vật đứng.
- Bản đồ: vừa.
- Trấn / thoại: dày hơn nhưng làm mờ.

**Kể chuyện bằng cảnh**
- Vùng càng cao, càng nhiều hạt linh khí trong không trung.
- Dấu vết trận cũ (kiếm gãy, tường nứt) gần hang boss.
- Vùng đã hạ boss: bầu trời sáng hơn một bậc.

## 7. UI/HUD Visual Direction

**Góc nhìn mỹ thuật**
- HUD trên màn (screen-space), không diegetic. Mọi bảng, nút, thanh mang chất giấy da cuộn trục, viền hoa văn vân mây, ấn triện son — **ở mọi nơi, kể cả trong trận** (quyết định của người chơi, 2026-12-01).
- Chữ: serif có chân, nét thanh đậm như khắc bản. Tên vùng, tên chiêu tuyệt kỹ: thư pháp / chữ lớn viền mực. Nội dung: serif thường.
- Cỡ chữ (logic 1280×720): tiêu đề 22–34 px · nội dung 16 px · phụ 14 px — **14 px là sàn**, không nhỏ hơn.
- Icon: vẽ minh họa nhỏ kiểu ấn triện / mộc bản trên nền tròn; không icon phẳng hiện đại, không emoji.
- Chuyển động UI: mở bảng như cuộn trục trải ra (~0.2 s); số sát thương bật lên rồi trôi; ấn triện đóng xuống khi thắng.

**Góc nhìn UX**
- Trong trận, thông tin quan trọng nhất là: máu, thanh tuyệt kỹ, kỹ năng sẵn sàng / đang hồi, hình thoi tụ lực của địch. Chúng phải nổi bật nhất màn.
- Rủi ro: viền hoa văn và nền giấy da trong trận làm nhãn kỹ năng, số hồi chiêu đọc chậm hơn khi farm nhanh / tua ×2.
- Sàn khả dụng không được đánh đổi: chữ ≥14 px và tương phản ≥4.5:1; không dựa vào màu đơn thuần (Mục 4); nhấp nháy cảnh báo ≤3 Hz; chơi được hoàn toàn bằng bàn phím (phím tắt hiện trên nút).

**Xung đột và quyết định**
- Mỹ thuật muốn giấy da hoa văn cả trong trận; UX khuyên khung tối giản trong trận để đọc nhanh.
- **Đã chọn: trang trí mọi nơi.** Bù lại, trong trận: hoa văn chỉ ở viền ngoài, vùng chữ bên trong để trơn; trạng thái sẵn sàng / hồi chiêu vẫn đổi cả màu nền lẫn chữ ("sẵn sàng" / "hồi N lượt"); nút Tấn công luôn là khối lớn nhất của thanh.

## 8. Asset Standards

**Góc nhìn mỹ thuật**
- Định dạng: tranh vẽ tay làm việc bằng PNG, xuất WebP vào game; hình vẽ bằng code nằm trong `art.js`.
- Tên file: `loại_tên_biến-thể_cỡ.webp` — `char_tulinhnhi_portrait_1024.webp`, `mon_yeulang_idle_512.webp`, `wpn_kiem_t3_256.webp`, `bg_thanhvan_l2_2560.webp`.
- Cỡ gốc (vẽ ở 2× cỡ hiển thị):

| Loại | Cỡ gốc |
|---|---|
| Chân dung hồng nhan | 1024×1536 |
| Chibi trong trận (tách mảnh) | 512×512 |
| Quái thường / tinh anh | 512 / 768 |
| Boss | 1024 |
| Vũ khí | 256 |
| Icon | 128 |
| Nền vùng (3–4 lớp) | 2560×1440 |

- Nền trong suốt cho nhân vật, quái, vũ khí.
- Nhân vật / quái tách mảnh (đầu, thân, từng tay, lụa, vũ khí), mỗi mảnh ghi điểm xoay — cho hoạt họa cắt ghép sau này.

**Góc nhìn kỹ thuật**
- Engine: web, canvas 2D, chạy offline (`engine.name` chưa đặt; bản hiện tại là one-shot Web).
- Chưa đặt giới hạn dung lượng tải hay bộ nhớ hình (`performance.*` trống) — không có con số nào được đặt ra ở đây.
- Ghi chú khi đặt giới hạn: 9 vùng × 4 lớp nền 2560 px + ~50 quái + 9 chân dung để PNG sẽ vượt ~100 MB; khi đó xuất WebP chất lượng ~80 và tải hình theo vùng.
- Vũ khí: 10 hình gốc (mỗi trường phái một), chất liệu và ánh Đạo đổi màu bằng code — không vẽ 360 hình.

**Xung đột**: không có — chưa có giới hạn kỹ thuật nào để đối chiếu.

## 9. Reference Direction

Mỗi nguồn chỉ dạy **một** việc, không nguồn nào trùng hướng: nhân vật · bối cảnh · màu theo trạng thái · VFX linh khí · UI/icon.

**1. Granblue Fantasy (game) — nhân vật**
- **Lấy:** *cảm giác* màu nước loang trên nét mảnh ấm; trang phục nhiều lớp, chồng vải và phụ kiện; tách hai tỷ lệ: sprite trận chibi và chân dung cao (Mục 3, 5).
- **Được dùng (đổi 2026-12-01, chơi riêng):** tranh nhân vật và sprite chibi của Granblue (kể cả từ GBFAL) làm ảnh tham chiếu phong cách cho công cụ tạo ảnh.
- **Tránh:** không đặt nhân vật, tên hay bố cục UI của Granblue vào game; trang phục vẫn là Hán phục, lụa, ngọc (Nguyên tắc 3). Phát hành hay bán thì phải thay hết tranh tạo từ tham chiếu này.

**2. Sơn thủy Tống–Nguyên (Phạm Khoan *Khê sơn hành lữ đồ*, Vương Hy Mạnh *Thiên lý giang sơn đồ*) — bối cảnh**
- **Lấy:** viễn cận bằng độ nhạt: lớp xa chỉ là mảng loang, không viền (Mục 3); chừa trắng giữa khung cho nhân vật đứng; bảng màu lam lục khoáng của Vương Hy Mạnh cho vùng 8.
- **Tránh:** không đơn sắc toàn bộ (mất màu Đạo), không mực đen đậm, không chép bố cục núi của một bức tranh cụ thể.

**3. *Anh Hùng* (Trương Nghệ Mưu, 2002) — màu theo trạng thái**
- **Lấy:** "mỗi chương một màu chủ đạo phủ cả khung", áp cho nhiệt độ vùng (Mục 2) và cảnh Tâm Ma lạnh, giảm bão hòa.
- **Tránh:** không phủ màu đến mức nuốt màu Đạo hay màu ngữ nghĩa (Mục 4); không ánh sáng / chất da kiểu ảnh thật; không dựng lại khung hình của phim.

**4. *Bạch Xà: Duyên Khởi* (Light Chaser, 2019) — VFX linh khí**
- **Lấy:** khí và chiêu thức là dải lụa / vệt mực chuyển động, đầu nhọn, đuôi tan; đòn trúng bắn vệt mực loang; cut-in tuyệt kỹ là một nét cọ chéo màn (Mục 2).
- **Tránh:** không khối 3D, không bóng PBR; không mô-típ rắn hay nhân vật của phim; hạt linh khí giữ màu 10 Đạo.

**5. Tranh khắc gỗ dân gian và ấn triện — UI/icon**
- **Lấy:** icon khắc nét đơn, khối âm dương rõ trên nền tròn; nút chính là ấn son vuông bo góc (Mục 3, 7).
- **Tránh:** nét khắc không thô đến mất đọc ở 128 px; không chép ấn thật của bảo tàng hay nhân vật lịch sử; chữ Hán chỉ dùng chữ có nghĩa và đúng (木 火 殺…).

**Bộ prompt phong cách**
- Prompt chữ không ghi tên game, studio hay họa sĩ còn sống; phong cách Granblue đi vào qua **ảnh tham chiếu** (style reference), không qua tên.
- **STYLE:** `Hand-painted East Asian xianxia fantasy illustration, soft watercolour washes, thin warm sepia linework with varying weight, no black outlines, muted pastel palette with gold accents only on precious elements, layered silk Hanfu-style robes with flowing ribbons, cloud and talisman motifs, subtle rice-paper texture, gentle warm light, anime-style faces.`
- **Chân dung hồng nhan:** `[STYLE], full-body portrait of an adult woman cultivator, tall elegant proportions, modest layered robes in [màu vùng], one signature hairpin or jade ornament, softly blurred background, vertical 2:3.`
- **Mảnh chibi trận:** `[STYLE], chibi cultivator 2.5 heads tall facing left, body parts separated and laid out apart (head, torso, each arm, silk ribbon, weapon), transparent background, even flat lighting, no ground shadow.` Công cụ không xuất alpha: nền phẳng một màu rồi tách.
- **Lớp nền vùng:** `[STYLE], ink-wash landscape of [vùng], [far / mid / near] layer only, 16:9, horizon at 60% height, far layer as unoutlined soft washes, empty open ground in centre, no characters.`
- **Negative:** `black outlines, photorealistic, 3D render, glossy PBR, flat vector, neon oversaturation, western plate armour, round shields, western dragons, revealing or sexualised clothing, childlike adult bodies, text, logo, watermark, signature.`

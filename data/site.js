// Dữ liệu lấy đúng từ fullhousespa.com (22/12/2026)
const services = [
  ["Massage Thái 90 phút","639,000đ"],["Massage Thái 60 phút","449,000đ"],
  ["MASSAGE AROMA BODY (120 phút)","899.000"],["MASSAGE BODY ĐÁ NÓNG","869.000"],
  ["MASSAGE BODY","799.000"],["MASSAGE AROMA BODY (90 phút)","739.000"],
  ["MASSAGE BODY ĐÁ NÓNG","709.000"],["MASSAGE BODY","639.000"],
  ["MASSAGE AROMA BODY (60 phút)","549.000"],["MASSAGE BODY ĐÁ NÓNG","519.000"],
  ["MASSAGE BODY","449.000"],["MASSAGE LƯNG (90 phút)","639.000"],
  ["CỔ VAI GÁY (90 phút)","639.000"],["CHÂN (Tẩy tế bào chết chân, dưỡng bàn chân)","639.000"],
  ["MASSAGE MẶT","449.000"],["MASSAGE LƯNG (60 phút)","449.000"],
  ["CỔ VAI GÁY (60 phút)","449.000"],["CHÂN (Tẩy tế bào chết chân, dưỡng bàn chân)","449.000"],
  ["MASSAGE MẶT","299.000"],["MASSAGE LƯNG (30 phút)","299.000"],
  ["CỔ VAI GÁY (30 phút)","299.000"],["CHÂN (Tẩy tế bào chết chân, dưỡng bàn chân)","299.000"],
  ["MẶT - 5 session","899.000"],["NÁCH - 5 session","699.000"],
  ["CHÂN - 5 session","1.199.000"],["BIKINI - 5 session","999.000"],
  ["BIKINI","249.000"],["CHÂN","299.000"],["NÁCH","169.000"],["MẶT","229.000"],
  ["COMBO VIP","799.000 / 110 phút"],["GỘI CHUYÊN SÂU","549.000 / 90 phút"],
  ["GỘI THƯ GIÃN","379.000 / 65 phút"],["GỘI SẠCH & CHĂM SÓC DA ĐẦU","199.000 / 45 phút"],
  ["CHĂM SÓC DA CƠ BẢN","450,000đ","Massage Mặt + tẩy trang + rửa mặt + xông hơi + tẩy da chết + hút mụn + đắp mặt nạ + đi tinh chất."],
  ["CHĂM SÓC LÀN DA MỤN","450,000đ","Làm sạch da + xông hơi + tẩy da chết + sát khuẩn + hút mụn, lấy mụn + đắp mặt nạ giảm sưng."],
  ["ĐẨY HÀN VIP","999,000đ","Đẩy hàn tán gió ở vùng khách yêu cầu."],
  ["TƯ ÂM BỔ THẬN","599,000đ","Dành cho người cần dưỡng từ bên trong, hay đau lưng, mỏi gối, nặng chân, ngủ kém, ngủ không sâu."],
  ["ĐẨY HÀN BỤNG - GIẢM MỠ BỤNG","599,000đ","Dành cho người nhiễm hàn sâu ở vùng tiêu hóa, hệ thống sinh sản, gây lạnh bụng, tiêu hóa kém, thống kinh."],
  ["ĐẨY HÀN LƯNG","590,000đ","Dành cho người mệt mỏi, tê bì chân tay, mất ngủ, hay tắm đêm, dân vận động... trùng hàn khí từ nhẹ đến nặng."],
  ["CỨNG MÓNG","50,000đ"],["VẼ / Art Design","15.000 - 50.000 VNĐ"],
  ["ĐẮP BỘT","350.000 / set"],["ĐẮP GEL","350.000 / set"],["SƠN GEL","200,000đ"],
  ["MÓNG ÚP","150.000 / set"],["ĐÁ LỚN","20.000 - 50.000 / PCS"],["ĐÁ NHỎ","5.000 - 10.000 / PCS"],
  ["NHŨ, STICKER, TRÁNG GƯƠNG, MẮT MÈO","15.000 - 50.000 / FINGER"],["SƠN MẮT MÈO/ THẠCH/ NHŨ","250,000đ"],
  ["OMBRE, MARBLE","15.000 - 50.000 / FINGER"],["HOA KHÔ, XÀ CỪ","15.000 - 50.000 / FINGER"],
  ["CẮT DA","60,000đ"],
  ["COMBO CHĂM SÓC ĐÔI CHÂN (chà gót chân)","450,000đ","Ngâm Chân + Chà gót chân + Ủ Chân + Đắp mask + Dưỡng bàn chân."]
].map((s,i)=>({name:s[0],price:s[1],desc:s[2]||"",img:`/images/svc/svc-${i+1}.webp`}));

const combos = [
 {name:"Gội sạch",price:"199,000đ",time:"45 phút",steps:["Massage đầu thư giãn","Khai huyệt – thông kinh lạc","Tẩy tế bào chết da đầu","Gội sạch 2 lần","Ủ/xả dưỡng tóc","Thoa serum dưỡng tóc","Sấy khô tạo độ bồng tự nhiên"]},
 {name:"Gội thư giãn",price:"379,000đ",time:"65 phút",steps:["Massage cổ vai gáy thư giãn","Massage đầu – khai huyệt thông kinh lạc","Rửa mặt & tẩy trang nhẹ nhàng","Đắp mặt nạ thư giãn da","Gội sạch 2 lần","Ủ/xả dưỡng tóc mềm mượt","Thoa serum dưỡng tóc","Sấy khô tạo độ bồng tự nhiên"]},
 {name:"Gội chuyên sâu",price:"549,000đ",time:"90 phút",steps:["Massage cổ vai gáy chuyên sâu","Massage tay – mặt – đầu thư giãn","Khai huyệt – thông kinh lạc","Rửa mặt & tẩy trang dịu nhẹ","Đắp mặt nạ phục hồi da","Gội sạch 2 lần","Ủ/xả dưỡng tóc mềm mượt","Thoa serum dưỡng tóc","Sấy khô tạo độ bồng tự nhiên"]},
 {name:"Gội Vip",price:"799,000đ",time:"110 phút",steps:["Massage body thư giãn toàn thân","Massage mặt nâng cơ nhẹ nhàng","Massage đầu giảm căng thẳng","Massage mặt ngọc thư giãn da","Rửa mặt & tẩy trang dịu nhẹ","Đắp mặt nạ dưỡng da","Gội sạch 2 lần","Ủ/xả dưỡng tóc mềm mượt","Thoa serum dưỡng tóc","Sấy khô tạo độ bồng tự nhiên"]}
];

const posts = [
 "Bí Quyết Phục Hồi Năng Lượng Thần Tốc Cho Dân Văn Phòng Bằng Liệu Pháp Massage Aroma Tinh Dầu Tại Full House Spa",
 "Top 3 Gói Massage Body Trị Liệu Đả Thông Kinh Lạc Giảm Đau Nhức Tốt Nhất Tại Full House Spa",
 "Mách Bạn Quy Trình Chăm Sóc Da Mụn Chuẩn Y Khoa Tại Full House Spa",
 "Đập Tan Căng Thẳng Ngày Hè Với Liệu Pháp Massage Body Đá Nóng Tại Full House Spa",
 "Top 5 Liệu Trình Trị Liệu Đông Y Đáng Thử Nhất Tại Full House Spa Quận 1"
].map((t,i)=>({title:t,cat:"Sự kiện",date:"21/5/2026",img:`/images/blog/blog-${(i%3)+1}.webp`}));

module.exports = { services, combos, posts,
  address:"27A Hồ Hảo Hớn, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh",
  hotline:"0345.564.679", hotlineRaw:"0345564679", email:"tangtoquyen@gmail.com" };

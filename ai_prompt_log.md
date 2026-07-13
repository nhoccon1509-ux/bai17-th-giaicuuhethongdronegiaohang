Hãy tạo cho tôi một mảng JSON tên là mockDrones gồm 20 đối tượng. Mỗi đối tượng có cấu trúc {id, battery, status}. Thuộc tính status nhận ngẫu nhiên 1 trong 3 giá trị: 'available', 'delivering', 'charging'. Thuộc tính battery random từ 0 đến 100.

Để tìm một Drone đang rảnh trong mảng 50 Drones, tôi nên dùng vòng lặp for thông thường, hay dùng hàm .find() của mảng? Ưu nhược điểm về hiệu năng và độ sạch của code (clean code) giữa 2 cách này là gì?

Trong lập trình, khi tôi có 100 đối tượng giống nhau, tôi nên dùng cấu trúc dữ liệu nào để lưu trữ chúng nhằm dễ dàng tìm kiếm và cập nhật nhất? Phân tích ưu nhược điểm.

giải thích sự khác biệt giữa các phương thức duyệt mảng (ví dụ: for, forEach, map, filter, find)
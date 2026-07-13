// Danh sách trạng thái có thể có
const statuses = ["available", "delivering", "charging"];

// Tạo mảng mockDrones gồm 20 drone
const mockDrones = Array.from({ length: 20 }, (_, index) => ({
    id: `D${String(index + 1).padStart(2, "0")}`,
    battery: Math.floor(Math.random() * 101), // 0 - 100
    status: statuses[Math.floor(Math.random() * statuses.length)]
}));

console.log(mockDrones);
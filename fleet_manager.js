/**
 * HỆ THỐNG ĐIỀU PHỐI DRONE - SKYDELIVERY (LEGACY CODE)
 * Vấn đề: Đối tượng rời rạc, không có cấu trúc quản lý tập trung.
 */

// Định nghĩa đối tượng rời rạc
let drone1 = { id: "D01", battery: 100, status: "available" };
let drone2 = { id: "D02", battery: 15, status: "charging" };
let drone3 = { id: "D03", battery: 80, status: "delivering" };
//Gom các hàm lại thành 1 mảng
let droneFleet = [drone1, drone2, drone3];
//Hàm thêm drone
function addDrone(newDrone) {
    droneFleet.push(newDrone) ;
    console.log(`Đã thêm Drone ${newDrone.id}`);
}
//Hàm điều phối đơn hàng
function dispatchOrder() {
    let availableDrone = droneFleet.find(
        drone => drone.status === "available" && drone.battery > 20
    );
    if (availableDrone) {
        availableDrone.status = "delivering";
        console.log(`Đã điều phối đơn hàng cho Drone ${availableDrone.id}`);
    } else {
        console.log("Không có drone nào sẵn sàng!");
    }
}

//Thêm drone mới
addDrone({
    id : "D04",
    battery: 90,
    status: "available"
});
//Điều phối đơn hàng
dispatchOrder();
//Kiểm tra sau điều phối
console.log(droneFleet);

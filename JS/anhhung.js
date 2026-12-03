var ten = "Võ Thị Ngọc Hiển";
var mssv = "88231020183";

var level = 1;
var xp = 0;
var skillPoints = 5;

document.write("<h1>Tôi tên là " + ten + " – MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS</h1>");

level++; 
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;

document.write("<hr>");
document.write("<p>" + ten + " sẽ là Anh Hùng Javascript</p>");
document.write("<p>Cấp độ hiện tại của bạn là " + level + "</p>");

var strength = 0.6 * skillPoints + 0.1 * xp;
var agility = 0.2 * skillPoints + 0.2 * xp;
var intel = 0.2 * skillPoints + 10 * level;

document.write("<hr>");
document.write("<p>Chỉ số strength của bạn là " + strength + "</p>");
document.write("<p>Chỉ số agility của bạn là " + agility + "</p>");
document.write("<p>Chỉ số intel của bạn là " + intel + "</p>");

level++;
xp += 200;
document.write("<h2>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +200</h2>");

var nhapTen = prompt("Hãy nhập lại tên của bạn:");

if (nhapTen === ten) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
    intel -= 5;
}

var phancap = "";
var luaChon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");

switch (luaChon) {
    case "a":
        phancap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;
    case "b":
        phancap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;
    case "c":
        phancap = "Thợ Săn";
        strength -= 15;
        intel += 15;
        break;
    default:
        break;
}

level++;
xp += 700;
document.write("<hr>");
document.write("<h2>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +700</h2>");
document.write("<p>Phân cấp hiện tại: " + (phancap !== "" ? phancap : "Chưa chọn phân cấp") + "</p>");

var health = level + 100; // Khi lượng máu <= 0 thì bạn sẽ chết
console.log(strength); // Quyết định mức sát thương
console.log(agility);  // Quyết định xác suất né đòn
console.log(intel);    // Quyết định xác suất chí mạng

var dragonHealth = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;

var gameContinue = true;
while (gameContinue) {
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        dragonHealth = dragonHealth - strength;
        alert('TRẢM LONG! Bạn gây sát thương ' + strength + ' điểm cho Rồng!');
        var heroCritical = Math.random() * 100 < intel;
        if (heroCritical) {
            dragonHealth = dragonHealth - strength * 2; // Double damage
            alert('CHÍ MẠNG! Bạn gây sát thương chí mạng thêm ' + strength * 2 + ' điểm cho Rồng!');
        }
    } else alert('XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!');

    var dragonHit = Math.random() * 100 > agility;
    if (dragonHealth <= 0) {
        gameContinue = false;
        alert('CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!');
        
        level++;
        xp += 600;
        document.write("<hr>");
        document.write("<h2>BATTLE WON! Chúc mừng bạn đã đạt danh hiệu “Dũng sĩ diệt Rồng”!</h2>");
        document.write("<h2>LEVEL UP! Chúc mừng bạn lên cấp " + level + "! XP +600 (Tổng XP: " + xp + ")</h2>");
    } else {
        if (dragonHit) {
            health = health - dragonStr;
            alert('HỎA CẦU! Rồng gây sát thương ' + dragonStr + ' điểm cho Bạn!');
            var dragonCritical = Math.random() * 100 < dragonInt;
            if (dragonCritical) {
                health = health - dragonStr * 2; // Double damage
                alert('CHÍ MẠNG! Rồng gây sát thương chí mạng thêm ' + dragonStr * 2 + ' điểm cho Bạn!');
            }
        } else alert('XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!');
    }

    if (health <= 0) {
        gameContinue = false;
        alert('THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!');
        document.write("<hr>");
        document.write("<h2>THẤT BẠI! Bạn đã bị Rồng đánh bại! Hãy tải lại trang (F5) để phục thù!</h2>");
    }
}
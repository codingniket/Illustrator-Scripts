// Calendar Premaker (US)
// Horizontal Orientation
// Sunday First
// version 0.4.0

var sMS = "January,February,March,April,May,June,July,August,September,October,November,December";
var sDS = "sun,mon,tue,wed,thu,fri,sat";
var sHS = "1/1,8/3,1/5,25/12";

Year = prompt("Enter year", 2025);
if (!Year) exit();

var MC = sMS.split(",");
var DC = sDS.split(",");

// =========================
// SIZE CONTROL (DO NOT TOUCH CANVAS)
// =========================
var MONTH_W = 92.88;   // 1.29 in
var MONTH_H = 52.42;   // 0.728 in

var COL_W = MONTH_W / 7;
var ROW_H = (MONTH_H - 12) / 6;

// =========================
// DOCUMENT
// =========================
var doc = documents.add(DocumentColorSpace.CMYK, 800, 600);

// =========================
// COLORS
// =========================
function hexToCMYK() {
    var c = new CMYKColor();
    c.cyan = 0;
    c.magenta = 60;
    c.yellow = 100;
    c.black = 0;
    return c;
}

var sundayColor = hexToCMYK();
var blackColor = new CMYKColor();
blackColor.black = 100;

// =========================
// CHARACTER STYLES
// =========================
function makeCharStyle(name, color) {
    var s = doc.characterStyles.add(name);
    var a = s.characterAttributes;
    a.textFont = app.textFonts.getByName("ArialMT");
    a.size = 8;
    a.fillColor = color;
    return s;
}

var dayStyle = makeCharStyle("Day", blackColor);
var sundayStyle = makeCharStyle("Sunday", sundayColor);
var monthStyle = makeCharStyle("Month", blackColor);

// =========================
// PARAGRAPH STYLES
// =========================
var paraRight = doc.paragraphStyles.add("Right");
paraRight.paragraphAttributes.justification = Justification.RIGHT;

// =========================
// CALENDAR LOGIC
// =========================
var daysInMonth = [31, (Year % 4 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// Sunday-based index
var firstDay = new Date(Year, 0, 1).getDay();

var xStart = 40;
var yStart = 520;

for (var m = 0; m < 12; m++) {

    var col = (m < 6) ? 0 : 1;
    var row = (m < 6) ? m : m - 6;

    var baseX = xStart + col * (MONTH_W + 20);
    var baseY = yStart - row * (MONTH_H + 12);

    // Month name
    var tf = doc.textFrames.add();
    tf.contents = MC[m];
    tf.left = baseX;
    tf.top = baseY;
    monthStyle.applyTo(tf.textRange);

    // Days of week
    for (var d = 0; d < 7; d++) {
        tf = doc.textFrames.add();
        tf.contents = DC[d];
        tf.left = baseX + d * COL_W;
        tf.top = baseY - 10;
        paraRight.applyTo(tf.paragraphs[0]);

        (d === 0 ? sundayStyle : dayStyle).applyTo(tf.textRange);
    }

    // Dates
    for (var day = 1; day <= daysInMonth[m]; day++) {
        var index = (firstDay + day - 1);
        var r = Math.floor(index / 7);
        var c = index % 7;

        tf = doc.textFrames.add();
        tf.contents = day.toString();
        tf.left = baseX + c * COL_W;
        tf.top = baseY - 20 - r * ROW_H;
        paraRight.applyTo(tf.paragraphs[0]);

        (c === 0 ? sundayStyle : dayStyle).applyTo(tf.textRange);
    }

    firstDay = (firstDay + daysInMonth[m]) % 7;
}

alert("Calendar created successfully");

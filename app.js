      document.querySelectorAll("button")[0].onclick = function() {
document.write("<h2>Q1: Addition</h2>");
var num1 = 5;
var num2 = 3;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

document.write("<h2>Q2: All Arithmetic Operations</h2>");
document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2) + "<br><br>");


document.write("<h2>Q3: Variable Manipulations</h2>");

var a;
document.write("Value after variable declaration is: " + a + "<br>");

a = 5;
document.write("Initial value: " + a + "<br>");

a++;
document.write("Value after increment is: " + a + "<br>");

a = a + 7;
document.write("Value after addition is: " + a + "<br>");

a--;
document.write("Value after decrement is: " + a + "<br>");

document.write("The remainder is : " + (a % 3) + "<br><br>");



document.write("<h2>Q4: Movie Tickets</h2>");
var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br><br>");



document.write("<h2>Q5: Multiplication Table</h2>");
var t = 7;
document.write("Table of " + t + "<br>");
for (var i = 1; i <= 10; i++) {
    document.write(t + " x " + i + " = " + (t * i) + "<br>");
}
document.write("<br>");


document.write("<h2>Q6: Temperature Converter</h2>");

var C = 25;
var F = (C * 9/5) + 32;
document.write(C + "°C is " + F + "°F<br>");

var F2 = 70;
var C2 = (F2 - 32) * 5/9;
document.write(F2 + "°F is " + C2 + "°C<br><br>");


document.write("<h2>Q7: Shopping Cart</h2>");

var price1 = 650;
var price2 = 100;
var qty1 = 3;
var qty2 = 7;
var shipping = 100;

var total = (price1 * qty1) + (price2 * qty2) + shipping;

document.write("Total cost of your order is " + total + " PKR<br><br>");



document.write("<h2>Q8: Percentage</h2>");

var totalMarks = 980;
var marksObt = 804;
var percentage = (marksObt / totalMarks) * 100;

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObt + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");


document.write("<h2>Q9: Currency Conversion</h2>");

var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total currency in PKR: " + totalPKR + "<br><br>");

document.write("<h2>Q10: Arithmetic Sequence in One Expression</h2>");

var number = 10;
var result = ((number + 5) * 10) / 2;

document.write("Result is: " + result + "<br><br>");



document.write("<h2>Q11: Age Calculator</h2>");

var currentYear = 2025;
var birthYear = 2007;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("They are either " + age1 + " or " + age2 + " years old.<br><br>");

document.write("<h2>Q12: Geometrizer</h2>");

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius = " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");


document.write("<h2>Q13: Lifetime Supply Calculator</h2>");

var snack = "Chocolate";
var currentAge = 18;
var maxAge = 70;
var perDay = 3;

var totalNeeded = (maxAge - currentAge) * 365 * perDay;

document.write("You will need " + totalNeeded + " " + snack +
               " to last you until the ripe old age of " + maxAge + ".");
        };
        document.querySelectorAll("button")[1].onclick = function(){
var a = 10;

document.write("The value of a is: " + a + "<br>");
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a); };   

document.querySelectorAll("button")[2].onclick = function(){
    var a = 2, b = 1;
    var result = --a - --b + ++b + b--;
    
    document.write("a is: " + a + "<br>");
    document.write("b is: " + b + "<br>");
    document.write("Result is: " + result); };

document.querySelectorAll("button")[3].onclick = function(){

var name = prompt("Enter your name:");
alert("Welcome " + name + "!"); };



    document.querySelectorAll("button")[4].onclick = function(){
var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");


var totalMarks = 100;


var obt1 = +prompt("Enter obtained marks of " + sub1);
var obt2 = +prompt("Enter obtained marks of " + sub2);
var obt3 = +prompt("Enter obtained marks of " + sub3);


var grandTotal = totalMarks * 3;
var obtainedTotal = obt1 + obt2 + obt3;
var percentage = (obtainedTotal / grandTotal) * 100;

document.write("<table border='1' cellpadding='8'>");

document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");

document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + obt1 + "</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + obt2 + "</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + obt3 + "</td></tr>");

document.write("</table>");

document.write("<h3>Total Obtained Marks: " + obtainedTotal + "</h3>");
document.write("<h3>Percentage: " + percentage.toFixed(2) + "%</h3>");
 

    };
    

        let color = prompt("Enter a background color (e.g., 'red', '#ff0000'):");
    document.body.style.backgroundColor = color;
    
    
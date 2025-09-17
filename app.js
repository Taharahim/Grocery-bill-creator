// GROCERY BILL GENERATOR


var items = [];

var total = 0 ;

var itemsnumber = parseInt(prompt("Enter the Grocery items Number"))

for (let i= 0;  i< itemsnumber ; i++) {
    {var Name = prompt(" Enter the Grocery item "+(i+1)+" :")}
    {var price = parseFloat(prompt(" Enter the "+Name+" Price:"))}
    {var quantity = parseInt(prompt(" Enter the "+ Name +" quantity :"))}

let cost = price * quantity

  total += cost

 items.push({Name , price , quantity , cost});
}

document.writeln("<h2>Grocery bill Generator</h2>")

document.writeln("<table cellpadding='5' border='1'><tr><th>Name</th><th>Price</th><th>Quantity</th><th>Total cost</th></tr>")

items.forEach((item) => {
  document.writeln(`<tr>
    <td>${item.Name}</td>
    <td>${item.price.toFixed(2)}</td>
    <td>${item.quantity}</td>
    <td>${item.cost.toFixed(2)}</td>
    </tr>`)
});

document.writeln("</table>")
document.write("<h3>Total bill Rs. " + total.toFixed(2) + "</h3>")  
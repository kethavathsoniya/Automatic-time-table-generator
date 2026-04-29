function generateTimetable(){

let subjects=document.getElementById("subjects").value.split(",");
let days=document.getElementById("days").value.split(",");

let table="<table>";
table+="<tr><th>Day</th><th>Period 1</th><th>Period 2</th><th>Period 3</th></tr>";

for(let i=0;i<days.length;i++){

table+="<tr>";
table+="<td>"+days[i].trim()+"</td>";

for(let j=0;j<3;j++){

let random=Math.floor(Math.random()*subjects.length);
table+="<td>"+subjects[random].trim()+"</td>";

}

table+="</tr>";

}

table+="</table>";

document.getElementById("result").innerHTML=table;

}
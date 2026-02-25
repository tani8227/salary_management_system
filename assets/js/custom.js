const ele = document.getElementById('TS');
const select_salary = document.getElementById("emp_id")
const total_working_day = document.getElementById("TWD");
const total_leave = document.getElementById("TL");
const over_time = document.getElementById("OT");


let baseSalary = 0;
let totalWorkingDays = 0;
let leaveTaken = 0;
let overTime = 0;

select_salary.addEventListener('change', function () {
    const selectedOption = this.options[this.selectedIndex];
    baseSalary = Number(selectedOption.dataset.salary);
    console.log(baseSalary);
});

total_working_day.addEventListener('keyup', function (e) {
    if (e.key == 'Backspace') {
        totalWorkingDays = parseInt(totalWorkingDays / 10)

    } else {
        totalWorkingDays = ((10 * totalWorkingDays) + Number(e.key));

    }


});


total_leave.addEventListener('keypress', function (e) {

    if (e.key == 'Backspace') {
        leaveTaken = parseInt(leaveTaken / 10)

    } else {
        leaveTaken = ((10 * leaveTaken) + Number(e.key));

    }

});

over_time.addEventListener('keyup', function (e) {

    if (e.key == 'Backspace') {
        overTime = parseInt(overTime / 10);
    } else {
        overTime = ((10 * overTime) + Number(e.key));
    }
    2000

    const Total_salary = ((Number(baseSalary) / totalWorkingDays) * (totalWorkingDays - leaveTaken)) + (Number(overTime) / 8);
    console.log("b", Number(overTime) / 8);
    console.log("b", totalWorkingDays);
    console.log("b", leaveTaken);
    console.log("b", overTime);
    ele.setAttribute('value', Total_salary)
});


const defaultDate = new Date();
const formattedDate = defaultDate.toISOString().split('T')[0];
const attendcenceDay= document.getElementById('attendence-day');
attendcenceDay.setAttribute('value',formattedDate);


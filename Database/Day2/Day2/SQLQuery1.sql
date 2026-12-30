--QUERY 1
SELECT * 
FROM Employee;

--QUERY 2
SELECT Fname, Lname ,Salary, Dno
FROM Employee;

--QUERY 3
SELECT Pname, Plocation, Dnum 
FROM Project;

--Query 4
SELECT Fname + ' ' + Lname AS "Full Name",
       Salary * 12 * 0.1 AS "ANNUAL COMM"
FROM Employee;

--QUERY 5
SELECT SSN, Fname + ' ' + Lname "Full Name" 
FROM Employee 
WHERE salary > 1000;

--Query 6
SELECT SSN, Fname+ ' ' + Lname "Full Name" 
FROM Employee 
WHERE salary*12 > 10000;

--Query 7
SELECT Fname + Lname "Full Name", Salary
FROM Employee
WHERE Sex = 'F';

--Query 8
SELECT Dnum, Dname
FROM Departments
WHERE MGRSSN = 968574;

--QUERY 9
SELECT Pnumber, Pname, Plocation
FROM Project
WHERE Dnum = 10;
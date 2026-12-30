--Query 1
SELECT Dnum, Dname, Fname, SSN
FROM Departments, Employee
WHERE MGRSSN = SSN
--Query 2
SELECT d.Dname, p.Pname
FROM Departments d JOIN Project p
On d.dnum = p.dnum
--Query 3
SELECT E.Fname, E.Lname, D.Dependent_name,D.Sex,D.Bdate
FROM Dependent D, Employee E
Where E.SSN = D.ESSN

--Query 4
SELECT Pname,Plocation,Pnumber
FROM Project
WHERE City in ('Cairo','Alex')

--Query 5
SELECT  Pname,Plocation,Pnumber,City,Dnum
FROM Project
WHERE Pname like 'a%'

--Query 6
SELECT Fname,Lname
FROM Employee
WHERE Dno = 30 and Salary between 1000 and 2000

--Query 7
SELECT Fname,Lname
FROM Employee, Works_for, Project
WHERE ESSn = SSN and Pno = Pnumber and Dno = 10 and Hours >= 10 and Pname = 'AL Rabwah'

--Query 8
SELECT s.Fname,s.Lname
FROM Employee e ,Employee s
WHERE s.SSN = e.Superssn and e.Fname = 'Kamel' and e.lname = 'Mohamed'

--Query 9
SELECT Fname, Lname, Pname
FROM Employee, Project, Works_for
WHERE Employee.SSN = Works_for.ESSn and Project.Pnumber = Works_for.Pno
Order By Pname


--Query 10

SELECT Pnumber,Dname,Lname,Address,Bdate
FROM Project P, Departments D, Employee E
WHERE P.Dnum = D.Dnum and D.MGRSSN = E.SSN  and P.City = 'Cairo'

--Query 11
SELECT s.Address, s.Bdate, s.Dno , s.Fname , s.Lname, s.Salary, s.Sex
FROM Employee s, Departments d
WHERE s.SSN = d.MGRSSN
--Query 12
SELECT e.Fname,e.Lname,e.Bdate, e.Address,e.Sex, e.Salary, e.Dno, d.Dependent_name,d.Sex,d.Bdate
FROM Employee e Left Join Dependent d
On e.SSN = d.ESSN
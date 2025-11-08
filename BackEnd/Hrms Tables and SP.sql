create database Hrms;
use Hrms;


-----Corporate-----
create table Corporate(Cor_Id int identity(1,1) not null primary key, 
Cor_Name varchar(100) not null,Mob_No varchar(10)  not null,
Cor_Address varchar(100) not null,Created_On Datetime Default GetDate());

-----Branch-----
create table Branch(Branch_Id int identity(1,1) primary key,Cor_Id int not null,
Location varchar(100) not null,Contact varchar(15) not null,Created_On Datetime Default GetDate(), 
Foreign Key (Cor_Id) References Corporate (Cor_Id));

-----Department-----
Create table Department(Dept_Id int Identity(1,1) primary key,Cor_Id int,Branch_Id int,
Dept_Name varchar(100) Not Null,Dept_Code varchar(10) not null,Dept_Head varchar(100) not null,
Dept_Status Bit,Created_On Datetime Default GetDate(),  CONSTRAINT FK_Department_Corporate FOREIGN KEY (Cor_Id) REFERENCES Corporate(Cor_Id),
CONSTRAINT FK_Department_Branch FOREIGN KEY (Branch_Id) REFERENCES Branch(Branch_Id)); 

--Sub Department--
Create table SubDepartment(Subdep_Id int identity (1,1) primary key,Cor_id int,
Branch_Id int,Dept_Id int,Subdep_Code varchar(10) not null,Subdep_Name varchar(100),Description varchar(500),
SubDep_Status bit,Created_On Datetime Default GetDate(), 
constraint FK_SubDepartment_Corporate foreign Key (Cor_Id) references Corporate(Cor_Id),
constraint FK_SubDepartment_Branch foreign key (Branch_Id) references Branch(Branch_Id),
constraint FK_subDepartment_Department foreign key (Dept_Id) references Department(Dept_Id));


-----------Designation------------

Create table Designation(Des_Id int identity(1,1) primary key,Cor_Id int,Branch_Id int,
Dept_Id int,Subdep_Id int,Des_Code varchar(10) not null,Des_Name varchar(100) not null,
Des_level varchar(100) not null,Description varchar(100) not null, Des_Status bit,Created_On Datetime Default GetDate(), 
constraint FK_Designation_Corporate foreign key (Cor_id) references Corporate(Cor_Id),
constraint FK_Designation_Branch foreign key (Branch_Id) references Branch(Branch_Id),
constraint FK_Designation_Department foreign key (Dept_Id) references Department(Dept_Id),
constraint FK_designation_SubDepartment foreign key (Subdep_Id) references SubDepartment(Subdep_Id));	


-----------Position------------

Create table Position(Pos_Id int identity(1,1) primary key,Cor_Id int,Branch_Id int,Dept_Id int,
Subdep_Id int,Des_Id int,Pos_Code varchar(10) not null,Pos_Name varchar(100) not null,Description varchar(500),
Pos_Status bit, Created_On Datetime Default GetDate(), constraint FK_Position_Corporate foreign key (Cor_Id) references Corporate(Cor_Id),
constraint FK_Position_Branch foreign key (Branch_Id) references Branch(Branch_Id),
constraint FK_Position_Department foreign key (Dept_Id) references Department(Dept_Id),
constraint FK_Position_SubDepartment foreign key (Subdep_Id) references SubDepartment(Subdep_Id),
constraint FK_Position_Designation foreign key (Des_Id) references Designation(Des_Id));

---Employee Table---

Create table EmployeeBasic(Emp_Id int identity(1,1) primary key,Cor_Id int,Branch_Id int,Dept_Id int,
Subdep_Id int,Des_Id int,Pos_Id int,Emp_Code varchar(10) not null,FirstName varchar(100) not null,LastName varchar(100) not null,FatherName varchar(100) not null,
Gender varchar(100) not null,DOB DateTime,Age int,Marital_Status varchar(100),Emp_MobNo varchar(10) not null,
OfficialEmail varchar(100),Date_Joining Date,Blood_Group varchar(20) not null,
constraint PK_Employees_Corporate foreign key (Cor_Id) references Corporate(Cor_Id),
constraint PK_Employees_Branch foreign key (Branch_Id) references Branch(Branch_Id),
constraint PK_Employees_Department foreign key (Dept_Id) references Department(Dept_Id),
constraint PK_Employees_SubDepartment foreign key (Subdep_Id) references SubDepartment(Subdep_Id),
constraint PK_Employees_Designation foreign key (Des_Id) references Designation(Des_Id),
constraint PK_Employees_Position foreign key (Pos_Id) references Position(Pos_Id));

---Employee Personal Table---

Create table EmployeePersonal(Per_Id int identity(1,1) primary key,Emp_Id int,Aadhar_No varchar(50) not null,
PAN_No varchar(50) not null,Address1 varchar(500) not null,Address2 varchar(500) not null,Pincode varchar(10) not null,
Emr_Contact varchar(10) not null,Qualification varchar(100) not null,Personal_Email varchar(50) not null,
Parent_Name varchar(100) not null,Vaccinated bit,
Constraint PK_EmployeePersonal_EmployeeBasic foreign key (Emp_Id) references EmployeeBasic(Emp_Id));

---Account Table---
Create table Account(Acc_Id int identity(1,1) primary key,Emp_Id int,Per_Id int,Bank_Name varchar(100) not null,
Bank_Branch varchar(100) not null,Holder_Name varchar(100) not null,
Acc_Number varchar(30) not null,IFSC_Code varchar(50) not null,CreatedOn DateTime Default GetDate(),
Constraint PK_Account_EmployeeBasic foreign key(Emp_Id) references EmployeeBasic(Emp_Id),
Constraint PK_Account_EmployeePersonal foreign key(Per_Id) references EmployeePersonal (Per_Id));



Drop table EmployeeBasic;

----All Tables Select Command----

select * from Corporate;
select * from Branch;
select * from Department;
Select * from SubDepartment;
select * from Designation;
Select * from Position;
select * from EmployeeBasic;
select * from EmployeePersonal;
select * from Account;

Delete  from Corporate;
Delete  from Branch;
Delete  from Department;
Delete  from SubDepartment;
Delete  from Designation;
Delete  from Position;
Delete  from EmployeeBasic;
Delete  from EmployeePersonal;
Delete  from Account;

Truncate table Account;
Truncate table EmployeePersonal;
DBCC CHECKIDENT ('Corporate', RESEED, 0);

SELECT TOP 10 Acc_Id, IFSC_Code FROM Account;

----Corporate and Branch Get Method---
ALTER PROCEDURE dbo.sp_Hrms_Get
    @Cor_ID INT
AS
BEGIN
    SELECT 
        c.Cor_Id, 
        c.Cor_Name AS Head_Office,
        c.Mob_No AS HeadOffice_Contact,
        c.Cor_Address AS HeadOffice_Address,
        b.Location AS Branch,
        b.Contact AS Branch_Contact
    FROM Corporate c 
    INNER JOIN Branch b ON b.Cor_Id = c.Cor_Id
    WHERE c.Cor_Id = @Cor_ID;
END

EXEC dbo.sp_Hrms_Get '1'

EXEC sp_Hrms_Get @Cor_Id = 2;
SELECT * FROM Corporate

sp_helptext sp_Hrms_Get

delete from Corporate where Cor_Id=19;

----Corporate Insert Method---
Alter procedure sp_Insert_Corporate
@Cor_Name varchar(100),
@Mob_No varchar(10),
@Cor_Address varchar(100)
as 
begin

Set NoCount on;
Insert into Corporate(Cor_Name,Mob_No,Cor_Address) 
values(@Cor_Name,@Mob_No,@Cor_Address);

SELECT SCOPE_IDENTITY() AS NewCorId;
End


----Corporate Update Method---

Create Procedure sp_Update_Corporate
@Cor_Name varchar(100),
@Mob_No varchar (10),
@Cor_Address varchar(100),

@Cor_Id int
as
begin

Set NoCount on;


Update Corporate Set
Cor_Name=@Cor_Name,
Mob_No=@Mob_No,
Cor_Address=@Cor_Address where
Cor_Id=@Cor_Id

Select @Cor_Id as UpdatedCorId
End


----Overall Master List view-----

Alter Procedure sp_HrmsList
@Cor_Id INT = NULL
As
Begin

select c.Cor_Id,c.Cor_Name,c.Mob_No,c.Cor_Address,b.Location,b.Contact,
d.Dept_Name,d.Dept_Head,s.Subdep_Name, t.Des_Name, t.Des_Level,
p.Pos_Name from Corporate c inner join Branch b on b.Cor_Id = c.Cor_Id
inner join Department d on d.Branch_Id=b.Branch_Id inner join SubDepartment s on s.Dept_Id = d.Dept_Id
inner join Position p on p.Subdep_Id = s.Subdep_Id inner join Designation t on t.Des_Id = p.Des_Id
WHERE (@Cor_Id IS NULL OR c.Cor_Id = @Cor_Id);

end

exec sp_HrmsList @Cor_Id=1;


----Overall Employee List view-----

Create Procedure sp_EmployeeList
@Emp_Id int = null

As
Begin

select e.Emp_Id,e.Emp_Code,concat(e.FirstName,' ',e.LastName) as EMP_Name,e.FatherName,e.Gender,e.Age,
e.Marital_Status,e.Emp_MobNo,e.OfficialEmail,e.Date_Joining,e.Blood_Group,
p.Aadhar_No,p.PAN_No,p.Address1,p.Address2,p.Pincode,p.Qualification,p.Parent_Name,p.Emr_Contact,p.Vaccinated,
a.Bank_Name,a.Bank_Branch,a.Holder_Name,a.Acc_Number,a.IFSC_Code

from EmployeeBasic e inner join EmployeePersonal p on e.Emp_Id = p.Emp_Id
inner join Account a on p.Per_Id =a.Per_Id
where (@Emp_Id is Null or e.Emp_Id = @Emp_Id);

end

exec sp_EmployeeList @Emp_Id=1;
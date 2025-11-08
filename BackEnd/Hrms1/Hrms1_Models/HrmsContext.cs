using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace Hrms1.Hrms1_Models;

public partial class HrmsContext : DbContext
{
    public HrmsContext()
    {
    }

    public HrmsContext(DbContextOptions<HrmsContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Account> Accounts { get; set; }

    public virtual DbSet<Branch> Branches { get; set; }

    public virtual DbSet<Corporate> Corporates { get; set; }

    public virtual DbSet<Department> Departments { get; set; }

    public virtual DbSet<Designation> Designations { get; set; }

    public virtual DbSet<EmployeeBasic> EmployeeBasics { get; set; }

    public virtual DbSet<EmployeePersonal> EmployeePersonals { get; set; }

    public virtual DbSet<Position> Positions { get; set; }

    public virtual DbSet<SubDepartment> SubDepartments { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
// #warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=localhost;Database=Hrms;Trusted_Connection=True;Encrypt=False;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Account>(entity =>
        {
            entity.HasKey(e => e.AccId).HasName("PK__Account__49ACB9C44EDA3C73");

            entity.ToTable("Account");

            entity.Property(e => e.AccId).HasColumnName("Acc_Id");
            entity.Property(e => e.AccNumber)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("Acc_Number");
            entity.Property(e => e.BankBranch)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Bank_Branch");
            entity.Property(e => e.BankName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Bank_Name");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.EmpId).HasColumnName("Emp_Id");
            entity.Property(e => e.HolderName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Holder_Name");
            entity.Property(e => e.IfscCode)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("IFSC_Code");
            entity.Property(e => e.PerId).HasColumnName("Per_Id");

            entity.HasOne(d => d.Emp).WithMany(p => p.Accounts)
                .HasForeignKey(d => d.EmpId)
                .HasConstraintName("PK_Account_EmployeeBasic");

            entity.HasOne(d => d.Per).WithMany(p => p.Accounts)
                .HasForeignKey(d => d.PerId)
                .HasConstraintName("PK_Account_EmployeePersonal");
        });

        modelBuilder.Entity<Branch>(entity =>
        {
            entity.HasKey(e => e.BranchId).HasName("PK__Branch__12CEB061F0240972");

            entity.ToTable("Branch");

            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.Contact)
                .HasMaxLength(15)
                .IsUnicode(false);
            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.Location)
                .HasMaxLength(100)
                .IsUnicode(false);

            entity.HasOne(d => d.Cor).WithMany(p => p.Branches)
                .HasForeignKey(d => d.CorId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Branch__Cor_Id__793DFFAF");
        });

        modelBuilder.Entity<Corporate>(entity =>
        {
            entity.HasKey(e => e.CorId).HasName("PK__Corporat__A09209FA74D04B2F");

            entity.ToTable("Corporate");

            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.CorAddress)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Cor_Address");
            entity.Property(e => e.CorName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Cor_Name");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.MobNo)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Mob_No");
        });

        modelBuilder.Entity<Department>(entity =>
        {
            entity.HasKey(e => e.DeptId).HasName("PK__Departme__72ABC2CCC90DAD22");

            entity.ToTable("Department");

            entity.Property(e => e.DeptId).HasColumnName("Dept_Id");
            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.DeptCode)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Dept_Code");
            entity.Property(e => e.DeptHead)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Dept_Head");
            entity.Property(e => e.DeptName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Dept_Name");
            entity.Property(e => e.DeptStatus).HasColumnName("Dept_Status");

            entity.HasOne(d => d.Branch).WithMany(p => p.Departments)
                .HasForeignKey(d => d.BranchId)
                .HasConstraintName("FK_Department_Branch");

            entity.HasOne(d => d.Cor).WithMany(p => p.Departments)
                .HasForeignKey(d => d.CorId)
                .HasConstraintName("FK_Department_Corporate");
        });

        modelBuilder.Entity<Designation>(entity =>
        {
            entity.HasKey(e => e.DesId).HasName("PK__Designat__EC5445EAC02625AA");

            entity.ToTable("Designation");

            entity.Property(e => e.DesId).HasColumnName("Des_Id");
            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.DeptId).HasColumnName("Dept_Id");
            entity.Property(e => e.DesCode)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Des_Code");
            entity.Property(e => e.DesLevel)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Des_level");
            entity.Property(e => e.DesName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Des_Name");
            entity.Property(e => e.DesStatus).HasColumnName("Des_Status");
            entity.Property(e => e.Description)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.SubdepId).HasColumnName("Subdep_Id");

            entity.HasOne(d => d.Branch).WithMany(p => p.Designations)
                .HasForeignKey(d => d.BranchId)
                .HasConstraintName("FK_Designation_Branch");

            entity.HasOne(d => d.Cor).WithMany(p => p.Designations)
                .HasForeignKey(d => d.CorId)
                .HasConstraintName("FK_Designation_Corporate");

            entity.HasOne(d => d.Dept).WithMany(p => p.Designations)
                .HasForeignKey(d => d.DeptId)
                .HasConstraintName("FK_Designation_Department");

            entity.HasOne(d => d.Subdep).WithMany(p => p.Designations)
                .HasForeignKey(d => d.SubdepId)
                .HasConstraintName("FK_designation_SubDepartment");
        });

        modelBuilder.Entity<EmployeeBasic>(entity =>
        {
            entity.HasKey(e => e.EmpId).HasName("PK__Employee__262359ABD745AD61");

            entity.ToTable("EmployeeBasic");

            entity.Property(e => e.EmpId).HasColumnName("Emp_Id");
            entity.Property(e => e.BloodGroup)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasColumnName("Blood_Group");
            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.DateJoining).HasColumnName("Date_Joining");
            entity.Property(e => e.DeptId).HasColumnName("Dept_Id");
            entity.Property(e => e.DesId).HasColumnName("Des_Id");
            entity.Property(e => e.Dob)
                .HasColumnType("datetime")
                .HasColumnName("DOB");
            entity.Property(e => e.EmpCode)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Emp_Code");
            entity.Property(e => e.EmpMobNo)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Emp_MobNo");
            entity.Property(e => e.FatherName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.FirstName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Gender)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.LastName)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.MaritalStatus)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Marital_Status");
            entity.Property(e => e.OfficialEmail)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.PosId).HasColumnName("Pos_Id");
            entity.Property(e => e.SubdepId).HasColumnName("Subdep_Id");

            entity.HasOne(d => d.Branch).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.BranchId)
                .HasConstraintName("PK_Employees_Branch");

            entity.HasOne(d => d.Cor).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.CorId)
                .HasConstraintName("PK_Employees_Corporate");

            entity.HasOne(d => d.Dept).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.DeptId)
                .HasConstraintName("PK_Employees_Department");

            entity.HasOne(d => d.Des).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.DesId)
                .HasConstraintName("PK_Employees_Designation");

            entity.HasOne(d => d.Pos).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.PosId)
                .HasConstraintName("PK_Employees_Position");

            entity.HasOne(d => d.Subdep).WithMany(p => p.EmployeeBasics)
                .HasForeignKey(d => d.SubdepId)
                .HasConstraintName("PK_Employees_SubDepartment");
        });

        modelBuilder.Entity<EmployeePersonal>(entity =>
        {
            entity.HasKey(e => e.PerId).HasName("PK__Employee__2705F940DF8B74B2");

            entity.ToTable("EmployeePersonal");

            entity.Property(e => e.PerId).HasColumnName("Per_Id");
            entity.Property(e => e.AadharNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("Aadhar_No");
            entity.Property(e => e.Address1)
                .HasMaxLength(500)
                .IsUnicode(false);
            entity.Property(e => e.Address2)
                .HasMaxLength(500)
                .IsUnicode(false);
            entity.Property(e => e.EmpId).HasColumnName("Emp_Id");
            entity.Property(e => e.EmrContact)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Emr_Contact");
            entity.Property(e => e.PanNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("PAN_No");
            entity.Property(e => e.ParentName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Parent_Name");
            entity.Property(e => e.PersonalEmail)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("Personal_Email");
            entity.Property(e => e.Pincode)
                .HasMaxLength(10)
                .IsUnicode(false);
            entity.Property(e => e.Qualification)
                .HasMaxLength(100)
                .IsUnicode(false);

            entity.HasOne(d => d.Emp).WithMany(p => p.EmployeePersonals)
                .HasForeignKey(d => d.EmpId)
                .HasConstraintName("PK_EmployeePersonal_EmployeeBasic");
        });

        modelBuilder.Entity<Position>(entity =>
        {
            entity.HasKey(e => e.PosId).HasName("PK__Position__B4D5D4574CC2ABEC");

            entity.ToTable("Position");

            entity.Property(e => e.PosId).HasColumnName("Pos_Id");
            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.CorId).HasColumnName("Cor_Id");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.DeptId).HasColumnName("Dept_Id");
            entity.Property(e => e.DesId).HasColumnName("Des_Id");
            entity.Property(e => e.Description)
                .HasMaxLength(500)
                .IsUnicode(false);
            entity.Property(e => e.PosCode)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Pos_Code");
            entity.Property(e => e.PosName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Pos_Name");
            entity.Property(e => e.PosStatus).HasColumnName("Pos_Status");
            entity.Property(e => e.SubdepId).HasColumnName("Subdep_Id");

            entity.HasOne(d => d.Branch).WithMany(p => p.Positions)
                .HasForeignKey(d => d.BranchId)
                .HasConstraintName("FK_Position_Branch");

            entity.HasOne(d => d.Cor).WithMany(p => p.Positions)
                .HasForeignKey(d => d.CorId)
                .HasConstraintName("FK_Position_Corporate");

            entity.HasOne(d => d.Dept).WithMany(p => p.Positions)
                .HasForeignKey(d => d.DeptId)
                .HasConstraintName("FK_Position_Department");

            entity.HasOne(d => d.Des).WithMany(p => p.Positions)
                .HasForeignKey(d => d.DesId)
                .HasConstraintName("FK_Position_Designation");

            entity.HasOne(d => d.Subdep).WithMany(p => p.Positions)
                .HasForeignKey(d => d.SubdepId)
                .HasConstraintName("FK_Position_SubDepartment");
        });

        modelBuilder.Entity<SubDepartment>(entity =>
        {
            entity.HasKey(e => e.SubdepId).HasName("PK__SubDepar__0C1142C7D1EEE329");

            entity.ToTable("SubDepartment");

            entity.Property(e => e.SubdepId).HasColumnName("Subdep_Id");
            entity.Property(e => e.BranchId).HasColumnName("Branch_Id");
            entity.Property(e => e.CorId).HasColumnName("Cor_id");
            entity.Property(e => e.CreatedOn)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime")
                .HasColumnName("Created_On");
            entity.Property(e => e.DeptId).HasColumnName("Dept_Id");
            entity.Property(e => e.Description)
                .HasMaxLength(500)
                .IsUnicode(false);
            entity.Property(e => e.SubDepStatus).HasColumnName("SubDep_Status");
            entity.Property(e => e.SubdepCode)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("Subdep_Code");
            entity.Property(e => e.SubdepName)
                .HasMaxLength(100)
                .IsUnicode(false)
                .HasColumnName("Subdep_Name");

            entity.HasOne(d => d.Branch).WithMany(p => p.SubDepartments)
                .HasForeignKey(d => d.BranchId)
                .HasConstraintName("FK_SubDepartment_Branch");

            entity.HasOne(d => d.Cor).WithMany(p => p.SubDepartments)
                .HasForeignKey(d => d.CorId)
                .HasConstraintName("FK_SubDepartment_Corporate");

            entity.HasOne(d => d.Dept).WithMany(p => p.SubDepartments)
                .HasForeignKey(d => d.DeptId)
                .HasConstraintName("FK_subDepartment_Department");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

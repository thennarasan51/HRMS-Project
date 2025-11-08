using System;
using System.Collections.Generic;

namespace Hrms1.Hrms1_Models;

public partial class Corporate
{
    public int CorId { get; set; }

    public string CorName { get; set; } = null!;

    public string MobNo { get; set; } = null!;

    public string CorAddress { get; set; } = null!;

    public DateTime? CreatedOn { get; set; }

    public virtual ICollection<Branch> Branches { get; set; } = new List<Branch>();

    public virtual ICollection<Department> Departments { get; set; } = new List<Department>();

    public virtual ICollection<Designation> Designations { get; set; } = new List<Designation>();

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();

    public virtual ICollection<Position> Positions { get; set; } = new List<Position>();

    public virtual ICollection<SubDepartment> SubDepartments { get; set; } = new List<SubDepartment>();
}

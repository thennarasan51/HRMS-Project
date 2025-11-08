using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class Branch
{
    public int BranchId { get; set; }

    public int CorId { get; set; }

    public string Location { get; set; } = null!;

    public string Contact { get; set; } = null!;

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]

    public virtual Corporate Cor { get; set; } = null!;

    public virtual ICollection<Department> Departments { get; set; } = new List<Department>();

    public virtual ICollection<Designation> Designations { get; set; } = new List<Designation>();

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();

    public virtual ICollection<Position> Positions { get; set; } = new List<Position>();

    public virtual ICollection<SubDepartment> SubDepartments { get; set; } = new List<SubDepartment>();
}

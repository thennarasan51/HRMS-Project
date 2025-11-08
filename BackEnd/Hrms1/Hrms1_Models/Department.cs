using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class Department
{
    public int DeptId { get; set; }

    public int? CorId { get; set; }

    public int? BranchId { get; set; }

    public string DeptName { get; set; } = null!;

    public string DeptCode { get; set; } = null!;

    public string DeptHead { get; set; } = null!;

    public bool? DeptStatus { get; set; }

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]

    public virtual Branch? Branch { get; set; }
    [JsonIgnore]

    public virtual Corporate? Cor { get; set; }

    public virtual ICollection<Designation> Designations { get; set; } = new List<Designation>();

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();

    public virtual ICollection<Position> Positions { get; set; } = new List<Position>();

    public virtual ICollection<SubDepartment> SubDepartments { get; set; } = new List<SubDepartment>();
}

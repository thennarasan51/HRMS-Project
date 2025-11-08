using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class SubDepartment
{
    public int SubdepId { get; set; }

    public int? CorId { get; set; }

    public int? BranchId { get; set; }

    public int? DeptId { get; set; }

    public string SubdepCode { get; set; } = null!;

    public string? SubdepName { get; set; }

    public string? Description { get; set; }

    public bool? SubDepStatus { get; set; }

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]

    public virtual Branch? Branch { get; set; }
    [JsonIgnore]

    public virtual Corporate? Cor { get; set; }
    [JsonIgnore]

    public virtual Department? Dept { get; set; }

    public virtual ICollection<Designation> Designations { get; set; } = new List<Designation>();

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();

    public virtual ICollection<Position> Positions { get; set; } = new List<Position>();
}
